const STORAGE_KEY = "suaraai_gemini_api_key";
const SESSION_KEY = "andryaoe_tts_session_api_key";
const LANG_KEY = "suaraai_ui_lang";
const CUSTOM_PRESETS_KEY = "andryaoe_tts_custom_presets";
const HERO_COLLAPSED_KEY = "andryaoe_tts_hero_collapsed";

const IDB_NAME = "andryaoe_tts_studio_db";
const IDB_STORE = "takes";
const MAX_HISTORY_TAKES = 20;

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

const SAMPLE_SCRIPTS = {
  id: {
    story: "Selamat malam semuanya. <short pause> Duduklah sebentar, ada kisah lama yang belum pernah aku ceritakan kepada siapa pun.",
    podcast: "Halo teman-teman, balik lagi di Podcast Ruang Malam! <laugh> Hari ini kita bakal bahas topik yang sering banget kalian tanyakan.",
    ad: "Capek kerja seharian tapi tidur tetap gelisah? <short pause> Kenalan dengan Aroma Tenang, teman istirahat paling nyaman di rumahmu.",
    horror: "<breath> Jangan menoleh ke belakang. <long pause> Suara langkah itu... bukan berasal dari luar rumah.",
    dialogue: [
      { speaker: 1, style: "ramah dan antusias", text: "Eh, kamu sudah coba fitur dialog dua suara di studio ini belum?" },
      { speaker: 2, style: "penasaran lalu tertawa kecil", text: "<laugh> Serius? Jadi kita bisa bikin podcast dari satu naskah saja |iya dong| keren banget itu!" },
      { speaker: 1, style: "santai dan meyakinkan", text: "Betul banget. <short pause> Tinggal atur karakter masing-masing, langsung jadi!" }
    ]
  },
  en: {
    story: "Good evening everyone. <short pause> Take a seat for a moment—there is an old story I have never told anyone before.",
    podcast: "Hey everyone, welcome back to Late Night Studio! <laugh> Today we are diving into a topic you have been asking about all week.",
    ad: "Tired of noisy mornings ruining your focus? <short pause> Meet QuietWave, pure studio clarity wherever you work.",
    horror: "<breath> Do not turn around. <long pause> Those footsteps... are coming from inside the hallway.",
    dialogue: [
      { speaker: 1, style: "cheerful and welcoming", text: "Have you tried the new two-speaker dialogue studio yet?" },
      { speaker: 2, style: "surprised and amused", text: "<laugh> Wait, really? You can stage a whole podcast |of course| in a single take?" },
      { speaker: 1, style: "warm and confident", text: "Exactly. <short pause> Just pick two voices, add your lines, and hit generate." }
    ]
  }
};

