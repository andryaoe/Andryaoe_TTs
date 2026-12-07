const STORAGE_KEY = "suaraai_gemini_api_key"; // Keep legacy key so existing users retain their saved key.
const SESSION_KEY = "andryaoe_tts_session_api_key";
const LANG_KEY = "suaraai_ui_lang"; // Keep legacy language preference.

const I18N = {
  id: {
    studioReady: "Studio siap",
    heroEyebrow: "SUARAMU. CERITAMU.",
    heroTitle: "Beri kata-katamu<br /><span>sebuah suara.</span>",
    heroDescription: "Ubah naskah menjadi suara AI yang ekspresif. Atur karakter, tentukan suasana, dan hidupkan setiap kalimat.",
    heroNote: "Tidak perlu akun Andryaoe",
    drawerTitle: "Konfigurasi Gemini API",
    drawerDescription: "Key tersimpan di browser ini dan dikirim ke Google saat membuat audio. Key tidak dikirim ke server Andryaoe.",
    rememberKey: "Simpan di perangkat ini",
    securityNote: "Gunakan API Key milikmu sendiri. Hindari menyimpannya di perangkat bersama. Batasi API Key melalui Google AI Studio jika tersedia.",
    apiPlaceholder: "Tempel Gemini API Key...",
    showKey: "Lihat",
    hideKey: "Sembunyikan",
    saveKeyBtn: "Simpan key",
    clearKeyBtn: "Hapus key",
    keyReady: "API siap",
    keyEmpty: "Atur API Key",
    mixerTitle: "Karakter suara",
    mixerSub: "Bangun warna dan kepribadian suaramu.",
    modelLabel: "MESIN AI",
    modelOpt1: "Gemini 3.8 Flash TTS — Ekspresif & detail",
    modelOpt2: "Gemini 3.8 Flash-Lite — Cepat & ringan",
    voiceLabel: "SUARA DASAR",
    optMale: "🎙 Karakter pria",
    optFemale: "🎙 Karakter wanita",
    vFenrir: "Fenrir — Berat, tegas & maskulin",
    vCharon: "Charon — Dalam, tenang & sinematik",
    vOrus: "Orus — Berwibawa & stabil",
    vPuck: "Puck — Energik, muda & santai",
    vAlnilam: "Alnilam — Mantap & seperti narator",
    vKore: "Kore — Jernih, tegas & profesional",
    vAoede: "Aoede — Hangat, lembut & emosional",
    vLeda: "Leda — Muda, ceria & segar",
    vCallirrhoe: "Callirrhoe — Ramah & natural",
    vDespina: "Despina — Halus & ekspresif",
    presetLabel: "PRESET ARTISTIK",
    quickPick: "PILIH CEPAT",
    pRaspyMale: "Pria serak berat",
    pOldMan: "Kakek bijak",
    pOldWoman: "Nenek lembut",
    pElegantWoman: "Wanita elegan",
    pNewsAnchor: "Pembawa berita",
    pHorror: "Bisikan horor",
    pTrailer: "Trailer epik",
    pBedtime: "Dongeng malam",
    styleLabel: "PROMPT PENGARAH SUARA",
    stylePlaceholder: "Jelaskan tekstur suara, usia, emosi, tempo, atau suasana...",
    styleHint: "Jelaskan nada dan cara bicara. Kosongkan untuk suara netral.",
    scriptTitle: "Ruang naskah",
    scriptSub: "Setiap suara yang berkesan dimulai dari cerita yang baik.",
    toolbarLabel: "SISIPKAN EKSPRESI",
    tagSigh: "+ Hela napas",
    tagLaugh: "+ Tertawa",
    textPlaceholder: "Tulis naskahmu di sini...",
    scriptHint: "Tanda baca membantu menghasilkan jeda yang alami.",
    charUnit: "karakter",
    generateBtn: "Buat audio suara",
    masterOutput: "HASIL MASTER",
    resultTitle: "Suaramu siap didengar",
    downloadBtn: "↓ Unduh WAV",
    historyTitle: "Rekaman terbaru",
    historyLimit: "Maksimal 5 rekaman dalam sesi ini",
    historyDl: "↓ Unduh WAV",
    footerText: "Didukung Gemini TTS · Berjalan di browser",
    defaultText: "Selamat malam semuanya. Duduklah sebentar, ada kisah lama yang belum pernah aku ceritakan kepada siapa pun.",
    presets: {
      raspyMale: "suara pria dewasa yang berat, serak basah, tenang, dan berwibawa",
      oldMan: "suara kakek orang tua berumur 75 tahun, agak serak, pelan, bijaksana, dan sedikit bergetar",
      oldWoman: "suara nenek tua yang lembut, hangat, pelan, penuh kasih sayang, dan napas agak berat",
      elegantWoman: "suara wanita dewasa yang elegan, ramah, jernih, dan intonasi natural",
      newsAnchor: "gaya pembawa berita televisi yang tegas, profesional, jelas, dan bertempo sedang",
      horror: "berbisik pelan, suara serak misterius, tegang, seperti bercerita horor di malam hari",
      trailer: "suara narator trailer film epik, dramatis, bertenaga, berat, dan penuh penekanan",
      bedtime: "suara pencerita dongeng pengantar tidur yang sangat lembut, menenangkan, lambat, dan hangat"
    },
    msg: {
      enterKeyFirst: "Masukkan API Key terlebih dahulu.",
      keySaved: "API Key disimpan di browser. Studio siap digunakan!",
      keyCleared: "API Key dihapus dari browser.",
      missingKey: "API Key belum diisi. Buka pengaturan API dan masukkan Gemini API Key milikmu.",
      emptyText: "Naskah tidak boleh kosong.",
      loading: "⏳ Sedang membuat karakter suara... mohon tunggu.",
      noAudio: "Respons API tidak berisi data audio. Coba sesuaikan naskah atau prompt.",
      success: "✓ Audio berhasil dibuat!",
      failPrefix: "Gagal"
    }
  },
  en: {
    studioReady: "Studio ready",
    heroEyebrow: "YOUR VOICE. YOUR STORY.",
    heroTitle: "Give your words<br /><span>a voice.</span>",
    heroDescription: "Turn your script into expressive AI speech. Shape the voice, set the mood, and bring every line to life.",
    heroNote: "No Andryaoe account required",
    drawerTitle: "Gemini API configuration",
    drawerDescription: "Your key stays in this browser and is sent to Google when you generate audio. It is not sent to an Andryaoe server.",
    rememberKey: "Remember on this device",
    securityNote: "Use your own API key. Avoid saving it on shared devices. Restrict the key in Google AI Studio where available.",
    apiPlaceholder: "Paste your Gemini API key...",
    showKey: "Show",
    hideKey: "Hide",
    saveKeyBtn: "Save key",
    clearKeyBtn: "Remove key",
    keyReady: "API ready",
    keyEmpty: "Set API key",
    mixerTitle: "Voice character",
    mixerSub: "Build the sound and personality of your voice.",
    modelLabel: "AI ENGINE",
    modelOpt1: "Gemini 3.8 Flash TTS — Expressive & detailed",
    modelOpt2: "Gemini 3.8 Flash-Lite — Fast & lightweight",
    voiceLabel: "BASE VOICE",
    optMale: "🎙 Male voices",
    optFemale: "🎙 Female voices",
    vFenrir: "Fenrir — Deep, bold & masculine",
    vCharon: "Charon — Deep, calm & cinematic",
    vOrus: "Orus — Authoritative & steady",
    vPuck: "Puck — Energetic, youthful & casual",
    vAlnilam: "Alnilam — Strong & narrator-like",
    vKore: "Kore — Clear, firm & professional",
    vAoede: "Aoede — Warm, gentle & emotional",
    vLeda: "Leda — Young, cheerful & bright",
    vCallirrhoe: "Callirrhoe — Friendly & natural",
    vDespina: "Despina — Smooth & expressive",
    presetLabel: "ARTISTIC PRESETS",
    quickPick: "QUICK PICK",
    pRaspyMale: "Deep raspy male",
    pOldMan: "Wise elder",
    pOldWoman: "Gentle grandmother",
    pElegantWoman: "Elegant woman",
    pNewsAnchor: "News anchor",
    pHorror: "Horror whisper",
    pTrailer: "Epic trailer",
    pBedtime: "Bedtime story",
    styleLabel: "VOICE DIRECTOR PROMPT",
    stylePlaceholder: "Describe voice texture, age, emotion, pace, or atmosphere...",
    styleHint: "Describe the tone and delivery. Leave empty for a neutral voice.",
    scriptTitle: "Script booth",
    scriptSub: "Every great voice starts with a good story.",
    toolbarLabel: "ADD DELIVERY CUES",
    tagSigh: "+ Sigh",
    tagLaugh: "+ Laugh",
    textPlaceholder: "Write your script here...",
    scriptHint: "Punctuation helps create natural pauses.",
    charUnit: "chars",
    generateBtn: "Generate voice audio",
    masterOutput: "MASTER OUTPUT",
    resultTitle: "Your voice is ready",
    downloadBtn: "↓ Download WAV",
    historyTitle: "Recent takes",
    historyLimit: "Up to 5 takes in this session",
    historyDl: "↓ Download WAV",
    footerText: "Powered by Gemini TTS · Runs in your browser",
    defaultText: "Good evening everyone. Take a seat for a moment—there is an old story I have never told anyone before.",
    presets: {
      raspyMale: "deep, raspy, husky adult male voice, calm and authoritative",
      oldMan: "75-year-old wise grandfather voice, slightly raspy, slow, gentle, and slightly trembling",
      oldWoman: "gentle elderly grandmother voice, warm, soft, slow, loving, with soft breathing",
      elegantWoman: "elegant adult woman voice, friendly, crystal clear, and natural intonation",
      newsAnchor: "professional TV news anchor style, firm, articulate, clear, and moderate pace",
      horror: "soft mysterious raspy whisper, tense, like telling a horror story late at night",
      trailer: "epic movie trailer narrator voice, dramatic, powerful, deep, and emphatic",
      bedtime: "very soft bedtime storyteller voice, soothing, slow, calm, and warm"
    },
    msg: {
      enterKeyFirst: "Please enter your API key first.",
      keySaved: "API key saved in this browser. Studio is ready!",
      keyCleared: "API key removed from this browser.",
      missingKey: "API key is missing. Open API settings and enter your own Gemini API key.",
      emptyText: "Script text cannot be empty.",
      loading: "⏳ Creating your voice... please wait.",
      noAudio: "API response did not contain audio data. Try adjusting your script or prompt.",
      success: "✓ Audio generated successfully!",
      failPrefix: "Failed"
    }
  }
};

