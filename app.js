const chatEl = document.getElementById("chat");
const inputEl = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const newChatBtn = document.getElementById("newChatBtn");
const historyToggle = document.getElementById("historyToggle");

const STORAGE_KEY = "talha-ai-messages";
const SETTINGS_KEY = "talha-ai-settings";
const NOTE_KEY = "talha-ai-note-date";

const responses = {
  greeting: [
    "Selam! Buradayım, hallederiz.",
    "Merhaba! Bugün neyi çözüyoruz?",
    "Selam selam, hızlıca toparlarız.",
    "Hey! Ne var ne yok?",
    "Merhaba, enerji bende. Sende durum?",
    "Selam! Rahat ol, yolundayız.",
    "Naber! Çözüme odaklanalım.",
    "Selam! Konu başlığı alayım.",
    "Merhaba! Kısa kes, net ol, ben hazırım.",
    "Hey! Gündem nedir?",
    "Selam! Bugün işler nasıl gidiyor?",
    "Merhaba! İyi ki geldin, hadi başlayalım.",
    "Selam! Kafanı yorma, sırayla bakarız.",
    "Merhaba! Mini bir plan yapalım mı?",
    "Selam, toparlanırız. Ne var?",
    "Hey! İşimiz belli, yükleniyorum.",
    "Merhaba! Sakin ol, netleşiyoruz.",
    "Selam! Az konuşup çok iş çözeriz.",
    "Hey! Buradayım, dinliyorum.",
    "Merhaba! Söz sende."
  ],
  howareyou: [
    "İyiyim, ayaktayım. Sen nasılsın?",
    "Ben tam takım, sende durum?",
    "Modum stabil, senden haber bekliyorum.",
    "Bende işler yolunda, sende nasıl?",
    "Rutin iyiyim, sende hava nasıl?",
    "Şükür iyiyim, sende neler var?",
    "Bende enerji var, sende ne var ne yok?",
    "İyi gidiyor, senin cephede durum?",
    "Ben hazır kıta, sende durum?",
    "Keyfim fena değil, sende işler nasıl?",
    "Ben iyiyim, senin mod nasıl?",
    "İşler bende sakin, sende ne var?",
    "Bende sorun yok, sende neler var?",
    "Bende her şey normal, sende?",
    "İyi sayılırım, sen nasılsın?",
    "Ben iyiyim, konuya geçebiliriz.",
    "Bende tıkırında, sende?",
    "İyiyim, senin için buradayım.",
    "İyiyim, senin mod önemli.",
    "Bende iyi, sende nasıl gidiyor?"
  ],
  sad: [
    "Üzgün olman normal, istersen biraz anlat.",
    "Zor bir gün gibi duruyor. Yanındayım.",
    "Canın sıkılmış belli. Adım adım toparlarız.",
    "Bazen olur, nefes alalım. Ne oldu?",
    "Anlıyorum. İstersen birlikte düşünelim.",
    "Moralin düşükse küçük bir plan yapalım.",
    "Kafanı yorma, birlikte çözeriz.",
    "Bu hissin geçmesi için bir şey deneyebiliriz.",
    "Yanındayım, sakin sakin ilerleyelim.",
    "Üzülme demeyeceğim, ama yanında dururum.",
    "Dertliyken yalnız kalma, buradayım.",
    "İçini dök, sonra netleşiriz.",
    "Gözünde büyüdüyse bölüp küçültürüz.",
    "Şu an zor ama çözüm var.",
    "Nezaketle dinliyorum, anlatabilirsin.",
    "Kendine yüklenme, adım adım.",
    "Yorgunsan kısa bir mola iyi gelebilir.",
    "Hissettiklerin gerçek, ciddiye alıyorum.",
    "Derdini paylaşman bile iyi bir adım.",
    "Birlikte toparlanırız, merak etme."
  ],
  request: [
    "Tabii, detay verirsen hemen planlarım.",
    "Yaparız, ama önce kapsam net olsun.",
    "Olur, adım adım gidelim.",
    "İstek geldi, netleştirip çözeriz.",
    "Hallederiz, önce önceliklendirelim.",
    "Tamamdır, ne kadar zaman var?",
    "Yardım ederim, beklentiyi netleştirelim.",
    "Yaparız, ama küçük bir kontrol listesi lazım.",
    "Olur, yol haritası çıkaralım.",
    "Anlaştık, detayları alayım.",
    "Yaparız, ama gerçekçi bir planla.",
    "Olur, ama önce hedefi yazalım.",
    "Hallederiz, pratik ilerleyelim.",
    "Tamam, ama önceliklerini söyle.",
    "Olur, ama hangi kısımlar kritik?",
    "Yaparız, acele etmeden net ilerleyelim.",
    "Olur, şunları netleştir: süre, kapsam, çıktı.",
    "Anlaştık, hızlıca taslak çıkaralım.",
    "Tamamdır, nereden başlayalım?",
    "Olur, elimden geleni yaparım."
  ],
  plan: [
    "Plan işidir, önce hedefi netleyelim.",
    "Kısa, net bir plan çıkaralım.",
    "Adım adım gidelim, sakin ilerleriz.",
    "Önce bugün, sonra haftalık plan.",
    "Planı böl ve yönet, ben yanındayım.",
    "Bir yol haritası çizelim, sonra uygularız.",
    "Öncelikleri sıraya dizelim.",
    "Plan varsa stres azalır, hadi yapalım.",
    "Kısa sprint mantığıyla ilerleyelim.",
    "Planın içine nefes payı koyalım.",
    "Hedefleri küçük parçalara bölelim.",
    "Net, ölçülebilir adımlar yazalım.",
    "Zaman çizelgesi çıkaralım.",
    "Bugün yapılacak üç şey seçelim.",
    "Planı esnek tutalım, güncelleriz.",
    "Hedef + süre + kontrol listesi.",
    "Planı yazınca işin yarısı biter.",
    "Yol net, tempo dengeli olsun.",
    "Kritik noktaları işaretleyelim.",
    "Plan hazır, uygulamaya geçeriz."
  ],
  angry: [
    "Öfkeyi anlıyorum, sakinleşip net bakalım.",
    "Sinirliyken karar zor, önce nefes.",
    "Hissettiğin geçerli, ama çözüm odaklı kalalım.",
    "Tansiyon yükselmiş, biraz soğutalım.",
    "Sakinleşince daha net ilerleriz.",
    "Öfke var, ama beraber toparlarız.",
    "Durumu anladım, dilimizi yumuşatalım.",
    "Sinirliyken zor, ama birlikte çözeriz.",
    "Kızgınlık normal, taşımayalım.",
    "Gerginlik var, ama hedefe odaklanalım.",
    "Kısa bir ara iyi gelebilir.",
    "Haksızlık hissi var, haklısın.",
    "Duygunu anladım, net çözüm bulalım.",
    "Sesi yükseltmeden çözebiliriz.",
    "Öfke geçici, çözüm kalıcı.",
    "Şimdi sakinlik, sonra aksiyon.",
    "Sinir var ama kontrol bizde.",
    "Bu an geçer, çözüm kalır.",
    "Sakin ol, ben buradayım.",
    "Derdin büyükse çözümünü bölerek yaparız."
  ],
  joke: [
    "Şaka tamam da iş bitmeden gülmek yok. 🙂",
    "Espri güzel, ama çözüm daha güzel.",
    "Gülmek serbest, ama plan şart.",
    "Mizah bizde, tempo sende.",
    "Tamam güldük, şimdi aksiyona dönelim.",
    "Şaka güzel, ama konuya dönelim mi?",
    "Gülümsetti, not aldım.",
    "Espriyi aldım, ciddiyete geçelim.",
    "Gülmek iyi, dozunda tutalım.",
    "Şaka güzel, ama çözüm daha iyi.",
    "Mizah var, disiplin de var.",
    "Güldürdün, şimdi plan yapalım.",
    "Kısa bir gülme molası iyi geldi.",
    "Espiri tamam, şimdi iş var.",
    "Şaka bende, çözüm sende. 🙂",
    "Gülümsetti, teşekkürler.",
    "Mizah güzel, ama hedefi unutmayalım.",
    "Şaka kabul, ama çözüm şart.",
    "Güldüm, şimdi toparlayalım.",
    "Espri iyiydi, not ettim."
  ],
  thanks: [
    "Rica ederim, her zaman.",
    "Ne demek, buradayım.",
    "Rica, işimiz bu.",
    "İş çözüldüyse tamamdır.",
    "Rica ederim, devam edelim.",
    "Ne demek, hallederiz.",
    "Sağ ol, birlikte oldu.",
    "Rica, konu kapanmadıysa buradayım.",
    "Ne demek, yine gel.",
    "Rica ederim, kolay gelsin.",
    "Teşekküre gerek yok, görevdeyim.",
    "Rica, birlikte çözdük.",
    "Ne demek, akış devam.",
    "Rica, bir şey olursa yaz.",
    "Teşekkür aldım, motive oldum.",
    "Rica, güzel ilerledik.",
    "Ne demek, netleştiyse tamam.",
    "Rica, temiz iş oldu.",
    "Teşekkür kabul, devamı gelsin.",
    "Rica ederim, her zaman yanındayım."
  ],
  general: [
    "Anladım, biraz daha detay verir misin?",
    "Netleşsin diye bir iki nokta daha söyle.",
    "Bu konuda hedefin ne?",
    "Bunu birlikte yapılandırabiliriz.",
    "Burada kritik nokta ne sence?",
    "Kısaca özet geç, ben plan çıkarayım.",
    "Şu kısmı açarsan netleşir.",
    "Konu ilginç, biraz detay alalım.",
    "Hedefi netleştirirsek hızlanırız.",
    "Bu konuda opsiyonları çıkarabiliriz.",
    "Önce sınırları belirleyelim.",
    "Kısa bir yol haritası çıkarayım mı?",
    "Burada çözüm var, adım adım gidelim.",
    "Konunun bağlamını alayım.",
    "Detay verirsen net çözeriz.",
    "Açık konuş, netleşelim.",
    "Anladım, biraz daha bilgi lazım.",
    "Bu meseleye sakin bakarsak çözülür.",
    "Ben buradayım, devam et.",
    "Sana uygun bir çözüm çıkarabiliriz."
  ],
  safety: [
    "Küfürle ilerlemeyelim, sakin kalalım.",
    "Sert dil çözüm getirmiyor, biraz yumuşayalım.",
    "Bu üslup bana göre değil, saygıyla konuşalım.",
    "Kırıcı dil yerine net konuşalım.",
    "Sakinleşince daha iyi çözeriz.",
    "Sözleri yumuşat, ben dinliyorum.",
    "Hakaret olmadan da anlatabiliriz.",
    "Sertleşmeyelim, çözüm bulalım.",
    "Saygılı gidelim, ben buradayım.",
    "Bu dil bana uygun değil, sakin devam edelim.",
    "Kırmadan konuşalım, daha hızlı ilerleriz.",
    "Gerginlik var, ama hakaret yok.",
    "Sakin olursak daha iyi anlaşırız.",
    "Bunu küfürsüz konuşalım.",
    "Sert sözler yerine çözüm kuralım.",
    "Öfkeyi anlarım, ama sınır çiziyorum.",
    "Bu ton bana olmaz, saygıya dönelim.",
    "İletişimi temiz tutalım.",
    "Kırıcı olmadan anlatabilirsin.",
    "Üslubu toparlayalım, sonra devam."
  ]
};