const I18N = {
  id: {
    studioReady: "Studio siap",
    heroToggleHide: "Ringkas Header",
    heroToggleShow: "Tampilkan Header",
    heroEyebrow: "SUARAMU. CERITAMU.",
    heroTitle: "Beri kata-katamu<br /><span>sebuah suara.</span>",
    heroDescription: "Ubah naskah menjadi suara AI ekspresif atau dialog dua pembicara yang alami. Atur karakter, tentukan suasana, dan hidupkan setiap kalimat.",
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
    mixerSub: "Bangun warna suara atau susun dialog 2 pembicara.",
    modeSingle: "🎙 Satu Suara",
    modeDialogue: "👥 Dialog 2 Suara",
    modelLabel: "MESIN AI",
    modelOpt1: "Gemini 3.8 Flash TTS — Ekspresif",
    modelOpt2: "Gemini 3.8 Flash-Lite — Cepat",
    langCodeLabel: "BAHASA / AKSEN",
    langAuto: "Deteksi otomatis",
    voiceLabel: "SUARA DASAR (30)",
    filterAll: "Semua",
    filterMale: "Pria",
    filterFemale: "Wanita",
    previewBtn: "Tes",
    optMale: "🎙 Karakter pria",
    optFemale: "🎙 Karakter wanita",
    presetLabel: "PRESET ARTISTIK",
    savePresetBtn: "+ Simpan Preset",
    customPresetsLabel: "PRESET PRIBADI",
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
    stylePlaceholder: "Jelaskan tekstur suara, emosi, tempo, atau suasana...",
    styleHint: "Jelaskan nada dan cara bicara. Kosongkan untuk suara netral.",
    speakerNameLabel: "NAMA",
    speakerVoiceLabel: "SUARA",
    speakerStyleLabel: "GAYA DEFAULT (OPSIONAL)",
    dialogueTip: "Tips: Gemini 3.8 mendukung sahutan alami 2 pembicara dan reaksi sisipan seperti |oh begitu| di tengah kalimat.",
    polishLabel: "Studio Polish (Fade-in/out & Normalisasi WAV)",
    tabBooth: "Ruang Naskah",
    tabHistory: "Rekaman Tersimpan",
    scriptTitle: "Ruang naskah",
    scriptSub: "Setiap suara yang berkesan dimulai dari cerita yang baik.",
    samplePick: "Contoh naskah...",
    sampleStory: "Dongeng / Cerita",
    samplePodcast: "Intro Podcast",
    sampleAd: "Iklan Produk",
    sampleHorror: "Horor Malam",
    sampleDialogue: "Dialog Podcast 2 Orang",
    enhanceBtn: "AI Perhalus",
    undoBtn: "Batal",
    toolbarLabel: "SISIPKAN EKSPRESI",
    tagShortPause: "+ Jeda singkat",
    tagLongPause: "+ Jeda panjang",
    tagSigh: "+ Hela napas",
    tagLaugh: "+ Tertawa",
    tagChuckle: "+ Kekeh",
    tagGasp: "+ Terkesiap",
    tagBreath: "+ Tarik napas",
    textPlaceholder: "Tulis naskahmu di sini...",
    addTurnBtn: "+ Tambah Baris Dialog",
    turnStylePlaceholder: "Gaya/emosi baris ini (opsional)...",
    turnTextPlaceholder: "Tulis dialog yang diucapkan...",
    scriptHint: "Shortcut: Ctrl/Cmd + Enter untuk generate",
    charUnit: "karakter",
    wordUnit: "kata",
    generateBtn: "Buat audio suara",
    masterOutput: "HASIL MASTER",
    resultTitle: "Suaramu siap didengar",
    downloadBtn: "↓ Unduh WAV",
    historyTitle: "Rekaman tersimpan",
    historyLimit: "Tersimpan permanen di browser ini (maks. 20 rekaman)",
    clearHistoryBtn: "Hapus semua",
    historyEmpty: "Belum ada rekaman tersimpan. Buat audio pertamamu untuk melihatnya di sini.",
    historyPlay: "▶ Putar",
    historyRestore: "↺ Ke Editor",
    historyDl: "↓ WAV",
    footerText: "Didukung Gemini 3.8 TTS · Berjalan lokal di browser",
    defaultText: "Selamat malam semuanya. Duduklah sebentar, ada kisah lama yang belum pernah aku ceritakan kepada siapa pun.",
    presets: {
      raspyMale: "suara pria dewasa yang berat, serak basah, tenang, dan berwibawa",
      oldMan: "suara kakek berumur 75 tahun, agak serak, pelan, bijaksana, dan sedikit bergetar",
      oldWoman: "suara nenek tua yang lembut, hangat, pelan, penuh kasih sayang, dan napas lembut",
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
      emptyDialogue: "Tambahkan minimal satu baris dialog yang berisi teks.",
      sameSpeakerNames: "Nama Pembicara A dan Pembicara B tidak boleh sama.",
      loading: "⏳ Sedang merender karakter suara... mohon tunggu.",
      loadingDialogue: "⏳ Sedang merender dialog dua pembicara... mohon tunggu.",
      enhancing: "✨ AI sedang memperhalus naskah dengan tanda jeda & ekspresi...",
      enhancedOk: "✓ Naskah diperhalus! Klik 'Batal' jika ingin kembali ke teks awal.",
      noAudio: "Respons API tidak berisi data audio. Coba sesuaikan naskah atau prompt.",
      success: "✓ Audio berhasil dibuat!",
      failPrefix: "Gagal",
      promptPresetName: "Nama untuk preset pribadi ini:",
      presetSaved: "✓ Preset pribadi berhasil disimpan!",
      confirmClearHistory: "Hapus semua rekaman tersimpan dari browser ini?",
      restoredTake: "✓ Pengaturan dan naskah rekaman dimuat ke editor."
    }
  },
  en: {
    studioReady: "Studio ready",
    heroToggleHide: "Compact Header",
    heroToggleShow: "Show Header",
    heroEyebrow: "YOUR VOICE. YOUR STORY.",
    heroTitle: "Give your words<br /><span>a voice.</span>",
    heroDescription: "Turn your script into expressive AI speech or realistic two-speaker dialogues. Shape the voice, set the mood, and bring every line to life.",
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
    mixerSub: "Shape a solo voice or direct a 2-speaker dialogue.",
    modeSingle: "🎙 Single Voice",
    modeDialogue: "👥 2-Speaker Dialogue",
    modelLabel: "AI ENGINE",
    modelOpt1: "Gemini 3.8 Flash TTS — Expressive",
    modelOpt2: "Gemini 3.8 Flash-Lite — Fast",
    langCodeLabel: "LANGUAGE / ACCENT",
    langAuto: "Auto-detect",
    voiceLabel: "BASE VOICE (30)",
    filterAll: "All",
    filterMale: "Male",
    filterFemale: "Female",
    previewBtn: "Test",
    optMale: "🎙 Male voices",
    optFemale: "🎙 Female voices",
    presetLabel: "ARTISTIC PRESETS",
    savePresetBtn: "+ Save Preset",
    customPresetsLabel: "YOUR SAVED PRESETS",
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
    stylePlaceholder: "Describe voice texture, emotion, pace, or atmosphere...",
    styleHint: "Describe tone and delivery. Leave empty for neutral voice.",
    speakerNameLabel: "NAME",
    speakerVoiceLabel: "VOICE",
    speakerStyleLabel: "DEFAULT STYLE (OPTIONAL)",
    dialogueTip: "Tip: Gemini 3.8 supports natural two-speaker banter and inline reactions like |oh really| inside a line.",
    polishLabel: "Studio Polish (Fade-in/out & Normalize WAV)",
    tabBooth: "Script Booth",
    tabHistory: "Saved Takes",
    scriptTitle: "Script booth",
    scriptSub: "Every great voice starts with a good story.",
    samplePick: "Sample scripts...",
    sampleStory: "Storytelling",
    samplePodcast: "Podcast Intro",
    sampleAd: "Commercial Ad",
    sampleHorror: "Midnight Horror",
    sampleDialogue: "2-Speaker Podcast",
    enhanceBtn: "AI Polish",
    undoBtn: "Undo",
    toolbarLabel: "INSERT VOCAL CUES",
    tagShortPause: "+ Short pause",
    tagLongPause: "+ Long pause",
    tagSigh: "+ Sigh",
    tagLaugh: "+ Laugh",
    tagChuckle: "+ Chuckle",
    tagGasp: "+ Gasp",
    tagBreath: "+ Breath",
    textPlaceholder: "Write your script here...",
    addTurnBtn: "+ Add Dialogue Line",
    turnStylePlaceholder: "Line emotion/style (optional)...",
    turnTextPlaceholder: "Write spoken dialogue line...",
    scriptHint: "Shortcut: Ctrl/Cmd + Enter to generate",
    charUnit: "chars",
    wordUnit: "words",
    generateBtn: "Generate voice audio",
    masterOutput: "MASTER OUTPUT",
    resultTitle: "Your voice is ready",
    downloadBtn: "↓ Download WAV",
    historyTitle: "Saved takes",
    historyLimit: "Stored locally in this browser (up to 20 takes)",
    clearHistoryBtn: "Clear all",
    historyEmpty: "No saved takes yet. Generate your first voice clip to see it here.",
    historyPlay: "▶ Play",
    historyRestore: "↺ To Editor",
    historyDl: "↓ WAV",
    footerText: "Powered by Gemini 3.8 TTS · Runs locally in your browser",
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
      emptyDialogue: "Please add at least one dialogue line with text.",
      sameSpeakerNames: "Speaker A and Speaker B must have different names.",
      loading: "⏳ Rendering voice audio... please wait.",
      loadingDialogue: "⏳ Rendering two-speaker dialogue... please wait.",
      enhancing: "✨ AI is polishing script punctuation & vocal cues...",
      enhancedOk: "✓ Script polished! Click 'Undo' to restore original text.",
      noAudio: "API response did not contain audio data. Try adjusting your script or prompt.",
      success: "✓ Audio generated successfully!",
      failPrefix: "Failed",
      promptPresetName: "Name for this custom preset:",
      presetSaved: "✓ Custom preset saved!",
      confirmClearHistory: "Delete all saved takes from this browser?",
      restoredTake: "✓ Settings and script loaded back to editor."
    }
  }
};

