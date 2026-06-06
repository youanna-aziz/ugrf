// ======= الموديلات =======
const MODELS = {
  pepper: {
    url: "https://teachablemachine.withgoogle.com/models/GWQH2yEH4/",
    label: "🌶 فلفل رومي"
  },
  potato: {
    url: "https://teachablemachine.withgoogle.com/models/_yrNwdS8O/",
    label: "🥔 بطاطس"
  },
  tomato: {
    url: "https://teachablemachine.withgoogle.com/models/_DV7jk5CX/",
    label: "🍅 طماطم"
  }
};

let selectedModelKey = null;

// ======= قاعدة بيانات الأمراض =======
const diseaseInfo = {

  // ---- طماطم (أساسي) ----
  "Healthy_tomato": {
    title: "النبتة سليمة ✅",
    iconClass: "icon-healthy", icon: "✅",
    desc: "النبتة بتاعتك في حالة صحية ممتازة. استمر في الري والتسميد المنتظم وراقب النبتة أسبوعياً.",
    treatments: ["استمر في الري المنتظم", "سماد متوازن كل شهر", "مراقبة أسبوعية"],
    products: "مش محتاج مبيدات دلوقتي",
    price: null,
    safety: { text: "المحصول آمن تماماً ✅", cls: "safe" }
  },
  "Early_blight_tomato": {
    title: "لفحة مبكرة (Early Blight) ⚠️",
    iconClass: "icon-disease", icon: "⚠️",
    desc: "مرض فطري شائع بيسبب بقع بنية على الأوراق. بيتفاقم بالرطوبة العالية. لو اتعالج بدري المحصول بيتعافى.",
    treatments: ["شيل الأوراق المريضة فوراً", "رش مبيد فطري كل 7 أيام", "قلل الري فوق الأوراق"],
    products: "ماكوزيب / مانكوزيب — متاح في كل محلات الزراعة",
    price: "السعر التقريبي: ٥٠–٨٠ جنيه للكيلو",
    safety: { text: "المحصول ينفع بعد العلاج — استنى ١٤ يوم قبل الحصاد ⚠️", cls: "warning" }
  },
  "Late_blight_tomato": {
    title: "لفحة متأخرة (Late Blight) 🔴",
    iconClass: "icon-severe", icon: "🔴",
    desc: "مرض خطير جداً بيتسبب في خسارة المحصول كله لو ماتعالجش بسرعة. بينتشر بسرعة في الجو البارد والرطب.",
    treatments: ["ابدأ العلاج فوراً", "رش Metalaxyl + Mancozeb", "عزل النباتات المريضة", "راجع خبير زراعي"],
    products: "ريدوميل جولد (Ridomil Gold) — أقوى علاج متاح",
    price: "السعر التقريبي: ١٥٠–٢٠٠ جنيه للعلبة",
    safety: { text: "خطر — لا تاكل من المحصول ده دلوقتي 🚫", cls: "danger" }
  },

  // ---- فلفل رومي ----
  "Pepper_bell_healthy": {
    title: "النبتة سليمة ✅",
    iconClass: "icon-healthy", icon: "✅",
    desc: "نبتة الفلفل الرومي بتاعتك في حالة ممتازة. استمر في العناية والمراقبة المنتظمة.",
    treatments: ["استمر في الري المنتظم", "سماد متوازن كل شهر", "مراقبة أسبوعية"],
    products: "مش محتاج مبيدات دلوقتي",
    price: null,
    safety: { text: "المحصول آمن تماماً ✅", cls: "safe" }
  },
  "Pepper_bell_Bacterial_spot": {
    title: "تبقع بكتيري (Bacterial Spot) ⚠️",
    iconClass: "icon-disease", icon: "⚠️",
    desc: "مرض بكتيري بيعمل بقع بنية داكنة ومبللة على الأوراق والثمار. بيتفاقم في الجو الحار الرطب. العلاج المبكر بيمنع الخسارة الكبيرة.",
    treatments: ["شيل وتلف الأجزاء المريضة فوراً", "رش مبيد نحاسي مضاد للبكتيريا", "تجنب الري الرأسي فوق الأوراق", "تحسين التهوية بين النباتات"],
    products: "هيدروكسيد النحاس (Kocide) — متاح في محلات الزراعة",
    price: "السعر التقريبي: ٨٠–١٢٠ جنيه للكيلو",
    safety: { text: "استنى ٧–١٠ أيام بعد آخر رشة قبل الحصاد ⚠️", cls: "warning" }
  },

  // ---- بطاطس ----
  "Potato_healthy": {
    title: "النبتة سليمة ✅",
    iconClass: "icon-healthy", icon: "✅",
    desc: "نبتة البطاطس بتاعتك في حالة صحية ممتازة. استمر في العناية والمراقبة المنتظمة.",
    treatments: ["استمر في الري المنتظم", "سماد متوازن كل شهر", "مراقبة أسبوعية"],
    products: "مش محتاج مبيدات دلوقتي",
    price: null,
    safety: { text: "المحصول آمن تماماً ✅", cls: "safe" }
  },
  "Potato_early_blight": {
    title: "لفحة مبكرة للبطاطس ⚠️",
    iconClass: "icon-disease", icon: "⚠️",
    desc: "مرض فطري بيعمل بقع بنية داكنة بحلقات متداخلة على الأوراق القديمة. شائع في الجو الدافي. بيتعالج لو اتكشف بدري.",
    treatments: ["شيل الأوراق السفلية المريضة", "رش مبيد فطري كل ٧–١٠ أيام", "تجنب تبليل الأوراق", "اضمن مسافة كافية بين النباتات"],
    products: "ماكوزيب / كلوروثالونيل — متاح في محلات الزراعة",
    price: "السعر التقريبي: ٥٠–٨٠ جنيه للكيلو",
    safety: { text: "استنى ١٤ يوم بعد آخر رشة قبل الحصاد ⚠️", cls: "warning" }
  },
  "Potato_late_blight": {
    title: "لفحة متأخرة للبطاطس 🔴",
    iconClass: "icon-severe", icon: "🔴",
    desc: "مرض مدمر ممكن يخسّر المحصول كله في أيام. بيعمل بقع مبللة داكنة على الأوراق والدرنات. محتاج تصرف فوري.",
    treatments: ["ابدأ العلاج فوراً بدون تأخير", "رش Metalaxyl + Mancozeb", "شيل وتلف النباتات الكتير مريضة", "راجع خبير زراعي على طول"],
    products: "ريدوميل جولد (Metalaxyl + Mancozeb) — أفضل علاج متاح",
    price: "السعر التقريبي: ١٥٠–٢٠٠ جنيه للعلبة",
    safety: { text: "خطر — لا تخزن ولا تاكل من الدرنات المصابة 🚫", cls: "danger" }
  },

  // ---- طماطم (متقدم) ----
  "Tomato_Early_blight": {
    title: "لفحة مبكرة (Early Blight) ⚠️",
    iconClass: "icon-disease", icon: "⚠️",
    desc: "مرض فطري شائع بيسبب بقع بنية على الأوراق. بيتفاقم بالرطوبة العالية. لو اتعالج بدري المحصول بيتعافى.",
    treatments: ["شيل الأوراق المريضة فوراً", "رش مبيد فطري كل 7 أيام", "قلل الري فوق الأوراق"],
    products: "ماكوزيب / مانكوزيب — متاح في كل محلات الزراعة",
    price: "السعر التقريبي: ٥٠–٨٠ جنيه للكيلو",
    safety: { text: "المحصول ينفع بعد العلاج — استنى ١٤ يوم قبل الحصاد ⚠️", cls: "warning" }
  },
  "Tomato_Late_blight": {
    title: "لفحة متأخرة (Late Blight) 🔴",
    iconClass: "icon-severe", icon: "🔴",
    desc: "مرض خطير جداً بيتسبب في خسارة المحصول كله لو ماتعالجش بسرعة. بينتشر بسرعة في الجو البارد والرطب.",
    treatments: ["ابدأ العلاج فوراً", "رش Metalaxyl + Mancozeb", "عزل النباتات المريضة", "راجع خبير زراعي"],
    products: "ريدوميل جولد (Ridomil Gold) — أقوى علاج متاح",
    price: "السعر التقريبي: ١٥٠–٢٠٠ جنيه للعلبة",
    safety: { text: "خطر — لا تاكل من المحصول ده دلوقتي 🚫", cls: "danger" }
  },
  "Tomato_Target_Spot": {
    title: "تبقع هدفي للطماطم ⚠️",
    iconClass: "icon-disease", icon: "⚠️",
    desc: "مرض فطري بيعمل بقع بنية دائرية بحلقات متداخلة على الأوراق والسيقان والثمار. بينتشر بسرعة في الجو الرطب.",
    treatments: ["شيل الأوراق المريضة فوراً", "رش مبيد فطري (كلوروثالونيل أو ماكوزيب)", "تحسين التهوية", "تجنب الري الرأسي"],
    products: "كلوروثالونيل / ماكوزيب — متاح في محلات الزراعة",
    price: "السعر التقريبي: ٦٠–٩٠ جنيه للكيلو",
    safety: { text: "استنى ١٤ يوم بعد آخر رشة قبل الحصاد ⚠️", cls: "warning" }
  },
  "Tomato_mosaic_virus": {
    title: "فيروس موزاييك الطماطم 🔴",
    iconClass: "icon-severe", icon: "🔴",
    desc: "مرض فيروسي بيعمل نقوش موزاييك وتشوه الأوراق وضعف النمو. بينتشر باللمس والأدوات الملوثة. مفيش علاج — الوقاية هي الحل.",
    treatments: ["شيل وتلف النباتات المصابة فوراً", "عقّم كل الأدوات بمحلول كلور", "اقضي على حشرة المن (الناقلة للفيروس)", "استخدم أصناف مقاومة للفيروس الموسم الجاي"],
    products: "مبيد حشري للمن: إيميداكلوبريد — متاح في المحلات",
    price: "السعر التقريبي: ٧٠–١٠٠ جنيه للعلبة",
    safety: { text: "شيل النباتات المصابة — الفيروس ممكن ينتشر للمحصول كله 🚫", cls: "danger" }
  },
  "Tomato_YellowLeaf_Curl_Virus": {
    title: "فيروس تجعد وإصفرار أوراق الطماطم 🔴",
    iconClass: "icon-severe", icon: "🔴",
    desc: "مرض فيروسي خطير بينتشر بحشرة الذبابة البيضاء، بيسبب إصفرار وتجعد الأوراق لفوق، وضعف النمو، وسقوط الأزهار. مفيش علاج مباشر.",
    treatments: ["شيل وتلف النباتات المصابة", "اقضي على الذبابة البيضاء فوراً", "استخدم نشارة عاكسة للضوء لطرد الذبابة", "استخدم أصناف طماطم مقاومة للفيروس"],
    products: "مبيد للذبابة البيضاء: إيميداكلوبريد أو سبيروتيترامات",
    price: "السعر التقريبي: ٨٠–١٣٠ جنيه للعلبة",
    safety: { text: "شيل النباتات المصابة لحماية باقي المحصول 🚫", cls: "danger" }
  },
  "Tomato_Bacterial_spot": {
    title: "تبقع بكتيري للطماطم ⚠️",
    iconClass: "icon-disease", icon: "⚠️",
    desc: "مرض بكتيري بيعمل بقع صغيرة مبللة داكنة على الأوراق والسيقان والثمار. بيتفاقم في الجو الحار الرطب.",
    treatments: ["شيل المواد النباتية المصابة", "رش مبيد نحاسي مضاد للبكتيريا", "تجنب الري الرأسي", "دوّر المحاصيل الموسم الجاي"],
    products: "هيدروكسيد النحاس (Kocide) — متاح في محلات الزراعة",
    price: "السعر التقريبي: ٨٠–١٢٠ جنيه للكيلو",
    safety: { text: "استنى ٧–١٠ أيام بعد آخر رشة قبل الحصاد ⚠️", cls: "warning" }
  },
  "Tomato_Leaf_Mold": {
    title: "عفن أوراق الطماطم ⚠️",
    iconClass: "icon-disease", icon: "⚠️",
    desc: "مرض فطري بيعمل بقع صفرا على وجه الورقة وعفن زيتوني على الظهر. شائع في البيوت المحمية برطوبة عالية.",
    treatments: ["زوّد التهوية في البيت المحمي", "قلل نسبة الرطوبة", "رش مبيد فطري (كلوروثالونيل)", "شيل الأوراق الكتير مريضة"],
    products: "كلوروثالونيل / ماكوزيب — متاح في محلات الزراعة",
    price: "السعر التقريبي: ٦٠–٩٠ جنيه للكيلو",
    safety: { text: "استنى ١٤ يوم بعد آخر رشة قبل الحصاد ⚠️", cls: "warning" }
  },
  "Tomato_Septoria_leaf_spot": {
    title: "تبقع سبتوريا أوراق الطماطم ⚠️",
    iconClass: "icon-disease", icon: "⚠️",
    desc: "مرض فطري بيعمل بقع دائرية صغيرة بحواف داكنة ومراكز فاتحة على الأوراق السفلية. ممكن يعري النبتة من أوراقها لو ماتعالجش.",
    treatments: ["شيل الأوراق السفلية المصابة", "رش مبيد فطري كل ٧–١٠ أيام", "تجنب تبليل الأوراق", "ضع طبقة من الأرض حول النبتة"],
    products: "ماكوزيب / مبيد نحاسي — متاح في محلات الزراعة",
    price: "السعر التقريبي: ٥٠–٨٠ جنيه للكيلو",
    safety: { text: "استنى ١٤ يوم بعد آخر رشة قبل الحصاد ⚠️", cls: "warning" }
  },
  "Tomato_Spider_mites_Two_spotted_spider_mite": {
    title: "عنكبوت أحمر (حلم ثنائي النقطة) 🔴",
    iconClass: "icon-severe", icon: "🔴",
    desc: "حشرات صغيرة جداً بتسبب اصفرار ونقط وتبرونز الأوراق. في الإصابة الشديدة بتغطي النبتة بخيوط زي العنكبوت. الجو الحار الجاف بيسرّع انتشارها.",
    treatments: ["رش مبيد حلم (أباميكتين أو سبيروميسيفين)", "زوّد الرطوبة حوالين النباتات", "شيل الأوراق الكتير مصابة", "استخدم حشرات مفترسة نافعة لو متاحة"],
    products: "أباميكتين (فيرتيميك) / سبيروميسيفين (أوبيرون)",
    price: "السعر التقريبي: ١٠٠–١٨٠ جنيه للعلبة",
    safety: { text: "استنى ٧ أيام بعد آخر رشة قبل الحصاد ⚠️", cls: "warning" }
  }
};

