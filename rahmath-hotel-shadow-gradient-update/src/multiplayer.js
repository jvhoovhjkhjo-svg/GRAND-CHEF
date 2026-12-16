// Serverless Multiplayer Engine for Grand Chef Hotel 3D!
// Supports 3 zero-backend modes:
// 1. WebRTC Online P2P Room Codes (PeerJS browser-to-browser DataChannels — no custom backend!)
// 2. Same-Device / Multi-Tab P2P (BroadcastChannel API — zero internet/server needed!)
// 3. Local 2-Player Co-Op on One Keyboard (Chef 1: WASD + E, Chef 2: Arrow Keys + Enter/Slash!)

import Peer from 'peerjs';

const ROOM_PREFIX = 'grand-chef-hotel-3d-';

function randomCode(len = 5) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < len; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export class ServerlessMultiplayer {
  constructor() {
    this.myId = 'chef_' + Math.random().toString(36).slice(2, 8);
    this.myName = 'Chef ' + Math.floor(100 + Math.random() * 900);
    this.myColor = 0xe63946;

    // Online WebRTC P2P state
    this.peer = null;
    this.role = 'offline'; // 'offline' | 'host' | 'guest' | 'local_tab'
    this.roomCode = '';
    this.connections = new Map(); // peerId -> DataConnection (for host) or hostConn (for guest)

    // BroadcastChannel zero-network multi-tab sync
    this.bc = null;

    // Local 2-Player Co-op on same keyboard
    this.localCoopEnabled = false;

    // Event callbacks registered by main.js
    this.onRemoteChefUpdate = null; // (peerId, data) => void
    this.onRemoteChefLeave = null;  // (peerId) => void
    this.onWorldSync = null;        // (snapshot) => void  [Guest receives authoritative Hotel/Stations/Customers]
    this.onGuestAction = null;      // (peerId, action) => void [Host receives station/table/upgrade action from Guest]
    this.onChatMessage = null;      // (chatObj) => void [Real-time P2P text & quick-emote chat!]
    this.onBonkEvent = null;        // (bonkObj) => void [Funny frying-pan slap synced across peers!]
    this.onStatusChange = null;     // (statusText, badgeCount) => void
    this.onToast = null;            // (msg) => void
    this.connecting = false;
    this.pending = new Map();
    this.roster = new Map();
    this.lastSeen = new Map();
    this.onRosterChange = null;
    this.joinTimer = null;
    this.heartbeatTimer = setInterval(() => this.tickHeartbeat(), 5000);
    window.addEventListener('pagehide', () => this.disconnectAll());
  }

  getRoster() {
    const rows = new Map([[this.myId, { id: this.myId, name: this.myName, role: this.role }]]);
    for (const [id, row] of this.roster) if (id !== this.myId) rows.set(id, row);
    if (this.localCoopEnabled) rows.set(this.myId + ':local2', {
      id: this.myId + ':local2', name: 'ഷെഫ് 2 (Keyboard)', role: 'local'
    });
    return [...rows.values()];
  }

  getConnectedCount() { return this.getRoster().length; }

  notifyStatus(text) {
    this.statusText = text;
    this.onStatusChange?.(text, this.getConnectedCount());
    this.onRosterChange?.(this.getRoster(), this.connecting);
  }

  publishRoster() {
    if (this.role === 'host') this.sendPacket({ type: 'roster', rows: this.getRoster() });
    this.notifyStatus(this.role === 'offline' ? 'സിംഗിൾ പ്ലെയർ' : `Room ${this.roomCode}`);
  }

  removeConnection(id, conn) {
    if (this.connections.get(id) !== conn && this.pending.get(id) !== conn) return;
    this.connections.delete(id);
    this.pending.delete(id);
    this.lastSeen.delete(id);
    this.roster.delete(id);
    this.roster.delete(id + ':local2');
    this.onRemoteChefLeave?.(id);
    if (this.role === 'guest' && !this.bc) {
      this.disconnectAll();
      this.notifyStatus('ഹോസ്റ്റുമായുള്ള ബന്ധം നഷ്ടപ്പെട്ടു');
    } else this.publishRoster();
  }

  tickHeartbeat() {
    if (this.role === 'offline') return;
    const now = Date.now();
    for (const [id, time] of this.lastSeen) {
      if (now - time <= 45000) continue;
      const conn = this.connections.get(id) || this.pending.get(id);
      if (conn) { this.removeConnection(id, conn); conn.close(); }
      else {
        this.lastSeen.delete(id);
        this.roster.delete(id);
        this.roster.delete(id + ':local2');
        this.onRemoteChefLeave?.(id);
        this.publishRoster();
      }
    }
    this.sendPacket({ type: 'heartbeat', name: this.myName, role: this.role,
      localCoop: this.localCoopEnabled });
  }

  watchPeer(peer) {
    peer.on('close', () => { if (this.peer === peer) this.disconnectAll(); });
    peer.on('disconnected', () => {
      if (this.peer !== peer) return;
      this.disconnectAll();
      this.notifyStatus('നെറ്റ്‌വർക്ക് ബന്ധം നഷ്ടപ്പെട്ടു — വീണ്ടും Join ചെയ്യുക');
    });
    peer.on('error', (err) => {
      if (this.peer !== peer) return;
      if (this.connecting) this.disconnectAll();
      this.notifyStatus(`P2P Error: ${err.type || 'retry'}`);
    });
    this.joinTimer = setTimeout(() => {
      if (this.peer === peer && this.connecting) {
        this.disconnectAll();
        this.notifyStatus('കണക്ഷൻ സമയപരിധി കഴിഞ്ഞു — വീണ്ടും ശ്രമിക്കുക');
      }
    }, 20000);
  }

  // =========================================================================
  // MODE 1: WEBRTC P2P ONLINE ROOMS (Browser-to-Browser, Zero Custom Server)
  // =========================================================================
  hostOnlineRoom(chefName, accentColor) {
    if (this.connecting) return this.roomCode;
    this.disconnectAll();
    if (chefName) this.myName = chefName;
    if (accentColor) this.myColor = accentColor;

    this.roomCode = randomCode(5);
    const fullPeerId = ROOM_PREFIX + this.roomCode;
    this.connecting = true;
    this.notifyStatus(`Creating Room ${this.roomCode}...`);

    this.peer = new Peer(fullPeerId, { debug: 0 });
    this.watchPeer(this.peer);

    this.peer.on('open', (id) => {
      this.myId = id;
      this.connecting = false;
      clearTimeout(this.joinTimer);
      this.role = 'host';
      this.notifyStatus(`Hosting Room: ${this.roomCode}`);
      this.onToast?.(`🌐 Hosting P2P Room: ${this.roomCode}`);
    });

    this.peer.on('connection', (conn) => {
      this.setupConnection(conn);
    });



    return this.roomCode;
  }

  joinOnlineRoom(code, chefName, accentColor) {
    const cleanCode = (code || '').trim().toUpperCase();
    if (!/^[A-Z2-9]{5}$/.test(cleanCode) || this.connecting) return;

    this.disconnectAll();
    if (chefName) this.myName = chefName;
    if (accentColor) this.myColor = accentColor;

    this.roomCode = cleanCode;
    this.connecting = true;
    this.notifyStatus(`Joining ${cleanCode}...`);

    this.peer = new Peer({ debug: 0 });
    this.watchPeer(this.peer);

    this.peer.on('open', (id) => {
      this.myId = id;
      const conn = this.peer.connect(ROOM_PREFIX + cleanCode, { reliable: true });
      this.role = 'guest';
      this.setupConnection(conn);
    });

  }

  setupConnection(conn) {
    const id = conn.peer;
    if (this.connections.has(id) || this.pending.has(id)) { conn.close(); return; }
    this.pending.set(id, conn);
    this.lastSeen.set(id, Date.now());
    conn.on('open', () => {
      if (this.pending.get(id) !== conn) { conn.close(); return; }
      this.pending.delete(id);
      this.connections.set(id, conn);
      this.lastSeen.set(id, Date.now());
      this.roster.set(id, { id, name: 'Chef', role: this.role === 'host' ? 'guest' : 'host' });
      this.connecting = false;
      clearTimeout(this.joinTimer);
      conn.send({ type: 'hello', senderId: this.myId, name: this.myName,
        role: this.role, localCoop: this.localCoopEnabled });
      this.publishRoster();
    });
    conn.on('data', (msg) => {
      if (this.connections.get(id) !== conn) return;
      this.lastSeen.set(id, Date.now());
      // Host never trusts a guest-supplied sender identity.
      this.handleIncomingMessage(id, this.role === 'host' ? { ...msg, senderId: id } : msg);
    });
    conn.on('close', () => this.removeConnection(id, conn));
    conn.on('error', () => { this.removeConnection(id, conn); conn.close(); });
  }

  // =========================================================================
  // MODE 2: ZERO-INTERNET MULTI-TAB P2P (BroadcastChannel API)
  // =========================================================================
  enableSameBrowserTabSync(chefName, accentColor, becomeHost = true) {
    this.disconnectAll();
    if (chefName) this.myName = chefName;
    if (accentColor) this.myColor = accentColor;

    if (typeof BroadcastChannel === 'undefined') {
      this.onToast?.('BroadcastChannel not supported in this browser');
      return;
    }

    this.bc = new BroadcastChannel('grand_chef_hotel_3d_lan_tabs');
    this.role = becomeHost ? 'host' : 'guest';
    this.roomCode = 'LOCAL-TABS';

    this.bc.onmessage = (ev) => {
      const msg = ev.data;
      if (!msg || msg.senderId === this.myId) return;
      this.handleIncomingMessage(msg.senderId, msg);
    };

    this.sendPacket({ type: 'hello', name: this.myName, role: this.role });
    this.notifyStatus(`Multi-Tab Sync Active (${this.role.toUpperCase()})`);
    this.onToast?.(`⚡ Multi-Tab P2P Active! Open another tab to play together.`);
  }

  // =========================================================================
  // MODE 3: SAME-KEYBOARD 2-PLAYER CO-OP (Zero Network Needed!)
  // =========================================================================
  toggleLocalKeyboardCoop(enabled) {
    this.localCoopEnabled = enabled;
    this.notifyStatus(
      enabled
        ? '2-Player Split Keyboard Active!'
        : this.role === 'offline'
          ? 'Singleplayer Mode'
          : `Room ${this.roomCode}`
    );
    this.publishRoster();
    this.sendPacket({ type: 'heartbeat', name: this.myName, role: this.role, localCoop: this.localCoopEnabled });
    return this.localCoopEnabled;
  }

  // =========================================================================
  // MESSAGE ROUTING & BROADCASTING
  // =========================================================================
  sendPacket(payload) {
    const packet = { ...payload, senderId: this.myId };

    // Send over WebRTC DataChannels
    for (const conn of this.connections.values()) {
      if (conn.open) {
        try {
          conn.send(packet);
        } catch (_) {
          // ignore transient buffer issues
        }
      }
    }

    // Send over BroadcastChannel if enabled
    if (this.bc) {
      try {
        this.bc.postMessage(packet);
      } catch (_) {
        // ignore
      }
    }
  }

  handleIncomingMessage(peerKey, msg) {
    if (!msg || !msg.type) return;
    const remoteId = msg.senderId || peerKey;
    if (remoteId === this.myId) return;
    if (this.bc) this.lastSeen.set(remoteId, Date.now());
    if (msg.type === 'roster') {
      if (this.role !== 'guest' || !Array.isArray(msg.rows)) return;
      const ids = new Set(msg.rows.map(r => r.id));
      for (const id of this.roster.keys()) if (!ids.has(id)) this.onRemoteChefLeave?.(id);
      this.roster = new Map(msg.rows.filter(r => r && typeof r.id === 'string' && r.id !== this.myId)
        .map(r => [r.id, { id: r.id, name: String(r.name || 'Chef').slice(0, 40), role: r.role }]));
      this.notifyStatus(`Room ${this.roomCode}`);
      return;
    }
    if (msg.type === 'goodbye') {
      if (this.bc) {
        if (msg.role === 'host' && this.role === 'guest') { this.disconnectAll(); return; }
        this.roster.delete(remoteId);
        this.roster.delete(remoteId + ':local2');
        this.lastSeen.delete(remoteId);
        this.onRemoteChefLeave?.(remoteId);
        this.publishRoster();
      } else {
        const conn = this.connections.get(peerKey);
        if (conn) { this.removeConnection(peerKey, conn); conn.close(); }
      }
      return;
    }
    if (msg.type === 'hello' || msg.type === 'heartbeat') {
      if (this.role === 'host' || this.bc) {
        this.roster.set(remoteId, { id: remoteId, name: String(msg.name || 'Chef').slice(0, 40), role: msg.role });
        this.roster.delete(remoteId + ':local2');
        if (msg.localCoop) this.roster.set(remoteId + ':local2', { id: remoteId + ':local2', name: 'ഷെഫ് 2 (Keyboard)', role: 'local' });
        this.publishRoster();
      }
      if (msg.type === 'hello') this.sendPacket({ type: 'heartbeat', name: this.myName, role: this.role, localCoop: this.localCoopEnabled });
      return;
    }

    if (msg.type === 'supply_result') { this.onSupplyResult?.(msg); return; }
    if (msg.type === 'chef_pose') {
      this.onRemoteChefUpdate?.(remoteId, msg);
      // If we are Host in a multi-guest WebRTC room, relay guest pose to other guests!
      if (this.role === 'host' && this.connections.size > 1) {
        for (const [otherPeer, conn] of this.connections.entries()) {
          if (otherPeer !== peerKey && conn.open) {
            conn.send(msg);
          }
        }
      }
    } else if (msg.type === 'world_sync' && this.role === 'guest') {
      this.onWorldSync?.(msg.snapshot);
    } else if (msg.type === 'guest_action' && this.role === 'host') {
      this.onGuestAction?.(remoteId, msg.action);
    } else if (msg.type === 'chat_msg') {
      this.onChatMessage?.({
        senderId: remoteId,
        name: msg.name || 'Chef',
        text: msg.text || '',
        color: msg.color || '#38bdf8',
        ts: msg.ts || Date.now()
      });
      // Relay chat from one guest to all other guests in multi-peer WebRTC rooms!
      if (this.role === 'host' && this.connections.size > 1) {
        for (const [otherPeer, conn] of this.connections.entries()) {
          if (otherPeer !== peerKey && conn.open) {
            conn.send(msg);
          }
        }
      }
    } else if (msg.type === 'bonk_hit') {
      this.onBonkEvent?.(msg);
      if (this.role === 'host' && this.connections.size > 1) {
        for (const [otherPeer, conn] of this.connections.entries()) {
          if (otherPeer !== peerKey && conn.open) {
            conn.send(msg);
          }
        }
      }
    }
  }

  sendChatMessage(text, colorHex = '#fde68a') {
    const clean = (text || '').trim().slice(0, 160);
    if (!clean) return null;
    const payload = {
      type: 'chat_msg',
      name: this.myName,
      text: clean,
      color: colorHex,
      ts: Date.now()
    };
    this.sendPacket(payload);
    return {
      senderId: this.myId,
      name: this.myName,
      text: clean,
      color: colorHex,
      ts: payload.ts,
      isSelf: true
    };
  }

  disconnectAll() {
    this.sendPacket({ type: 'goodbye', role: this.role });
    clearTimeout(this.joinTimer);
    this.connecting = false;
    const old = [...this.connections.values(), ...this.pending.values()];
    const peer = this.peer;
    this.peer = null;
    this.connections.clear();
    this.pending.clear();
    for (const id of this.roster.keys()) this.onRemoteChefLeave?.(id);
    this.roster.clear();
    this.lastSeen.clear();
    for (const conn of old) { try { conn.close(); } catch (_) {} }
    if (peer) { try { peer.destroy(); } catch (_) {} }
    if (this.bc) { try { this.bc.close(); } catch (_) {} this.bc = null; }
    this.role = 'offline';
    this.roomCode = '';
    this.notifyStatus('സിംഗിൾ പ്ലെയർ / Multiplayer Ready');
  }
}
