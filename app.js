const STORAGE_KEY = "suaraai_gemini_api_key"; // Keep legacy key so existing users retain their saved key.
const SESSION_KEY = "andryaoe_tts_session_api_key";
const LANG_KEY = "suaraai_ui_lang";

// Semua 30 Prebuilt Voices Gemini TTS
const PREBUILT_VOICES = [
  // Male (16)
  { id: "Algenib", gender: "male", traitId: "Serak, bertekstur & berat", traitEn: "Gravelly, raspy & deep" },
  { id: "Charon", gender: "male", traitId: "Dalam, tenang & sinematik", traitEn: "Deep, calm & cinematic" },
  { id: "Fenrir", gender: "male", traitId: "Tegas, bertenaga & maskulin", traitEn: "Excitable, bold & masculine" },
  { id: "Orus", gender: "male", traitId: "Berwibawa & stabil", traitEn: "Authoritative & steady" },
  { id: "Alnilam", gender: "male", traitId: "Mantap & seperti narator", traitEn: "Strong & narrator-like" },
  { id: "Puck", gender: "male", traitId: "Energik, muda & santai", traitEn: "Energetic, youthful & casual" },
  { id: "Enceladus", gender: "male", traitId: "Berbisik, napas lembut & intim", traitEn: "Breathy & atmospheric" },
  { id: "Iapetus", gender: "male", traitId: "Jernih & artikulasi jelas", traitEn: "Clear & articulate" },
  { id: "Umbriel", gender: "male", traitId: "Santai & mudah didengar", traitEn: "Easy-going & relaxed" },
  { id: "Algieba", gender: "male", traitId: "Halus, hangat & berkelas", traitEn: "Smooth & resonant" },
  { id: "Rasalgethi", gender: "male", traitId: "Informatif & terstruktur", traitEn: "Informative & composed" },
  { id: "Schedar", gender: "male", traitId: "Tenang, datar & stabil", traitEn: "Even & steady" },
  { id: "Achird", gender: "male", traitId: "Ramah & bersahabat", traitEn: "Friendly & approachable" },
  { id: "Zubenelgenubi", gender: "male", traitId: "Kasual & percakapan alami", traitEn: "Casual & conversational" },
  { id: "Sadachbia", gender: "male", traitId: "Hidup, dinamis & ekspresif", traitEn: "Lively & vivid" },
  { id: "Sadaltager", gender: "male", traitId: "Bijak & berwawasan", traitEn: "Knowledgeable & learned" },
  // Female (14)
  { id: "Kore", gender: "female", traitId: "Jernih, tegas & profesional", traitEn: "Clear, firm & professional" },
  { id: "Aoede", gender: "female", traitId: "Hangat, lembut & emosional", traitEn: "Warm, gentle & emotional" },
  { id: "Leda", gender: "female", traitId: "Muda, ceria & segar", traitEn: "Young, cheerful & bright" },
  { id: "Callirrhoe", gender: "female", traitId: "Ramah & natural", traitEn: "Friendly & natural" },
  { id: "Despina", gender: "female", traitId: "Halus & ekspresif", traitEn: "Smooth & expressive" },
  { id: "Zephyr", gender: "female", traitId: "Cerah, jernih & modern", traitEn: "Bright & clear" },
  { id: "Autonoe", gender: "female", traitId: "Cerah & penuh semangat", traitEn: "Bright & energetic" },
  { id: "Erinome", gender: "female", traitId: "Jernih & presisi", traitEn: "Clear & crisp" },
  { id: "Laomedeia", gender: "female", traitId: "Ceria, positif & lincah", traitEn: "Upbeat & lively" },
  { id: "Achernar", gender: "female", traitId: "Lembut, pelan & menenangkan", traitEn: "Soft & soothing" },
  { id: "Gacrux", gender: "female", traitId: "Dewasa, matang & berwibawa", traitEn: "Mature & poised" },
  { id: "Pulcherrima", gender: "female", traitId: "Tegas, lugas & percaya diri", traitEn: "Forward & confident" },
  { id: "Vindemiatrix", gender: "female", traitId: "Lembut, penuh empati & halus", traitEn: "Gentle & empathetic" },
  { id: "Sulafat", gender: "female", traitId: "Hangat, nyaman & bercerita", traitEn: "Warm & comforting" }
];