// ======= فولباك للكلاسات مش موجودة =======
function getInfo(className) {
  if (diseaseInfo[className]) return diseaseInfo[className];
  for (let key of Object.keys(diseaseInfo)) {
    if (className.toLowerCase().includes(key.toLowerCase()) || key.toLowerCase().includes(className.toLowerCase())) {
      return diseaseInfo[key];
    }
  }
  return {
    title: className,
    iconClass: "icon-disease", icon: "🔬",
    desc: "تم اكتشاف حالة غير عادية. يُنصح بمراجعة خبير زراعي للتأكد.",
    treatments: ["راجع خبير زراعي", "خد عينة من النبتة للفحص"],
    products: "حسب تشخيص الخبير",
    price: null,
    safety: { text: "راجع خبير قبل الحصاد ⚠️", cls: "warning" }
  };
}

// ======= الحالة =======
let model, webcam, imageForAnalysis = null;
let modelReady = false;

// ======= اختيار النبات =======
function selectPlant(key) {
  selectedModelKey = key;
  document.querySelectorAll('.plant-btn').forEach(btn => btn.classList.remove('selected'));
  document.querySelector(`[data-key="${key}"]`).classList.add('selected');
  document.getElementById('uploadSection').style.display = 'block';
  loadModel(MODELS[key].url);
}