let currentLang = localStorage.getItem(LANG_KEY) === "en" ? "en" : "id";

const langBtns = document.querySelectorAll(".lang-btn");
const apiToggleBtn = document.getElementById("apiToggleBtn");
const apiDrawer = document.getElementById("apiDrawer");
const closeApiBtn = document.getElementById("closeApiBtn");
const keyStatus = document.getElementById("keyStatus");
const apiKeyInput = document.getElementById("apiKeyInput");
const rememberKeyCheck = document.getElementById("rememberKeyCheck");
const toggleKeyBtn = document.getElementById("toggleKeyBtn");
const saveKeyBtn = document.getElementById("saveKeyBtn");
const clearKeyBtn = document.getElementById("clearKeyBtn");
const modelSelect = document.getElementById("modelSelect");
const voiceSelect = document.getElementById("voiceSelect");
const optMale = document.getElementById("optMale");
const optFemale = document.getElementById("optFemale");
const styleInput = document.getElementById("styleInput");
const textInput = document.getElementById("textInput");
const charCount = document.getElementById("charCount");
const presetBtns = document.querySelectorAll(".preset-btn");
const tagBtns = document.querySelectorAll(".tag-btn");
const generateBtn = document.getElementById("generateBtn");
const brandVisualizer = document.getElementById("brandVisualizer");
const statusBox = document.getElementById("statusBox");
const resultSection = document.getElementById("resultSection");
const eqVisualizer = document.getElementById("eqVisualizer");
const audioPlayer = document.getElementById("audioPlayer");
const downloadLink = document.getElementById("downloadLink");
const historySection = document.getElementById("historySection");
const historyList = document.getElementById("historyList");