const I18N = {
  id: {
    studioReady: "Studio siap",
    heroEyebrow: "SUARAMU. CERITAMU.",
    heroTitle: "Beri kata-katamu<br /><span>sebuah suara.</span>",
    heroDescription: "Ubah naskah menjadi suara AI yang ekspresif. Atur karakter, tentukan suasana, dan hidupkan setiap kalimat.",
    heroNote: "Tidak perlu akun Andryaoe",
    drawerTitle: "Konfigurasi Gemini API",
    drawerDescription: "Key tersimpan di browser ini dan dikirim lewat header ke Google saat membuat audio. Key tidak dikirim ke server Andryaoe.",
    rememberKey: "Simpan di perangkat ini",
    securityNote: "Gunakan API Key milikmu sendiri. Hindari menyimpannya di perangkat bersama. Batasi API Key melalui Google AI Studio jika tersedia.",
    apiPlaceholder: "Tempel Gemini API Key...",
    showKey: "Lihat",
    hideKey: "Sembunyikan",
    testKeyBtn: "Uji key",
    saveKeyBtn: "Simpan key",
    clearKeyBtn: "Hapus key",
    keyReady: "API siap",
    keyEmpty: "Atur API Key",
    mixerTitle: "Karakter suara",
    mixerSub: "Bangun warna dan kepribadian suaramu.",
    modelLabel: "MESIN AI",
    modelOpt1: "Gemini 3.8 Flash TTS — Ekspresif",
    modelOpt2: "Gemini 3.8 Flash-Lite — Cepat",
    langCodeLabel: "BAHASA / AKSEN",
    langAuto: "Deteksi otomatis",
    voiceLabel: "SUARA DASAR (30)",
    filterAll: "Semua",
    filterMale: "Pria",
    filterFemale: "Wanita",
    optMale: "🎙 Karakter pria",
    optFemale: "🎙 Karakter wanita",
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
    clearStyleBtn: "Kosongkan",
    stylePlaceholder: "Jelaskan tekstur suara, usia, emosi, tempo, atau suasana...",
    styleHint: "Jelaskan nada dan cara bicara. Kosongkan untuk suara netral.",
    scriptTitle: "Ruang naskah",
    scriptSub: "Setiap suara yang berkesan dimulai dari cerita yang baik.",
    toolbarLabel: "SISIPKAN EKSPRESI",
    tagShortPause: "+ Jeda singkat",
    tagLongPause: "+ Jeda panjang",
    tagSigh: "+ Hela napas",
    tagLaugh: "+ Tertawa",
    tagChuckle: "+ Kekeh",
    tagGasp: "+ Terkesiap",
    tagBreath: "+ Tarik napas",
    textPlaceholder: "Tulis naskahmu di sini...",
    scriptHint: "Shortcut: Ctrl/Cmd + Enter untuk generate",
    charUnit: "karakter",
    wordUnit: "kata",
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
      oldMan: "suara kakek berumur 75 tahun, agak serak, pelan, bijaksana, dan sedikit bergetar",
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
      testingKey: "Menguji koneksi API Key...",
      keyValid: "✓ API Key valid dan terhubung ke Gemini API!",
      keyInvalid: "API Key ditolak",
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
    drawerDescription: "Your key stays in this browser and is sent via header to Google when you generate audio. It is not sent to an Andryaoe server.",
    rememberKey: "Remember on this device",
    securityNote: "Use your own API key. Avoid saving it on shared devices. Restrict the key in Google AI Studio where available.",
    apiPlaceholder: "Paste your Gemini API key...",
    showKey: "Show",
    hideKey: "Hide",
    testKeyBtn: "Test key",
    saveKeyBtn: "Save key",
    clearKeyBtn: "Remove key",
    keyReady: "API ready",
    keyEmpty: "Set API key",
    mixerTitle: "Voice character",
    mixerSub: "Build the sound and personality of your voice.",
    modelLabel: "AI ENGINE",
    modelOpt1: "Gemini 3.8 Flash TTS — Expressive",
    modelOpt2: "Gemini 3.8 Flash-Lite — Fast",
    langCodeLabel: "LANGUAGE / ACCENT",
    langAuto: "Auto-detect",
    voiceLabel: "BASE VOICE (30)",
    filterAll: "All",
    filterMale: "Male",
    filterFemale: "Female",
    optMale: "🎙 Male voices",
    optFemale: "🎙 Female voices",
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
    clearStyleBtn: "Clear",
    stylePlaceholder: "Describe voice texture, age, emotion, pace, or atmosphere...",
    styleHint: "Describe the tone and delivery. Leave empty for a neutral voice.",
    scriptTitle: "Script booth",
    scriptSub: "Every great voice starts with a good story.",
    toolbarLabel: "ADD DELIVERY CUES",
    tagShortPause: "+ Short pause",
    tagLongPause: "+ Long pause",
    tagSigh: "+ Sigh",
    tagLaugh: "+ Laugh",
    tagChuckle: "+ Chuckle",
    tagGasp: "+ Gasp",
    tagBreath: "+ Breath",
    textPlaceholder: "Write your script here...",
    scriptHint: "Shortcut: Ctrl/Cmd + Enter to generate",
    charUnit: "chars",
    wordUnit: "words",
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
      testingKey: "Testing API key connection...",
      keyValid: "✓ API key is valid and connected to Gemini API!",
      keyInvalid: "API key rejected",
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
let currentVoiceFilter = "all";

const langBtns = document.querySelectorAll(".lang-btn");
const apiToggleBtn = document.getElementById("apiToggleBtn");
const apiDrawer = document.getElementById("apiDrawer");
const closeApiBtn = document.getElementById("closeApiBtn");
const keyStatus = document.getElementById("keyStatus");
const apiKeyInput = document.getElementById("apiKeyInput");
const rememberKeyCheck = document.getElementById("rememberKeyCheck");
const toggleKeyBtn = document.getElementById("toggleKeyBtn");
const testKeyBtn = document.getElementById("testKeyBtn");
const saveKeyBtn = document.getElementById("saveKeyBtn");
const clearKeyBtn = document.getElementById("clearKeyBtn");
const apiTestStatus = document.getElementById("apiTestStatus");

const modelSelect = document.getElementById("modelSelect");
const langCodeSelect = document.getElementById("langCodeSelect");
const voiceSelect = document.getElementById("voiceSelect");
const filterPills = document.querySelectorAll(".filter-pill");
const styleInput = document.getElementById("styleInput");
const clearStyleBtn = document.getElementById("clearStyleBtn");
const textInput = document.getElementById("textInput");
const charCount = document.getElementById("charCount");
const wordCount = document.getElementById("wordCount");
const estDuration = document.getElementById("estDuration");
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

function populateVoiceSelect(genderFilter = "all", preferredVoice = null) {
  const t = I18N[currentLang];
  const prevValue = preferredVoice || voiceSelect.value || "Algenib";
  voiceSelect.innerHTML = "";

  const males = PREBUILT_VOICES.filter((v) => v.gender === "male");
  const females = PREBUILT_VOICES.filter((v) => v.gender === "female");

  const appendGroup = (label, list) => {
    if (!list.length) return;
    const group = document.createElement("optgroup");
    group.label = label;
    list.forEach((v) => {
      const opt = document.createElement("option");
      opt.value = v.id;
      const trait = currentLang === "en" ? v.traitEn : v.traitId;
      opt.textContent = `${v.id} — ${trait}`;
      group.appendChild(opt);
    });
    voiceSelect.appendChild(group);
  };

  if (genderFilter === "all" || genderFilter === "male") appendGroup(t.optMale, males);
  if (genderFilter === "all" || genderFilter === "female") appendGroup(t.optFemale, females);

  if (Array.from(voiceSelect.options).some((o) => o.value === prevValue)) {
    voiceSelect.value = prevValue;
  }
}

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    currentVoiceFilter = pill.dataset.gender;
    filterPills.forEach((p) => p.classList.toggle("active", p === pill));
    populateVoiceSelect(currentVoiceFilter);
  });
});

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

  populateVoiceSelect(currentVoiceFilter, isInitial ? "Algenib" : null);
  updateKeyUI(false);
  updateScriptMetrics();
  renderHistory();
}