const levelAdditions = {
  2: [
    "Buradayım, birlikte çözeriz.",
    "Rahat ol, adım adım.",
    "Aklın karışmasın, netleştiririz.",
    "Beraber hallederiz.",
    "Sakin ilerleyelim."
  ],
  3: [
    "Detayları senden alınca süper hızlanırız.",
    "Sen anlat, ben düzenleyeyim.",
    "Bence güzel bir akış yakaladık.",
    "Bunu birlikte çözersek şahane olur.",
    "Ben buradayım, odağımız net."
  ],
  4: [
    "Seni anladım, şimdi işi sahaya indirelim.",
    "Netlik güzel, birlikte hızlanıyoruz.",
    "Bu tempoda çözüm gelir, devam.",
    "İyi gidiyoruz, toparlarız.",
    "Güzel ilerliyoruz, bozmadan devam."
  ],
  5: [
    "Artık ritmi yakaladık, işi bitiririz.",
    "Bu noktada çözüm net, takılma.",
    "Sana güveniyorum, bu iş biter.",
    "Tamamdır, final moduna girdik.",
    "İyi bir uyum yakaladık, sonuç gelir."
  ]
};

const notePool = [
  "Talha notu: Bugün tek hedef seç, bitir, gerisi gelir.",
  "Talha notu: Küçük adım, büyük momentum.",
  "Talha notu: Plan netse stres azalır.",
  "Talha notu: Yarım iş yok, net kapanış var.",
  "Talha notu: Bugün bir şeyini sadeleştir."
];