const sessionHistory = [];
let activeMainUrl = null;

function getStoredKey() {
  return sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(STORAGE_KEY) || "";
}

function applyLanguage(newLang, isInitial = false) {
  const previousLang = currentLang;
  currentLang = newLang;
  localStorage.setItem(LANG_KEY, currentLang);
  document.documentElement.lang = currentLang;
  const t = I18N[currentLang];

  langBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.lang === currentLang));

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key]) {
      if (key === "heroTitle") el.innerHTML = t[key];
      else el.textContent = t[key];
    }
  });

  optMale.label = t.optMale;
  optFemale.label = t.optFemale;
  apiKeyInput.placeholder = t.apiPlaceholder;
  styleInput.placeholder = t.stylePlaceholder;
  textInput.placeholder = t.textPlaceholder;
  toggleKeyBtn.textContent = apiKeyInput.type === "password" ? t.showKey : t.hideKey;

  if (!isInitial && previousLang !== currentLang) {
    const oldT = I18N[previousLang];
    if (textInput.value.trim() === oldT.defaultText) textInput.value = t.defaultText;
    const activePreset = document.querySelector(".preset-btn.active");
    if (activePreset) {
      const presetKey = activePreset.dataset.preset;
      if (styleInput.value.trim() === oldT.presets[presetKey]) styleInput.value = t.presets[presetKey];
    }
  } else if (isInitial && currentLang === "en") {
    textInput.value = t.defaultText;
    styleInput.value = t.presets.raspyMale;
  }

  updateKeyUI(false);
  updateCharCount();
  renderHistory();
}