langBtns.forEach((btn) => btn.addEventListener("click", () => applyLanguage(btn.dataset.lang, false)));

function updateKeyUI(autoCollapse = false) {
  const t = I18N[currentLang];
  const savedLocal = localStorage.getItem(STORAGE_KEY);
  const savedSession = sessionStorage.getItem(SESSION_KEY);
  const savedKey = savedSession || savedLocal || "";

  if (savedKey) {
    rememberKeyCheck.checked = Boolean(savedLocal && !savedSession);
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
  apiTestStatus.classList.add("hidden");
  updateKeyUI(false);
  showStatus("success", I18N[currentLang].msg.keyCleared);
});

toggleKeyBtn.addEventListener("click", () => {
  const showing = apiKeyInput.type === "password";
  apiKeyInput.type = showing ? "text" : "password";
  toggleKeyBtn.textContent = showing ? I18N[currentLang].hideKey : I18N[currentLang].showKey;
});

testKeyBtn.addEventListener("click", async () => {
  const messages = I18N[currentLang].msg;
  const key = (apiKeyInput.value || getStoredKey()).trim();
  if (!key) {
    apiTestStatus.className = "api-test-status fail";
    apiTestStatus.textContent = messages.enterKeyFirst;
    return;
  }
  testKeyBtn.disabled = true;
  apiTestStatus.className = "api-test-status";
  apiTestStatus.classList.remove("hidden");
  apiTestStatus.textContent = messages.testingKey;
  try {
    const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=5", {
      headers: { "x-goog-api-key": key }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
    apiTestStatus.className = "api-test-status ok";
    apiTestStatus.textContent = messages.keyValid;
  } catch (err) {
    apiTestStatus.className = "api-test-status fail";
    apiTestStatus.textContent = `${messages.keyInvalid}: ${err.message}`;
  } finally {
    testKeyBtn.disabled = false;
  }
});