// State
let currentLang = localStorage.getItem(LANG_KEY) === "en" ? "en" : "id";
let currentMode = "single";
let currentVoiceFilter = "all";
let activeMainUrl = null;
let lastFocusedInput = null;
let preEnhanceBackup = null;
let waveformPeaks = [];
const previewCache = new Map();
let previewAudioObj = null;
let fallbackMemoryTakes = [];
let nextFallbackId = 1;

let dialogueTurns = [
  { id: 1, speaker: 1, style: "", text: "Halo! Selamat datang di studio suara AI dua pembicara." },
  { id: 2, speaker: 2, style: "antusias", text: "<laugh> Wah keren banget, jadi kita bisa ngobrol langsung seperti podcast ya!" }
];
let nextTurnId = 3;

// Elements
const langBtns = document.querySelectorAll(".lang-btn");
const heroSection = document.getElementById("heroSection");
const heroToggleBtn = document.getElementById("heroToggleBtn");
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

const modeBtns = document.querySelectorAll(".mode-btn");
const modelSelect = document.getElementById("modelSelect");
const langCodeSelect = document.getElementById("langCodeSelect");
const singleVoiceControls = document.getElementById("singleVoiceControls");
const dialogueVoiceControls = document.getElementById("dialogueVoiceControls");

const voiceSelect = document.getElementById("voiceSelect");
const filterPills = document.querySelectorAll(".filter-pill");
const previewVoiceBtn = document.getElementById("previewVoiceBtn");
const previewBtnIcon = document.getElementById("previewBtnIcon");

const presetBtns = document.querySelectorAll(".preset-btn");
const saveCustomPresetBtn = document.getElementById("saveCustomPresetBtn");
const customPresetWrap = document.getElementById("customPresetWrap");
const customPresetList = document.getElementById("customPresetList");
const styleInput = document.getElementById("styleInput");
const clearStyleBtn = document.getElementById("clearStyleBtn");

const speaker1Name = document.getElementById("speaker1Name");
const speaker1Voice = document.getElementById("speaker1Voice");
const speaker1Style = document.getElementById("speaker1Style");
const speaker2Name = document.getElementById("speaker2Name");
const speaker2Voice = document.getElementById("speaker2Voice");
const speaker2Style = document.getElementById("speaker2Style");
const polishAudioCheck = document.getElementById("polishAudioCheck");

const stageTabs = document.querySelectorAll(".stage-tab");
const boothTabPanel = document.getElementById("boothTabPanel");
const historyTabPanel = document.getElementById("historyTabPanel");
const historyBadge = document.getElementById("historyBadge");

const sampleScriptSelect = document.getElementById("sampleScriptSelect");
const enhanceScriptBtn = document.getElementById("enhanceScriptBtn");
const undoEnhanceBtn = document.getElementById("undoEnhanceBtn");
const tagBtns = document.querySelectorAll(".tag-btn");

const singleEditorWrap = document.getElementById("singleEditorWrap");
const dialogueEditorWrap = document.getElementById("dialogueEditorWrap");
const textInput = document.getElementById("textInput");
const dialogueTurnsList = document.getElementById("dialogueTurnsList");
const addTurnBtn = document.getElementById("addTurnBtn");

const charCount = document.getElementById("charCount");
const wordCount = document.getElementById("wordCount");
const estDuration = document.getElementById("estDuration");
const generateBtn = document.getElementById("generateBtn");
const brandVisualizer = document.getElementById("brandVisualizer");
const statusBox = document.getElementById("statusBox");

const resultSection = document.getElementById("resultSection");
const resultTakeTitle = document.getElementById("resultTakeTitle");
const eqVisualizer = document.getElementById("eqVisualizer");
const audioPlayer = document.getElementById("audioPlayer");
const playPauseBtn = document.getElementById("playPauseBtn");
const waveformCanvas = document.getElementById("waveformCanvas");
const currentTimeLabel = document.getElementById("currentTimeLabel");
const totalTimeLabel = document.getElementById("totalTimeLabel");
const speedBtns = document.querySelectorAll(".speed-btn");
const muteBtn = document.getElementById("muteBtn");
const downloadLink = document.getElementById("downloadLink");

const historyList = document.getElementById("historyList");
const historyEmptyState = document.getElementById("historyEmptyState");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

// ==========================================
// 1. HERO COLLAPSE & STAGE TABS
// ==========================================
function applyHeroCollapsed(collapsed) {
  heroSection.classList.toggle("is-collapsed", collapsed);
  localStorage.setItem(HERO_COLLAPSED_KEY, collapsed ? "1" : "0");
  const t = I18N[currentLang];
  heroToggleBtn.textContent = collapsed ? t.heroToggleShow : t.heroToggleHide;
}

heroToggleBtn.addEventListener("click", () => {
  applyHeroCollapsed(!heroSection.classList.contains("is-collapsed"));
});

stageTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;
    stageTabs.forEach((b) => {
      const active = b.dataset.tab === target;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    boothTabPanel.classList.toggle("hidden", target !== "booth");
    historyTabPanel.classList.toggle("hidden", target !== "history");
  });
});

// ==========================================
// 2. API KEY MANAGEMENT
// ==========================================
function getStoredKey() {
  return sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(STORAGE_KEY) || "";
}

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

// ==========================================
// 3. 30 VOICES & PREVIEW
// ==========================================
function populateVoiceDropdown(selectEl, genderFilter = "all", preferredValue = null) {
  const t = I18N[currentLang];
  const prevValue = preferredValue || selectEl.value;
  selectEl.innerHTML = "";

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
    selectEl.appendChild(group);
  };

  if (genderFilter === "all" || genderFilter === "male") appendGroup(t.optMale, males);
  if (genderFilter === "all" || genderFilter === "female") appendGroup(t.optFemale, females);

  if (Array.from(selectEl.options).some((o) => o.value === prevValue)) {
    selectEl.value = prevValue;
  }
}

function populateAllVoiceSelects(initial = false) {
  populateVoiceDropdown(voiceSelect, currentVoiceFilter, initial ? "Algenib" : null);
  populateVoiceDropdown(speaker1Voice, "all", initial ? "Orus" : null);
  populateVoiceDropdown(speaker2Voice, "all", initial ? "Callirrhoe" : null);
}

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    currentVoiceFilter = pill.dataset.gender;
    filterPills.forEach((p) => p.classList.toggle("active", p === pill));
    populateVoiceDropdown(voiceSelect, currentVoiceFilter);
  });
});