// ======= تحميل الموديل =======
async function loadModel(url) {
  modelReady = false;
  model = null;
  try {
    const modelURL = url + "model.json";
    const metadataURL = url + "metadata.json";
    model = await tmImage.load(modelURL, metadataURL);
    modelReady = true;
    console.log("الموديل اتحمل! الكلاسات:", model.getClassLabels());
  } catch(err) {
    console.error("خطأ في تحميل الموديل:", err);
    alert("فيه مشكلة في تحميل الموديل. تأكد إن النت شغال وحدّث الصفحة.");
  }
}

// ======= رفع صورة =======
function handleFile(event) {
  const file = event.target.files[0];
  if (!file) return;
  stopWebcam();
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = document.getElementById('previewImg');
    img.src = e.target.result;
    img.onload = () => { imageForAnalysis = img; };
    document.getElementById('previewArea').style.display = 'block';
    document.getElementById('analyzeBtn').style.display = 'flex';
  };
  reader.readAsDataURL(file);
}

// ======= الكاميرا =======
async function startWebcam() {
  stopWebcam();
  document.getElementById('previewArea').style.display = 'none';
  imageForAnalysis = null;
  webcam = new tmImage.Webcam(300, 300, true);
  await webcam.setup();
  await webcam.play();
  document.getElementById('webcam-container').appendChild(webcam.canvas);
  document.getElementById('webcam-btns').style.display = 'block';
  window._webcamLoop = requestAnimationFrame(webcamLoop);
}