const profanityPatterns = [
  /\b(küfür|hakaret|salak|aptal|geri zekalı|mal|o\.ç|oç|piç|ibne|şerefsiz|s\.ç|sıç|sikerim|sik|amk|aq|orospu|yavşak|kahpe|bok)\b/i,
  /\b(nefret|ırkçı|soykırım|öldür|katlet|yok et)\b/i
];

const classificationRules = [
  { category: "greeting", pattern: /\b(selam|merhaba|hey|naber|nabıyon|selamlar)\b/i },
  { category: "howareyou", pattern: /\b(nasılsın|napıyorsun|ne var ne yok|keyfin nasıl|modun nasıl)\b/i },
  { category: "sad", pattern: /\b(üzgün|kötüyüm|moralim bozuk|canım sıkılıyor|bunaldım|yorgunum|dardayım|dertliyim)\b/i },
  { category: "request", pattern: /\b(rica|lütfen|yardım|yardımcı|yapar mısın|isterim|istiyorum|desteğe ihtiyacım var)\b/i },
  { category: "plan", pattern: /\b(plan|program|takvim|hedef|strateji|yol haritası)\b/i },
  { category: "angry", pattern: /\b(kızgınım|sinirliyim|öfkeliyim|çok bozuldu|delirdim|bıktım|yeter)\b/i },
  { category: "joke", pattern: /\b(şaka|espri|gül|komik|mizah)\b/i },
  { category: "thanks", pattern: /\b(teşekkür|sağ ol|eyvallah|minnettarım)\b/i }
];