previewVoiceBtn.addEventListener("click", async () => {
  const messages = I18N[currentLang].msg;
  const apiKey = (getStoredKey() || apiKeyInput.value).trim();
  if (!apiKey) {
    apiDrawer.classList.remove("hidden");
    showStatus("error", messages.missingKey);
    return;
  }

  const voice = voiceSelect.value;
  const cacheKey = `${voice}_${currentLang}`;
  if (previewAudioObj) {
    previewAudioObj.pause();
    previewAudioObj = null;
  }

  if (previewCache.has(cacheKey)) {
    previewAudioObj = new Audio(previewCache.get(cacheKey));
    previewAudioObj.play().catch(() => {});
    return;
  }

  previewVoiceBtn.disabled = true;
  previewBtnIcon.textContent = "⏳";
  try {
    const sampleText = currentLang === "en"
      ? `Hello, my name is ${voice}. This is a preview of my voice.`
      : `Halo, namaku ${voice}. Ini adalah contoh karakter suaraku.`;

    const payload = {
      contents: [{ role: "user", parts: [{ text: sampleText }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } }
      }
    };

    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-lite-tts:generateContent",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify(payload)
      }
    );
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);

    const audioPart = (data?.candidates?.[0]?.content?.parts || []).find((p) => p.inlineData?.data);
    if (!audioPart) throw new Error(messages.noAudio);

    const blob = buildAudioBlob(audioPart.inlineData.data, audioPart.inlineData.mimeType, false);
    const url = URL.createObjectURL(blob);
    previewCache.set(cacheKey, url);
    previewAudioObj = new Audio(url);
    previewAudioObj.play().catch(() => {});
  } catch (err) {
    showStatus("error", `${messages.failPrefix}: ${err.message}`);
  } finally {
    previewVoiceBtn.disabled = false;
    previewBtnIcon.textContent = "▶";
  }
});

// ==========================================
// 4. PRESETS (ARTISTIC + CUSTOM SAVED)
// ==========================================
function clearPresetActiveState() {
  presetBtns.forEach((b) => b.classList.remove("active"));
  document.querySelectorAll(".custom-preset-chip").forEach((c) => c.classList.remove("active"));
}

function ensureVoiceInSelect(voiceId) {
  if (!Array.from(voiceSelect.options).some((o) => o.value === voiceId)) {
    currentVoiceFilter = "all";
    filterPills.forEach((p) => p.classList.toggle("active", p.dataset.gender === "all"));
    populateVoiceDropdown(voiceSelect, "all", voiceId);
  }
  voiceSelect.value = voiceId;
}

presetBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    clearPresetActiveState();
    btn.classList.add("active");
    ensureVoiceInSelect(btn.dataset.voice);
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

