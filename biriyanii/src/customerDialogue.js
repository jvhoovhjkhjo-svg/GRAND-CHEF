import { sound } from './audio.js';

// Real Malayalam voice clips bundled locally: works without browser TTS voices.
export const CUSTOMER_DIALOGUES = {
  bonk: [
    ['bonk-1', 'അയ്യോ ഷെഫേ! തലയിൽ തല്ലല്ലേ, ബിരിയാണി തന്നാൽ മതി!'],
    ['bonk-2', 'എന്താ ഷെഫേ ഇത്! ശരി ശരി, ഞാൻ കുറച്ചുകൂടി കാത്തിരിക്കാം.'],
    ['bonk-3', 'അയ്യോ എന്റെ തല! ചട്ടുകം അടിക്കാനല്ല, പാചകം ചെയ്യാനാണ്!'],
    ['bonk-4', 'അടിക്കല്ലേ മോനേ! വിശന്നിട്ട് കണ്ണു കാണുന്നില്ല. ഭക്ഷണം കൊണ്ടുവാ!']
  ],
  thanks: [
    ['thanks-1', 'ഭക്ഷണത്തിന് നന്ദിയുണ്ട് ഷെഫേ! നല്ല മണവും രുചിയും. വീണ്ടും വരാം!'],
    ['thanks-2', 'ആഹാ, അടിപൊളി! കോഴിക്കോടിന്റെ രുചി തന്നെ. കൂട്ടുകാരെയും കൂട്ടി വീണ്ടും വരാം!'],
    ['thanks-3', 'വളരെ നന്ദി! കാത്തിരുന്നത് വെറുതെയായില്ല. ഒരു സുലൈമാനി കൂടി കിട്ടുമോ?'],
    ['thanks-4', 'ഇതാണ് ഭക്ഷണം! കൈപ്പുണ്യം ഉണ്ട് കേട്ടോ. അടുത്ത തവണ കുടുംബത്തെയും കൊണ്ടുവരാം!']
  ]
};
let currentAudio = null;
let caption = null;
let hideTimer;
let lastSpokenAt = 0;
const lastIndex = {};
export function speakCustomer(kind, customer) {
  const now = performance.now();
  if (now - lastSpokenAt < 1800) return null;
  if (customer && now - (customer.lastSpokeAt || -10000) < 4500) return null;
  const list = CUSTOMER_DIALOGUES[kind];
  if (!list) return null;
  let index = Math.floor(Math.random() * list.length);
  if (index === lastIndex[kind]) index = (index + 1) % list.length;
  lastIndex[kind] = index;
  lastSpokenAt = now;
  if (customer) customer.lastSpokeAt = now;
  const [file, text] = list[index];
  if (!caption) {
    caption = document.createElement('div');
    caption.id = 'customer-dialogue';
    caption.setAttribute('role', 'status');
    caption.style.cssText = 'position:fixed;bottom:clamp(160px,25vh,230px);left:50%;transform:translateX(-50%);width:max-content;max-width:88vw;box-sizing:border-box;padding:12px 18px;border:1px solid #fbbf24;border-radius:16px;background:rgba(15,23,42,.94);color:#fff7d6;font:600 clamp(14px,2vw,18px)/1.7 sans-serif;text-align:center;z-index:95;pointer-events:none;box-shadow:0 8px 30px #0006';
    document.body.appendChild(caption);
  }
  caption.textContent = `🗣️ കസ്റ്റമർ: ${text}`;
  caption.hidden = false;
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => { caption.hidden = true; }, 8500);
  currentAudio?.pause();
  if (!sound.muted) {
    currentAudio = new Audio(`${import.meta.env.BASE_URL}audio/${file}.mp3`);
    currentAudio.volume = 0.85;
    currentAudio.play().catch(() => {}); // Subtitles remain visible if autoplay is blocked.
  }
  return text;
}
export function stopCustomerVoice() { currentAudio?.pause(); }