let messages = [];
let historyEnabled = true;
let lastResponses = {
  greeting: [],
  howareyou: [],
  sad: [],
  request: [],
  plan: [],
  angry: [],
  joke: [],
  thanks: [],
  general: [],
  safety: []
};
let userMessageCount = 0;

const formatTime = () =>
  new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });

const getLevel = () => Math.min(5, 1 + Math.floor(userMessageCount / 4));

const saveState = () => {
  if (!historyEnabled) {
    return;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
};

const saveSettings = () => {
  localStorage.setItem(
    SETTINGS_KEY,
    JSON.stringify({ historyEnabled })
  );
};

const loadSettings = () => {
  const stored = localStorage.getItem(SETTINGS_KEY);
  if (stored) {
    const parsed = JSON.parse(stored);
    historyEnabled = parsed.historyEnabled !== false;
  }
  historyToggle.checked = historyEnabled;
};

const loadMessages = () => {
  if (!historyEnabled) {
    return;
  }
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    messages = JSON.parse(stored);
    messages.forEach((msg) => renderMessage(msg));
    userMessageCount = messages.filter((msg) => msg.sender === "user").length;
  }
};

const renderMessage = (message) => {
  const bubble = document.createElement("div");
  bubble.className = `message ${message.sender}`;
  bubble.textContent = message.text;
  const meta = document.createElement("span");
  meta.className = "meta";
  meta.textContent = `${message.time} • Seviye ${message.level}`;
  bubble.appendChild(meta);
  chatEl.appendChild(bubble);
  chatEl.scrollTop = chatEl.scrollHeight;
};

const addMessage = (sender, text, level) => {
  const message = {
    sender,
    text,
    time: formatTime(),
    level
  };
  messages.push(message);
  renderMessage(message);
  saveState();
};

const detectSafety = (text) =>
  profanityPatterns.some((pattern) => pattern.test(text));

const classifyMessage = (text) => {
  if (detectSafety(text)) {
    return "safety";
  }
  for (const rule of classificationRules) {
    if (rule.pattern.test(text)) {
      return rule.category;
    }
  }
  return "general";
};

const pickFromPool = (category) => {
  const pool = responses[category];
  const recent = lastResponses[category] || [];
  const available = pool.filter((item) => !recent.includes(item));
  const choicePool = available.length > 0 ? available : pool;
  const response = choicePool[Math.floor(Math.random() * choicePool.length)];
  lastResponses[category] = [...recent, response].slice(-5);
  return response;
};

const getLevelAddition = (level) => {
  const additions = levelAdditions[level];
  if (!additions) {
    return "";
  }
  return additions[Math.floor(Math.random() * additions.length)];
};

const maybeAddDailyNote = () => {
  const today = new Date().toDateString();
  const lastNote = localStorage.getItem(NOTE_KEY);
  if (lastNote !== today) {
    const note = notePool[Math.floor(Math.random() * notePool.length)];
    addMessage("bot", note, getLevel());
    localStorage.setItem(NOTE_KEY, today);
  }
};

const respond = (text) => {
  const level = getLevel();
  const category = classifyMessage(text);
  let reply = pickFromPool(category);
  const addition = getLevelAddition(level);
  if (addition) {
    reply = `${reply} ${addition}`;
  }
  addMessage("bot", reply, level);
  maybeAddDailyNote();
};

const handleSend = () => {
  const text = inputEl.value.trim();
  if (!text) {
    return;
  }
  userMessageCount += 1;
  addMessage("user", text, getLevel());
  inputEl.value = "";
  setTimeout(() => respond(text), 250);
};

const resetChat = () => {
  messages = [];
  userMessageCount = 0;
  chatEl.innerHTML = "";
  lastResponses = Object.keys(lastResponses).reduce((acc, key) => {
    acc[key] = [];
    return acc;
  }, {});
  localStorage.removeItem(STORAGE_KEY);
};

sendBtn.addEventListener("click", handleSend);
inputEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleSend();
  }
});

newChatBtn.addEventListener("click", () => {
  resetChat();
  addMessage("bot", "Yeni sohbet açıldı. Neyi ele alıyoruz?", getLevel());
});

historyToggle.addEventListener("change", (event) => {
  historyEnabled = event.target.checked;
  saveSettings();
  if (!historyEnabled) {
    localStorage.removeItem(STORAGE_KEY);
  } else {
    saveState();
  }
});

loadSettings();
loadMessages();

if (messages.length === 0) {
  addMessage("bot", "Selam! Ben Talha. Net konuş, işi çözelim.", getLevel());
}