function loadCustomPresets() {
  try {
    return JSON.parse(localStorage.getItem(CUSTOM_PRESETS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveCustomPresets(list) {
  localStorage.setItem(CUSTOM_PRESETS_KEY, JSON.stringify(list));
}

function renderCustomPresets() {
  const list = loadCustomPresets();
  customPresetList.innerHTML = "";
  customPresetWrap.classList.toggle("hidden", list.length === 0);

  list.forEach((item, index) => {
    const chip = document.createElement("div");
    chip.className = "custom-preset-chip";

    const applyBtn = document.createElement("button");
    applyBtn.type = "button";
    applyBtn.style.cssText = "border:0;background:transparent;color:inherit;font:inherit;padding:0;";
    applyBtn.textContent = `${item.name} (${item.voice})`;
    applyBtn.addEventListener("click", () => {
      clearPresetActiveState();
      chip.classList.add("active");
      ensureVoiceInSelect(item.voice);
      styleInput.value = item.style;
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "custom-preset-del";
    delBtn.textContent = "×";
    delBtn.title = "Delete preset";
    delBtn.addEventListener("click", () => {
      const updated = loadCustomPresets().filter((_, i) => i !== index);
      saveCustomPresets(updated);
      renderCustomPresets();
    });

    chip.append(applyBtn, delBtn);
    customPresetList.appendChild(chip);
  });
}

saveCustomPresetBtn.addEventListener("click", () => {
  const t = I18N[currentLang];
  const name = prompt(t.msg.promptPresetName);
  if (!name || !name.trim()) return;
  const list = loadCustomPresets();
  list.unshift({
    name: name.trim().slice(0, 28),
    voice: voiceSelect.value,
    style: styleInput.value.trim()
  });
  saveCustomPresets(list.slice(0, 12));
  renderCustomPresets();
  showStatus("success", t.msg.presetSaved);
});

// ==========================================
// 5. MODE SWITCH & MULTI-SPEAKER DIALOGUE
// ==========================================
function setMode(mode) {
  currentMode = mode;
  modeBtns.forEach((b) => {
    const active = b.dataset.mode === mode;
    b.classList.toggle("active", active);
    b.setAttribute("aria-selected", String(active));
  });
  const isDialogue = mode === "dialogue";
  singleVoiceControls.classList.toggle("hidden", isDialogue);
  dialogueVoiceControls.classList.toggle("hidden", !isDialogue);
  singleEditorWrap.classList.toggle("hidden", isDialogue);
  dialogueEditorWrap.classList.toggle("hidden", !isDialogue);

  if (isDialogue) renderDialogueTurns();
  updateScriptMetrics();
}

modeBtns.forEach((btn) => btn.addEventListener("click", () => setMode(btn.dataset.mode)));

function renderDialogueTurns() {
  const t = I18N[currentLang];
  const s1 = speaker1Name.value.trim() || "Speaker A";
  const s2 = speaker2Name.value.trim() || "Speaker B";
  dialogueTurnsList.innerHTML = "";

  dialogueTurns.forEach((turn, idx) => {
    const card = document.createElement("div");
    card.className = "turn-card";

    const header = document.createElement("div");
    header.className = "turn-header";

    const picker = document.createElement("div");
    picker.className = "turn-speaker-pick";

    const btnA = document.createElement("button");
    btnA.type = "button";
    btnA.className = `turn-speaker-btn ${turn.speaker === 1 ? "active-a" : ""}`;
    btnA.textContent = s1;
    btnA.addEventListener("click", () => {
      turn.speaker = 1;
      renderDialogueTurns();
    });

    const btnB = document.createElement("button");
    btnB.type = "button";
    btnB.className = `turn-speaker-btn ${turn.speaker === 2 ? "active-b" : ""}`;
    btnB.textContent = s2;
    btnB.addEventListener("click", () => {
      turn.speaker = 2;
      renderDialogueTurns();
    });

    picker.append(btnA, btnB);

    const actions = document.createElement("div");
    actions.className = "turn-actions";

    const upBtn = document.createElement("button");
    upBtn.type = "button";
    upBtn.className = "turn-icon-btn";
    upBtn.textContent = "↑";
    upBtn.disabled = idx === 0;
    upBtn.addEventListener("click", () => {
      [dialogueTurns[idx - 1], dialogueTurns[idx]] = [dialogueTurns[idx], dialogueTurns[idx - 1]];
      renderDialogueTurns();
    });

    const downBtn = document.createElement("button");
    downBtn.type = "button";
    downBtn.className = "turn-icon-btn";
    downBtn.textContent = "↓";
    downBtn.disabled = idx === dialogueTurns.length - 1;
    downBtn.addEventListener("click", () => {
      [dialogueTurns[idx + 1], dialogueTurns[idx]] = [dialogueTurns[idx], dialogueTurns[idx + 1]];
      renderDialogueTurns();
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "turn-icon-btn del";
    delBtn.textContent = "×";
    delBtn.disabled = dialogueTurns.length <= 1;
    delBtn.addEventListener("click", () => {
      dialogueTurns = dialogueTurns.filter((item) => item.id !== turn.id);
      renderDialogueTurns();
      updateScriptMetrics();
    });

    actions.append(upBtn, downBtn, delBtn);
    header.append(picker, actions);

    const styleEl = document.createElement("input");
    styleEl.type = "text";
    styleEl.className = "turn-style-input";
    styleEl.placeholder = t.turnStylePlaceholder;
    styleEl.value = turn.style;
    styleEl.addEventListener("input", (e) => {
      turn.style = e.target.value;
    });

    const textEl = document.createElement("textarea");
    textEl.className = "turn-text-input";
    textEl.placeholder = t.turnTextPlaceholder;
    textEl.value = turn.text;
    textEl.addEventListener("focus", () => { lastFocusedInput = textEl; });
    textEl.addEventListener("input", (e) => {
      turn.text = e.target.value;
      updateScriptMetrics();
    });

    card.append(header, styleEl, textEl);
    dialogueTurnsList.appendChild(card);
  });
}

[speaker1Name, speaker2Name].forEach((el) => {
  el.addEventListener("input", () => {
    if (currentMode === "dialogue") renderDialogueTurns();
  });
});

addTurnBtn.addEventListener("click", () => {
  const lastSpeaker = dialogueTurns.length ? dialogueTurns[dialogueTurns.length - 1].speaker : 2;
  dialogueTurns.push({
    id: nextTurnId++,
    speaker: lastSpeaker === 1 ? 2 : 1,
    style: "",
    text: ""
  });
  renderDialogueTurns();
  const textareas = dialogueTurnsList.querySelectorAll(".turn-text-input");
  if (textareas.length) textareas[textareas.length - 1].focus();
});

// ==========================================
// 6. SCRIPT METRICS, TAGS, SAMPLES & AI POLISH
// ==========================================
textInput.addEventListener("focus", () => { lastFocusedInput = textInput; });

tagBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const tag = btn.dataset.tag;
    let targetEl = textInput;
    if (currentMode === "dialogue") {
      if (lastFocusedInput && dialogueTurnsList.contains(lastFocusedInput)) {
        targetEl = lastFocusedInput;
      } else {
        targetEl = dialogueTurnsList.querySelector(".turn-text-input");
      }
    }
    if (!targetEl) return;

    const start = targetEl.selectionStart ?? targetEl.value.length;
    const end = targetEl.selectionEnd ?? targetEl.value.length;
    targetEl.value = targetEl.value.slice(0, start) + tag + targetEl.value.slice(end);
    targetEl.dispatchEvent(new Event("input"));
    const pos = start + tag.length;
    targetEl.focus();
    targetEl.setSelectionRange(pos, pos);
  });
});

function updateScriptMetrics() {
  const t = I18N[currentLang];
  const fullText = currentMode === "single"
    ? textInput.value
    : dialogueTurns.map((turn) => turn.text).join(" ");

  const chars = fullText.length;
  const words = fullText.replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  const seconds = Math.max(0, Math.round((words / 145) * 60));

  charCount.textContent = `${chars} ${t.charUnit}`;
  wordCount.textContent = `${words} ${t.wordUnit}`;
  estDuration.textContent = seconds >= 60
    ? `~${Math.floor(seconds / 60)}m ${seconds % 60}s`
    : `~${seconds}s`;
}

textInput.addEventListener("input", updateScriptMetrics);

sampleScriptSelect.addEventListener("change", () => {
  const pick = sampleScriptSelect.value;
  if (!pick) return;
  const samples = SAMPLE_SCRIPTS[currentLang];

  if (pick === "dialogue") {
    setMode("dialogue");
    dialogueTurns = samples.dialogue.map((item, idx) => ({
      id: nextTurnId + idx,
      speaker: item.speaker,
      style: item.style,
      text: item.text
    }));
    nextTurnId += samples.dialogue.length;
    renderDialogueTurns();
  } else {
    setMode("single");
    textInput.value = samples[pick] || "";
  }
  updateScriptMetrics();
  sampleScriptSelect.value = "";
});

enhanceScriptBtn.addEventListener("click", async () => {
  const messages = I18N[currentLang].msg;
  const apiKey = (getStoredKey() || apiKeyInput.value).trim();
  if (!apiKey) {
    apiDrawer.classList.remove("hidden");
    showStatus("error", messages.missingKey);
    return;
  }

  if (currentMode === "dialogue") {
    const rawTurns = dialogueTurns.filter((t) => t.text.trim());
    if (!rawTurns.length) {
      showStatus("error", messages.emptyDialogue);
      return;
    }
    preEnhanceBackup = { mode: "dialogue", data: JSON.parse(JSON.stringify(dialogueTurns)) };
  } else {
    if (!textInput.value.trim()) {
      showStatus("error", messages.emptyText);
      return;
    }
    preEnhanceBackup = { mode: "single", data: textInput.value };
  }

  enhanceScriptBtn.disabled = true;
  showStatus("loading", messages.enhancing);

  try {
    const promptInstruction = currentMode === "single"
      ? `Improve punctuation and pacing for natural text-to-speech delivery. Keep the exact language and meaning, do NOT add stage descriptions or explanations, and sparingly insert natural vocal tags only from this allowed list: <short pause>, <long pause>, <sigh>, <laugh>, <chuckle>, <gasp>, <breath>. Return ONLY the polished script text:\n\n${textInput.value.trim()}`
      : `Improve punctuation and pacing for a two-speaker spoken dialogue. Keep the exact JSON array structure with the same "id" and "speaker" values, and sparingly insert vocal tags only from: <short pause>, <long pause>, <sigh>, <laugh>, <chuckle>, <gasp>, <breath>. Return ONLY valid JSON array:\n\n${JSON.stringify(dialogueTurns)}`;

    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: promptInstruction }] }],
          generationConfig: { temperature: 0.4 }
        })
      }
    );
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);

    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
    if (!reply) throw new Error("Empty response from AI.");

    if (currentMode === "single") {
      textInput.value = reply.replace(/^```[\w]*\n?|\n?```$/g, "").trim();
    } else {
      const cleanedJson = reply.replace(/^```json\s*|\s*```$/g, "").trim();
      const parsed = JSON.parse(cleanedJson);
      if (Array.isArray(parsed) && parsed.length) {
        dialogueTurns = parsed.map((item, idx) => ({
          id: Number(item.id) || nextTurnId + idx,
          speaker: item.speaker === 2 ? 2 : 1,
          style: typeof item.style === "string" ? item.style : "",
          text: typeof item.text === "string" ? item.text : ""
        }));
        nextTurnId += parsed.length;
        renderDialogueTurns();
      }
    }

    undoEnhanceBtn.classList.remove("hidden");
    updateScriptMetrics();
    showStatus("success", messages.enhancedOk);
  } catch (err) {
    showStatus("error", `${messages.failPrefix}: ${err.message}`);
  } finally {
    enhanceScriptBtn.disabled = false;
  }
});