// Preset & manual edit sync
function clearPresetActiveState() {
  presetBtns.forEach((item) => item.classList.remove("active"));
}

presetBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    clearPresetActiveState();
    btn.classList.add("active");
    if (!Array.from(voiceSelect.options).some((o) => o.value === btn.dataset.voice)) {
      currentVoiceFilter = "all";
      filterPills.forEach((p) => p.classList.toggle("active", p.dataset.gender === "all"));
      populateVoiceSelect("all", btn.dataset.voice);
    }
    voiceSelect.value = btn.dataset.voice;
    styleInput.value = I18N[currentLang].presets[btn.dataset.preset] || "";
  });
});

voiceSelect.addEventListener("change", clearPresetActiveState);
styleInput.addEventListener("input", clearPresetActiveState);
clearStyleBtn.addEventListener("click", () => {
  styleInput.value = "";
  clearPresetActiveState();
  styleInput.focus();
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
    updateScriptMetrics();
  });
});

function updateScriptMetrics() {
  const t = I18N[currentLang];
  const raw = textInput.value;
  const words = raw.replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  const seconds = Math.max(0, Math.round((words / 145) * 60));

  charCount.textContent = `${raw.length} ${t.charUnit}`;
  wordCount.textContent = `${words} ${t.wordUnit}`;
  estDuration.textContent = seconds >= 60
    ? `~${Math.floor(seconds / 60)}m ${seconds % 60}s`
    : `~${seconds}s`;
}
textInput.addEventListener("input", updateScriptMetrics);

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    if (document.activeElement === textInput || document.activeElement === styleInput) {
      e.preventDefault();
      generateVoice();
    }
  }
});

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
  const langCode = langCodeSelect.value;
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

  const speechConfig = {
    voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } }
  };
  if (langCode !== "auto") speechConfig.languageCode = langCode;

  const payload = {
    contents: [{ role: "user", parts: [part] }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig
    }
  };

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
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