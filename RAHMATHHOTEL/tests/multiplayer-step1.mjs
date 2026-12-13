import fs from 'node:fs';
import assert from 'node:assert/strict';
let timerId = 0;
globalThis.window = { addEventListener() {} };
globalThis.setInterval = () => ++timerId;
globalThis.setTimeout = () => ++timerId;
globalThis.clearTimeout = () => {};
class FakePeer {
  constructor() { this.handlers = {}; FakePeer.created++; }
  on(e, fn) { this.handlers[e] = fn; }
  destroy() {}
}
FakePeer.created = 0;
globalThis.FakePeer = FakePeer;
const source = fs.readFileSync('src/multiplayer.js', 'utf8').replace("import Peer from 'peerjs';", 'const Peer = globalThis.FakePeer;');
const { ServerlessMultiplayer: MP } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
class Conn {
  constructor(peer) { this.peer = peer; this.open = false; this.handlers = {}; this.sent = []; }
  on(e, fn) { this.handlers[e] = fn; }
  emit(e, data) { if (e === 'open') this.open = true; this.handlers[e]?.(data); }
  send(msg) { this.sent.push(msg); }
  close() { this.open = false; this.emit('close'); }
}
const host = new MP(); host.role = 'host'; host.myId = 'host';
const c = new Conn('guest'); host.setupConnection(c); c.emit('open');
assert.equal(host.getConnectedCount(), 2);
c.emit('data', { type: 'hello', senderId: 'different-game-id', name: 'Guest' });
assert.equal(host.getConnectedCount(), 2);
assert.equal(host.roster.get('guest').name, 'Guest');
const duplicate = new Conn('guest'); host.setupConnection(duplicate); duplicate.emit('close');
assert.equal(host.connections.get('guest'), c);
assert.equal(host.getConnectedCount(), 2);
const guest = new MP(); guest.role = 'guest'; guest.myId = 'guest';
guest.handleIncomingMessage('host', { type: 'roster', rows: host.getRoster() });
assert.equal(guest.getConnectedCount(), 2);
host.toggleLocalKeyboardCoop(true); assert.equal(host.getConnectedCount(), 3);
host.toggleLocalKeyboardCoop(false);
c.emit('close'); assert.equal(host.getConnectedCount(), 1);
const stale = new Conn('stale'); host.setupConnection(stale); stale.emit('open');
host.lastSeen.set('stale', Date.now() - 46000); host.tickHeartbeat();
assert.equal(host.getConnectedCount(), 1);
const pending = new Conn('pending'); host.setupConnection(pending);
assert.equal(host.getConnectedCount(), 1); pending.emit('error');
const joining = new MP(); joining.joinOnlineRoom('ABCDE'); joining.joinOnlineRoom('ABCDE');
assert.equal(FakePeer.created, 1); assert.equal(joining.connecting, true);
joining.peer.handlers.error({ type: 'peer-unavailable' }); assert.equal(joining.connecting, false);
const transport = new Conn('host'); guest.setupConnection(transport); transport.emit('open');
guest.handleIncomingMessage('host', { type: 'roster', rows: [{ id: 'host' }, { id: 'guest' }, { id: 'other' }] });
transport.emit('close'); assert.equal(guest.getConnectedCount(), 1); assert.equal(guest.role, 'offline');
console.log('PASS: dedupe, canonical IDs, host/guest roster, local 2P, close/error cleanup, heartbeat timeout, pending exclusion, Join guard, failed Join recovery.');