async function webcamLoop() {
  if (webcam) { webcam.update(); window._webcamLoop = requestAnimationFrame(webcamLoop); }
}

function captureWebcam() {
  if (!webcam) return;
  imageForAnalysis = webcam.canvas;
  document.getElementById('analyzeBtn').style.display = 'flex';
  stopWebcam();
  const snap = document.createElement('img');
  snap.src = webcam.canvas.toDataURL();
  snap.style.cssText = 'max-width:100%;border-radius:16px;margin-top:12px;';
  document.getElementById('webcam-container').innerHTML = '';
  document.getElementById('webcam-container').appendChild(snap);
}

function stopWebcam() {
  if (webcam) { webcam.stop(); webcam = null; }
  cancelAnimationFrame(window._webcamLoop);
  document.getElementById('webcam-container').innerHTML = '';
  document.getElementById('webcam-btns').style.display = 'none';
}

// ======= التحليل =======
async function analyze() {
  if (!imageForAnalysis) { alert("ارفع صورة الأول!"); return; }
  if (!modelReady) { alert("الموديل لسه بيتحمل، استنى ثانية وحاول تاني!"); return; }

  document.getElementById("uploadCard").style.display = "none";
  document.getElementById("loading").style.display = "block";
  document.getElementById("resultCard").style.display = "none";

  try {
    await new Promise(r => setTimeout(r, 800));
    const predictions = await model.predict(imageForAnalysis);
    predictions.sort((a, b) => b.probability - a.probability);
    showResult(predictions[0].className, predictions[0].probability);
  } catch(err) {
    console.error("خطأ في التحليل:", err);
    document.getElementById("loading").style.display = "none";
    document.getElementById("uploadCard").style.display = "block";
    alert("حصل خطأ في التحليل. حاول تاني.");
  }
}