undoEnhanceBtn.addEventListener("click", () => {
  if (!preEnhanceBackup) return;
  if (preEnhanceBackup.mode === "single") {
    setMode("single");
    textInput.value = preEnhanceBackup.data;
  } else {
    setMode("dialogue");
    dialogueTurns = preEnhanceBackup.data;
    renderDialogueTurns();
  }
  preEnhanceBackup = null;
  undoEnhanceBtn.classList.add("hidden");
  updateScriptMetrics();
});

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    const active = document.activeElement;
    if (active === textInput || active === styleInput || dialogueTurnsList.contains(active)) {
      e.preventDefault();
      generateVoice();
    }
  }
});

// ==========================================
// 7. WAV HELPERS & STUDIO POLISH
// ==========================================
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

function polishWavBytes(wavBytes) {
  try {
    if (wavBytes.length < 44) return wavBytes;
    const view = new DataView(wavBytes.buffer, wavBytes.byteOffset, wavBytes.byteLength);
    let offset = 12;
    let sampleRate = 24000;
    let channels = 1;
    let bitsPerSample = 16;
    let dataOffset = -1;
    let dataSize = 0;

    while (offset + 8 <= wavBytes.length) {
      const id = String.fromCharCode(
        wavBytes[offset], wavBytes[offset + 1], wavBytes[offset + 2], wavBytes[offset + 3]
      );
      const size = view.getUint32(offset + 4, true);
      if (id === "fmt ") {
        channels = view.getUint16(offset + 10, true);
        sampleRate = view.getUint32(offset + 12, true);
        bitsPerSample = view.getUint16(offset + 22, true);
      } else if (id === "data") {
        dataOffset = offset + 8;
        dataSize = Math.min(size, wavBytes.length - dataOffset);
        break;
      }
      offset += 8 + size + (size % 2);
    }

    if (dataOffset < 0 || bitsPerSample !== 16 || dataSize < 4) return wavBytes;

    const sampleCount = Math.floor(dataSize / 2);
    const out = new Uint8Array(wavBytes);
    const outView = new DataView(out.buffer, out.byteOffset, out.byteLength);

    let peak = 0;
    for (let i = 0; i < sampleCount; i++) {
      const val = Math.abs(outView.getInt16(dataOffset + i * 2, true));
      if (val > peak) peak = val;
    }

    const targetPeak = 32767 * 0.89;
    const gain = peak > 400 ? Math.min(2.2, targetPeak / peak) : 1;
    const fadeSamples = Math.min(Math.floor(sampleCount / 4), Math.floor(sampleRate * channels * 0.025));

    for (let i = 0; i < sampleCount; i++) {
      let sample = outView.getInt16(dataOffset + i * 2, true) * gain;
      if (i < fadeSamples) sample *= i / fadeSamples;
      else if (i >= sampleCount - fadeSamples) sample *= (sampleCount - 1 - i) / fadeSamples;
      const clamped = Math.max(-32768, Math.min(32767, Math.round(sample)));
      outView.setInt16(dataOffset + i * 2, clamped, true);
    }

    return out;
  } catch {
    return wavBytes;
  }
}

function buildAudioBlob(base64Data, mimeType, applyPolish = false) {
  const bytes = base64ToUint8Array(base64Data);
  let wavBytes;
  if (isWavFormat(bytes) || (mimeType && mimeType.toLowerCase().includes("wav"))) {
    wavBytes = bytes;
  } else {
    const header = createWavHeader(bytes.length, parseSampleRate(mimeType), 1, 16);
    wavBytes = new Uint8Array(header.length + bytes.length);
    wavBytes.set(header, 0);
    wavBytes.set(bytes, header.length);
  }
  if (applyPolish) wavBytes = polishWavBytes(wavBytes);
  return new Blob([wavBytes], { type: "audio/wav" });
}

// ==========================================
// 8. CUSTOM CANVAS WAVEFORM PLAYER
// ==========================================
function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

async function extractWaveformPeaks(blob, barCount = 72) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    return Array.from({ length: barCount }, (_, i) => 0.25 + 0.5 * Math.abs(Math.sin(i * 0.45)));
  }
  const ctx = new AudioCtx();
  try {
    const arrayBuffer = await blob.arrayBuffer();
    const audioBuffer = await ctx.decodeAudioData(arrayBuffer);
    const channelData = audioBuffer.getChannelData(0);
    const step = Math.max(1, Math.floor(channelData.length / barCount));
    const peaks = [];
    for (let i = 0; i < barCount; i++) {
      let max = 0;
      const start = i * step;
      for (let j = 0; j < step && start + j < channelData.length; j++) {
        const amp = Math.abs(channelData[start + j]);
        if (amp > max) max = amp;
      }
      peaks.push(Math.max(0.08, max));
    }
    return peaks;
  } catch {
    return Array.from({ length: barCount }, (_, i) => 0.25 + 0.5 * Math.abs(Math.sin(i * 0.45)));
  } finally {
    ctx.close().catch(() => {});
  }
}

function drawWaveform(progress = 0) {
  const canvas = waveformCanvas;
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 600;
  const height = canvas.clientHeight || 58;
  if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const peaks = waveformPeaks.length ? waveformPeaks : Array(72).fill(0.3);
  const gap = 3;
  const barW = Math.max(2, (width - gap * (peaks.length - 1)) / peaks.length);
  const midY = height / 2;

  peaks.forEach((peak, idx) => {
    const x = idx * (barW + gap);
    const barH = Math.max(4, peak * (height - 8));
    const y = midY - barH / 2;
    ctx.fillStyle = idx / peaks.length <= progress ? "#65d9e8" : "rgba(165, 143, 255, 0.34)";
    if (typeof ctx.roundRect === "function") {
      ctx.beginPath();
      ctx.roundRect(x, y, barW, barH, 3);
      ctx.fill();
    } else {
      ctx.fillRect(x, y, barW, barH);
    }
  });
}