langBtns.forEach((btn) => btn.addEventListener("click", () => applyLanguage(btn.dataset.lang, false)));

function updateKeyUI(autoCollapse = false) {
  const t = I18N[currentLang];
  const savedKey = getStoredKey();
  if (savedKey) {
    apiKeyInput.value = savedKey;
    keyStatus.textContent = t.keyReady;
    if (autoCollapse) apiDrawer.classList.add("hidden");
  } else {
    apiKeyInput.value = "";
    keyStatus.textContent = t.keyEmpty;
    if (autoCollapse) apiDrawer.classList.remove("hidden");
  }
}

apiToggleBtn.addEventListener("click", () => apiDrawer.classList.toggle("hidden"));
closeApiBtn.addEventListener("click", () => apiDrawer.classList.add("hidden"));

saveKeyBtn.addEventListener("click", () => {
  const messages = I18N[currentLang].msg;
  const value = apiKeyInput.value.trim();
  if (!value) {
    showStatus("error", messages.enterKeyFirst);
    return;
  }
  // Clear both stores first so only the selected storage mode remains active.
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  if (rememberKeyCheck.checked) localStorage.setItem(STORAGE_KEY, value);
  else sessionStorage.setItem(SESSION_KEY, value);
  updateKeyUI(true);
  showStatus("success", messages.keySaved);
});

clearKeyBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  updateKeyUI(false);
  showStatus("success", I18N[currentLang].msg.keyCleared);
});

toggleKeyBtn.addEventListener("click", () => {
  const showing = apiKeyInput.type === "password";
  apiKeyInput.type = showing ? "text" : "password";
  toggleKeyBtn.textContent = showing ? I18N[currentLang].hideKey : I18N[currentLang].showKey;
});

presetBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    presetBtns.forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");
    voiceSelect.value = btn.dataset.voice;
    styleInput.value = I18N[currentLang].presets[btn.dataset.preset] || "";
  });
});

tagBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const tag = btn.dataset.tag;
    const start = textInput.selectionStart ?? textInput.value.length;
    const end = textInput.selectionEnd ?? textInput.value.length;
    textInput.value = textInput.value.slice(0, start) + tag + textInput.value.slice(end);
    const newPosition = start + tag.length;
    textInput.focus();
    textInput.setSelectionRange(newPosition, newPosition);
    updateCharCount();
  });
});

function updateCharCount() {
  charCount.textContent = `${textInput.value.length} ${I18N[currentLang].charUnit}`;
}
textInput.addEventListener("input", updateCharCount);

audioPlayer.addEventListener("play", () => eqVisualizer.classList.add("is-playing"));
["pause", "ended"].forEach((eventName) => audioPlayer.addEventListener(eventName, () => eqVisualizer.classList.remove("is-playing")));

function showStatus(type, message) {
  statusBox.className = `status ${type}`;
  statusBox.textContent = message;
}

function base64ToUint8Array(base64) {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
  return bytes;
}

function isWavFormat(bytes) {
  return bytes.length >= 12 && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46;
}

function parseSampleRate(mimeType) {
  if (!mimeType) return 24000;
  const match = mimeType.match(/rate=(\d+)/i);
  return match ? parseInt(match[1], 10) : 24000;
}