function showResult(className, confidence) {
  document.getElementById('loading').style.display = 'none';
  const info = getInfo(className);
  const pct = Math.round(confidence * 100);

  document.getElementById('resultIcon').className = `result-icon ${info.iconClass}`;
  document.getElementById('resultIcon').textContent = info.icon;
  document.getElementById('resultTitle').textContent = info.title;
  document.getElementById('confidenceText').textContent = `دقة التشخيص: ${pct}%`;
  setTimeout(() => { document.getElementById('confidenceFill').style.width = pct + '%'; }, 100);
  document.getElementById('resultDesc').textContent = info.desc;

  const treatDiv = document.getElementById('resultTreatment');
  treatDiv.innerHTML = info.treatments.map(t => `<span class="treatment-tag">✓ ${t}</span>`).join('');

  document.getElementById('resultProducts').textContent = info.products;
  const priceEl = document.getElementById('resultPrice');
  priceEl.innerHTML = info.price ? `<div class="price-badge">💰 ${info.price}</div>` : '';
  document.getElementById('resultSafety').innerHTML =
    `<div class="safety-badge ${info.safety.cls}">${info.safety.text}</div>`;

  document.getElementById('resultCard').style.display = 'block';
}

function reset() {
  imageForAnalysis = null;
  document.getElementById('previewImg').src = '';
  document.getElementById('previewArea').style.display = 'none';
  document.getElementById('analyzeBtn').style.display = 'none';
  document.getElementById('fileInput').value = '';
  document.getElementById('resultCard').style.display = 'none';
  document.getElementById('uploadCard').style.display = 'block';
  stopWebcam();
}