async function loadIntoMasterPlayer(blob, filename, titleText, autoPlay = true) {
  const url = URL.createObjectURL(blob);
  if (activeMainUrl) URL.revokeObjectURL(activeMainUrl);
  activeMainUrl = url;

  audioPlayer.src = url;
  downloadLink.href = url;
  downloadLink.download = filename;
  if (titleText) resultTakeTitle.textContent = titleText;
  resultSection.classList.remove("hidden");

  waveformPeaks = await extractWaveformPeaks(blob, 72);
  drawWaveform(0);

  if (autoPlay) {
    audioPlayer.play().catch(() => {});
  }
}

playPauseBtn.addEventListener("click", () => {
  if (!audioPlayer.src) return;
  if (audioPlayer.paused) audioPlayer.play().catch(() => {});
  else audioPlayer.pause();
});

waveformCanvas.addEventListener("click", (e) => {
  if (!audioPlayer.duration) return;
  const rect = waveformCanvas.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  audioPlayer.currentTime = ratio * audioPlayer.duration;
  drawWaveform(ratio);
});

audioPlayer.addEventListener("loadedmetadata", () => {
  totalTimeLabel.textContent = formatTime(audioPlayer.duration);
  currentTimeLabel.textContent = "0:00";
});

audioPlayer.addEventListener("timeupdate", () => {
  const dur = audioPlayer.duration || 0;
  const cur = audioPlayer.currentTime || 0;
  currentTimeLabel.textContent = formatTime(cur);
  totalTimeLabel.textContent = formatTime(dur);
  drawWaveform(dur ? cur / dur : 0);
});

audioPlayer.addEventListener("play", () => {
  playPauseBtn.textContent = "❚❚";
  eqVisualizer.classList.add("is-playing");
});
["pause", "ended"].forEach((ev) => {
  audioPlayer.addEventListener(ev, () => {
    playPauseBtn.textContent = "▶";
    eqVisualizer.classList.remove("is-playing");
  });
});

speedBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const rate = parseFloat(btn.dataset.speed);
    audioPlayer.playbackRate = rate;
    speedBtns.forEach((b) => b.classList.toggle("active", b === btn));
  });
});

muteBtn.addEventListener("click", () => {
  audioPlayer.muted = !audioPlayer.muted;
  muteBtn.textContent = audioPlayer.muted ? "🔇" : "🔊";
});

window.addEventListener("resize", () => {
  if (!resultSection.classList.contains("hidden")) {
    const dur = audioPlayer.duration || 0;
    drawWaveform(dur ? audioPlayer.currentTime / dur : 0);
  }
});

// ==========================================
// 9. PERSISTENT HISTORY VIA INDEXEDDB (+ FALLBACK)
// ==========================================
function openHistoryDB() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE, { keyPath: "id", autoIncrement: true });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveTakeToDB(entry) {
  try {
    const db = await openHistoryDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).add(entry);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    const all = await getAllTakesFromDB();
    if (all.length > MAX_HISTORY_TAKES) {
      const toDelete = all.slice(MAX_HISTORY_TAKES);
      const tx = db.transaction(IDB_STORE, "readwrite");
      const store = tx.objectStore(IDB_STORE);
      toDelete.forEach((item) => store.delete(item.id));
    }
    db.close();
  } catch {
    fallbackMemoryTakes.unshift({ ...entry, id: nextFallbackId++ });
    fallbackMemoryTakes = fallbackMemoryTakes.slice(0, MAX_HISTORY_TAKES);
  }
  await renderHistory();
}

async function getAllTakesFromDB() {
  try {
    const db = await openHistoryDB();
    const items = await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return items.sort((a, b) => b.createdAt - a.createdAt);
  } catch {
    return fallbackMemoryTakes;
  }
}

async function deleteTakeFromDB(id) {
  try {
    const db = await openHistoryDB();
    await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).delete(id);
      tx.oncomplete = resolve;
    });
    db.close();
  } catch {
    fallbackMemoryTakes = fallbackMemoryTakes.filter((item) => item.id !== id);
  }
  await renderHistory();
}

async function clearAllTakesFromDB() {
  try {
    const db = await openHistoryDB();
    await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).clear();
      tx.oncomplete = resolve;
    });
    db.close();
  } catch {
    fallbackMemoryTakes = [];
  }
  await renderHistory();
}

clearHistoryBtn.addEventListener("click", async () => {
  if (confirm(I18N[currentLang].msg.confirmClearHistory)) {
    await clearAllTakesFromDB();
  }
});