function createWavHeader(dataLength, sampleRate = 24000, channels = 1, bitsPerSample = 16) {
  const buffer = new ArrayBuffer(44);
  const view = new DataView(buffer);
  const byteRate = (sampleRate * channels * bitsPerSample) / 8;
  const blockAlign = (channels * bitsPerSample) / 8;
  const writeString = (offset, value) => {
    for (let i = 0; i < value.length; i++) view.setUint8(offset + i, value.charCodeAt(i));
  };
  writeString(0, "RIFF");
  view.setUint32(4, 36 + dataLength, true);
  writeString(8, "WAVE");
  writeString(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeString(36, "data");
  view.setUint32(40, dataLength, true);
  return new Uint8Array(buffer);
}

function buildAudioBlob(base64Data, mimeType) {
  const bytes = base64ToUint8Array(base64Data);
  if (isWavFormat(bytes) || (mimeType && mimeType.toLowerCase().includes("wav"))) {
    return new Blob([bytes], { type: "audio/wav" });
  }
  const header = createWavHeader(bytes.length, parseSampleRate(mimeType), 1, 16);
  return new Blob([header, bytes], { type: "audio/wav" });
}

function addToHistory(item) {
  sessionHistory.unshift(item);
  if (sessionHistory.length > 5) {
    const removed = sessionHistory.pop();
    URL.revokeObjectURL(removed.url);
  }
  renderHistory();
}

function renderHistory() {
  if (!sessionHistory.length) {
    historySection.classList.add("hidden");
    return;
  }
  const t = I18N[currentLang];
  historySection.classList.remove("hidden");
  historyList.innerHTML = "";

  sessionHistory.forEach((entry) => {
    const card = document.createElement("div");
    card.className = "history-item";
    const meta = document.createElement("div");
    meta.className = "history-meta";
    const voice = document.createElement("span");
    const shortStyle = entry.style ? (entry.style.length > 42 ? `${entry.style.slice(0, 42)}...` : entry.style) : "Normal";
    voice.textContent = `${entry.voice} · ${shortStyle}`;
    const time = document.createElement("span");
    time.textContent = entry.time;
    meta.append(voice, time);

    const script = document.createElement("div");
    script.className = "history-text";
    script.textContent = entry.text.length > 110 ? `${entry.text.slice(0, 110)}...` : entry.text;

    const audio = document.createElement("audio");
    audio.controls = true;
    audio.src = entry.url;

    const download = document.createElement("a");
    download.href = entry.url;
    download.download = `andryaoe-tts-${entry.voice.toLowerCase()}.wav`;
    download.className = "history-dl";
    download.textContent = t.historyDl;

    card.append(meta, script, audio, download);
    historyList.appendChild(card);
  });
}

async function generateVoice() {
  const messages = I18N[currentLang].msg;
  const apiKey = (getStoredKey() || apiKeyInput.value).trim();
  const model = modelSelect.value;
  const voice = voiceSelect.value;
  const style = styleInput.value.trim();
  const text = textInput.value.trim();

  if (!apiKey) {
    apiDrawer.classList.remove("hidden");
    showStatus("error", messages.missingKey);
    return;
  }
  if (!text) {
    showStatus("error", messages.emptyText);
    return;
  }

  generateBtn.disabled = true;
  brandVisualizer.classList.add("is-generating");
  showStatus("loading", messages.loading);

  const part = { text };
  if (style) part.speechMetadata = { style };
  const payload = {
    contents: [{ role: "user", parts: [part] }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } }
    }
  };

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data?.error?.message || `HTTP Error ${response.status}`);

    const parts = data?.candidates?.[0]?.content?.parts || [];
    const audioPart = parts.find((item) => item.inlineData && item.inlineData.data);
    if (!audioPart) throw new Error(messages.noAudio);

    const blob = buildAudioBlob(audioPart.inlineData.data, audioPart.inlineData.mimeType);
    const mainUrl = URL.createObjectURL(blob);
    const historyUrl = URL.createObjectURL(blob);
    if (activeMainUrl) URL.revokeObjectURL(activeMainUrl);
    activeMainUrl = mainUrl;

    audioPlayer.src = mainUrl;
    downloadLink.href = mainUrl;
    downloadLink.download = `andryaoe-tts-${voice.toLowerCase()}-${Date.now()}.wav`;
    resultSection.classList.remove("hidden");
    audioPlayer.play().catch(() => {});

    addToHistory({
      voice,
      style,
      text,
      url: historyUrl,
      time: new Date().toLocaleTimeString(currentLang === "en" ? "en-US" : "id-ID", { hour: "2-digit", minute: "2-digit" })
    });
    showStatus("success", messages.success);
  } catch (error) {
    showStatus("error", `${messages.failPrefix}: ${error.message}`);
  } finally {
    generateBtn.disabled = false;
    brandVisualizer.classList.remove("is-generating");
  }
}

generateBtn.addEventListener("click", generateVoice);

applyLanguage(currentLang, true);
updateKeyUI(true);