async function renderHistory() {
  const t = I18N[currentLang];
  const entries = await getAllTakesFromDB();
  historyBadge.textContent = String(entries.length);
  historyEmptyState.classList.toggle("hidden", entries.length > 0);
  clearHistoryBtn.classList.toggle("hidden", entries.length === 0);
  historyList.innerHTML = "";

  entries.forEach((entry) => {
    const card = document.createElement("div");
    card.className = "history-item";

    const meta = document.createElement("div");
    meta.className = "history-meta";
    const titleSpan = document.createElement("span");
    titleSpan.textContent = entry.label;
    const timeSpan = document.createElement("span");
    timeSpan.textContent = entry.time;
    meta.append(titleSpan, timeSpan);

    const preview = document.createElement("div");
    preview.className = "history-text";
    preview.textContent = entry.previewText.length > 130
      ? `${entry.previewText.slice(0, 130)}...`
      : entry.previewText;

    const actions = document.createElement("div");
    actions.className = "history-actions";

    const playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.className = "history-btn play";
    playBtn.textContent = t.historyPlay;
    playBtn.addEventListener("click", () => {
      loadIntoMasterPlayer(entry.blob, entry.filename, entry.label, true);
    });

    const restoreBtn = document.createElement("button");
    restoreBtn.type = "button";
    restoreBtn.className = "history-btn";
    restoreBtn.textContent = t.historyRestore;
    restoreBtn.addEventListener("click", () => {
      if (entry.mode === "dialogue" && Array.isArray(entry.turns)) {
        setMode("dialogue");
        speaker1Name.value = entry.s1Name || "Raka";
        speaker1Voice.value = entry.s1Voice || "Orus";
        speaker1Style.value = entry.s1Style || "";
        speaker2Name.value = entry.s2Name || "Sinta";
        speaker2Voice.value = entry.s2Voice || "Callirrhoe";
        speaker2Style.value = entry.s2Style || "";
        dialogueTurns = entry.turns.map((item, idx) => ({ ...item, id: nextTurnId + idx }));
        nextTurnId += entry.turns.length;
        renderDialogueTurns();
      } else {
        setMode("single");
        if (entry.voice) ensureVoiceInSelect(entry.voice);
        styleInput.value = entry.style || "";
        textInput.value = entry.rawText || entry.previewText;
        clearPresetActiveState();
      }
      updateScriptMetrics();
      stageTabs[0].click();
      showStatus("success", t.msg.restoredTake);
    });

    const dlLink = document.createElement("a");
    dlLink.className = "history-dl";
    dlLink.textContent = t.historyDl;
    dlLink.download = entry.filename;
    dlLink.href = "#";
    dlLink.addEventListener("click", (e) => {
      e.preventDefault();
      const tempUrl = URL.createObjectURL(entry.blob);
      const a = document.createElement("a");
      a.href = tempUrl;
      a.download = entry.filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(tempUrl), 5000);
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "history-btn";
    delBtn.textContent = "×";
    delBtn.title = "Delete take";
    delBtn.addEventListener("click", () => deleteTakeFromDB(entry.id));

    actions.append(playBtn, restoreBtn, dlLink, delBtn);
    card.append(meta, preview, actions);
    historyList.appendChild(card);
  });
}

// ==========================================
// 10. LANGUAGE SWITCHING (ID / EN)
// ==========================================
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

  populateAllVoiceSelects(isInitial);
  applyHeroCollapsed(localStorage.getItem(HERO_COLLAPSED_KEY) === "1");
  updateKeyUI(false);
  updateScriptMetrics();
  if (currentMode === "dialogue") renderDialogueTurns();
  renderHistory();
}

langBtns.forEach((btn) => btn.addEventListener("click", () => applyLanguage(btn.dataset.lang, false)));

// ==========================================
// 11. GENERATE VOICE (SINGLE & MULTI-SPEAKER)
// ==========================================
function showStatus(type, message) {
  statusBox.className = `status ${type}`;
  statusBox.textContent = message;
}

async function generateVoice() {
  const messages = I18N[currentLang].msg;
  const apiKey = (getStoredKey() || apiKeyInput.value).trim();
  const model = modelSelect.value;
  const langCode = langCodeSelect.value;
  const applyPolish = polishAudioCheck.checked;

  if (!apiKey) {
    apiDrawer.classList.remove("hidden");
    showStatus("error", messages.missingKey);
    return;
  }

  let payload;
  let historyMeta;

  if (currentMode === "single") {
    const voice = voiceSelect.value;
    const style = styleInput.value.trim();
    const text = textInput.value.trim();
    if (!text) {
      showStatus("error", messages.emptyText);
      return;
    }

    const part = { text };
    if (style) part.speechMetadata = { style };

    const speechConfig = {
      voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } }
    };
    if (langCode !== "auto") speechConfig.languageCode = langCode;

    payload = {
      contents: [{ role: "user", parts: [part] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig
      }
    };

    const shortStyle = style ? (style.length > 32 ? `${style.slice(0, 32)}...` : style) : "Normal";
    historyMeta = {
      mode: "single",
      voice,
      style,
      rawText: text,
      previewText: text,
      label: `🎙 ${voice} · ${shortStyle}`,
      filename: `andryaoe-tts-${voice.toLowerCase()}-${Date.now()}.wav`
    };
  } else {
    const s1Name = speaker1Name.value.trim() || "Raka";
    const s2Name = speaker2Name.value.trim() || "Sinta";
    const s1Voice = speaker1Voice.value;
    const s2Voice = speaker2Voice.value;
    const s1Style = speaker1Style.value.trim();
    const s2Style = speaker2Style.value.trim();

    if (s1Name.toLowerCase() === s2Name.toLowerCase()) {
      showStatus("error", messages.sameSpeakerNames);
      return;
    }

    const validTurns = dialogueTurns.filter((t) => t.text.trim());
    if (!validTurns.length) {
      showStatus("error", messages.emptyDialogue);
      return;
    }

    const parts = validTurns.map((turn) => {
      const isFirst = turn.speaker === 1;
      const speaker = isFirst ? s1Name : s2Name;
      const baseStyle = isFirst ? s1Style : s2Style;
      const combinedStyle = [baseStyle, turn.style.trim()].filter(Boolean).join(", ");
      const partObj = {
        text: turn.text.trim(),
        speechMetadata: { speaker }
      };
      if (combinedStyle) partObj.speechMetadata.style = combinedStyle;
      return partObj;
    });

    const speechConfig = {
      multiSpeakerVoiceConfig: {
        speakerVoiceConfigs: [
          { speaker: s1Name, voiceConfig: { prebuiltVoiceConfig: { voiceName: s1Voice } } },
          { speaker: s2Name, voiceConfig: { prebuiltVoiceConfig: { voiceName: s2Voice } } }
        ]
      }
    };
    if (langCode !== "auto") speechConfig.languageCode = langCode;

    payload = {
      contents: [{ role: "user", parts }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig
      }
    };

    const transcript = validTurns
      .map((t) => `${t.speaker === 1 ? s1Name : s2Name}: ${t.text.trim()}`)
      .join(" / ");

    historyMeta = {
      mode: "dialogue",
      s1Name, s1Voice, s1Style,
      s2Name, s2Voice, s2Style,
      turns: validTurns,
      previewText: transcript,
      label: `👥 ${s1Name} (${s1Voice}) & ${s2Name} (${s2Voice})`,
      filename: `andryaoe-dialogue-${Date.now()}.wav`
    };
  }

  if (previewAudioObj) {
    previewAudioObj.pause();
    previewAudioObj = null;
  }

  generateBtn.disabled = true;
  brandVisualizer.classList.add("is-generating");
  showStatus("loading", currentMode === "dialogue" ? messages.loadingDialogue : messages.loading);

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

    const blob = buildAudioBlob(audioPart.inlineData.data, audioPart.inlineData.mimeType, applyPolish);
    await loadIntoMasterPlayer(blob, historyMeta.filename, historyMeta.label, true);

    await saveTakeToDB({
      ...historyMeta,
      blob,
      createdAt: Date.now(),
      time: new Date().toLocaleTimeString(currentLang === "en" ? "en-US" : "id-ID", {
        hour: "2-digit",
        minute: "2-digit"
      })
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

// Init
applyLanguage(currentLang, true);
renderCustomPresets();
updateKeyUI(true);