// ======= Models =======
const MODELS = {
  pepper: {
    url: "https://teachablemachine.withgoogle.com/models/GWQH2yEH4/",
    label: "Bell Pepper"
  },
  potato: {
    url: "https://teachablemachine.withgoogle.com/models/_yrNwdS8O/",
    label: "Potato"
  },
  tomato: {
    url: "https://teachablemachine.withgoogle.com/models/_DV7jk5CX/",
    label: "Tomato"
  }
};

let selectedModelKey = null;

// ======= Disease Database =======
const diseaseInfo = {
  // ---- Tomato Basic ----
  "Healthy_tomato": {
    title: "The plant is healthy ✅",
    iconClass: "icon-healthy", icon: "✅",
    desc: "The plant is in excellent health. Continue regular watering and fertilization and monitor the plant weekly.",
    treatments: ["Continue regular watering", "Apply balanced fertilizer monthly", "Weekly monitoring"],
    products: "No pesticides needed at this time",
    price: null,
    safety: { text: "✅ The crop is completely safe", cls: "safe" }
  },
  "Early_blight_tomato": {
    title: "Early Blight ⚠️",
    iconClass: "icon-disease", icon: "⚠️",
    desc: "A common fungal disease that causes dark spots on the leaves. It thrives in high humidity. If treated promptly, the crop can recover.",
    treatments: ["Remove infected leaves immediately", "Spray fungicide every 7 days", "Reduce watering on the leaves"],
    products: "Mancozeb / Metalaxyl — Available in all agricultural stores",
    price: "Approximate price: EGP 50–80 per kilogram",
    safety: { text: "⚠️ The crop is safe after treatment — wait 14 days before harvest", cls: "warning" }
  },
  "Late_blight_tomato": {
    title: "Late Blight 🔴",
    iconClass: "icon-severe", icon: "🔴",
    desc: "A very serious disease that can cause total crop loss if not treated promptly. It spreads quickly in cold and humid conditions.",
    treatments: ["Start treatment immediately", "Spray Metalaxyl + Mancozeb", "Isolate infected plants", "Consult an agricultural expert"],
    products: "Ridomil Gold — The strongest available treatment",
    price: "Approximate price: EGP 150–200 per package",
    safety: { text: "🚫 Danger — Do not consume from this crop at this time", cls: "danger" }
  },

  // ---- Bell Pepper ----
  "Pepper_bell_healthy": {
    title: "The plant is healthy ✅",
    iconClass: "icon-healthy", icon: "✅",
    desc: "Your bell pepper plant is in excellent condition. Continue regular care and monitoring.",
    treatments: ["Continue regular watering", "Apply balanced fertilizer monthly", "Weekly monitoring"],
    products: "No pesticides needed at this time",
    price: null,
    safety: { text: "✅ The crop is completely safe", cls: "safe" }
  },
  "Pepper_bell_Bacterial_spot": {
    title: "Bacterial Spot ⚠️",
    iconClass: "icon-disease", icon: "⚠️",
    desc: "A bacterial disease causing dark water-soaked spots on leaves and fruit. Spreads in warm, wet conditions. Early treatment prevents major losses.",
    treatments: ["Remove and destroy infected plant parts", "Spray copper-based bactericide", "Avoid overhead irrigation", "Improve air circulation"],
    products: "Copper hydroxide (Kocide) — Available in agricultural stores",
    price: "Approximate price: EGP 80–120 per kilogram",
    safety: { text: "⚠️ Wait 7–10 days after last spray before harvest", cls: "warning" }
  },

  // ---- Potato ----
  "Potato_healthy": {
    title: "The plant is healthy ✅",
    iconClass: "icon-healthy", icon: "✅",
    desc: "Your potato plant is in excellent health. Continue regular care and monitoring.",
    treatments: ["Continue regular watering", "Apply balanced fertilizer monthly", "Weekly monitoring"],
    products: "No pesticides needed at this time",
    price: null,
    safety: { text: "✅ The crop is completely safe", cls: "safe" }
  },
  "Potato_early_blight": {
    title: "Potato Early Blight ⚠️",
    iconClass: "icon-disease", icon: "⚠️",
    desc: "A fungal disease causing dark brown spots with concentric rings on older leaves. Common in warm weather. Manageable with timely treatment.",
    treatments: ["Remove infected lower leaves", "Spray fungicide every 7–10 days", "Avoid wetting foliage", "Ensure good plant spacing"],
    products: "Mancozeb / Chlorothalonil — Available in agricultural stores",
    price: "Approximate price: EGP 50–80 per kilogram",
    safety: { text: "⚠️ Wait 14 days after last spray before harvest", cls: "warning" }
  },
  "Potato_late_blight": {
    title: "Potato Late Blight 🔴",
    iconClass: "icon-severe", icon: "🔴",
    desc: "A devastating disease that can destroy an entire crop within days. Causes dark water-soaked lesions on leaves and tubers. Requires urgent action.",
    treatments: ["Start treatment immediately", "Spray Metalaxyl + Mancozeb", "Remove and destroy heavily infected plants", "Consult an agricultural expert urgently"],
    products: "Ridomil Gold (Metalaxyl + Mancozeb) — Most effective treatment",
    price: "Approximate price: EGP 150–200 per package",
    safety: { text: "🚫 Danger — Do not store or consume affected tubers", cls: "danger" }
  },

  // ---- Tomato Advanced ----
  "Tomato_Early_blight": {
    title: "Early Blight ⚠️",
    iconClass: "icon-disease", icon: "⚠️",
    desc: "A common fungal disease that causes dark spots on the leaves. It thrives in high humidity. If treated promptly, the crop can recover.",
    treatments: ["Remove infected leaves immediately", "Spray fungicide every 7 days", "Reduce watering on the leaves"],
    products: "Mancozeb / Metalaxyl — Available in all agricultural stores",
    price: "Approximate price: EGP 50–80 per kilogram",
    safety: { text: "⚠️ The crop is safe after treatment — wait 14 days before harvest", cls: "warning" }
  },
  "Tomato_Late_blight": {
    title: "Late Blight 🔴",
    iconClass: "icon-severe", icon: "🔴",
    desc: "A very serious disease that can cause total crop loss if not treated promptly. It spreads quickly in cold and humid conditions.",
    treatments: ["Start treatment immediately", "Spray Metalaxyl + Mancozeb", "Isolate infected plants", "Consult an agricultural expert"],
    products: "Ridomil Gold — The strongest available treatment",
    price: "Approximate price: EGP 150–200 per package",
    safety: { text: "🚫 Danger — Do not consume from this crop at this time", cls: "danger" }
  },
  "Tomato_Target_Spot": {
    title: "Tomato Target Spot ⚠️",
    iconClass: "icon-disease", icon: "⚠️",
    desc: "A fungal disease causing circular brown spots with concentric rings on leaves, stems, and fruit. Spreads rapidly in humid conditions.",
    treatments: ["Remove infected leaves immediately", "Spray fungicide (Chlorothalonil or Mancozeb)", "Improve ventilation", "Avoid overhead watering"],
    products: "Chlorothalonil / Mancozeb — Available in agricultural stores",
    price: "Approximate price: EGP 60–90 per kilogram",
    safety: { text: "⚠️ Wait 14 days after last spray before harvest", cls: "warning" }
  },
  "Tomato_mosaic_virus": {
    title: "Tomato Mosaic Virus 🔴",
    iconClass: "icon-severe", icon: "🔴",
    desc: "A viral disease causing mosaic patterns, leaf distortion, and stunted growth. Spreads through contact and infected tools. No cure — prevention is key.",
    treatments: ["Remove and destroy infected plants immediately", "Disinfect all tools with bleach solution", "Control aphid populations (they spread the virus)", "Use virus-resistant varieties next season"],
    products: "Insecticide for aphid control: Imidacloprid — Available in stores",
    price: "Approximate price: EGP 70–100 per package",
    safety: { text: "🚫 Remove infected plants — virus can spread to entire crop", cls: "danger" }
  },
  "Tomato_YellowLeaf_Curl_Virus": {
    title: "Yellow Leaf Curl Virus 🔴",
    iconClass: "icon-severe", icon: "🔴",
    desc: "A serious viral disease spread by whiteflies, causing yellowing and upward curling of leaves, stunted growth, and flower drop. No direct cure available.",
    treatments: ["Remove and destroy infected plants", "Control whitefly populations immediately", "Use reflective mulches to deter whiteflies", "Use virus-resistant tomato varieties"],
    products: "Whitefly control: Imidacloprid or Spirotetramat",
    price: "Approximate price: EGP 80–130 per package",
    safety: { text: "🚫 Remove infected plants to protect remaining crop", cls: "danger" }
  },
  "Tomato_Bacterial_spot": {
    title: "Tomato Bacterial Spot ⚠️",
    iconClass: "icon-disease", icon: "⚠️",
    desc: "A bacterial disease causing small dark water-soaked spots on leaves, stems, and fruit. Thrives in warm, wet weather.",
    treatments: ["Remove infected plant material", "Spray copper-based bactericide", "Avoid overhead irrigation", "Rotate crops next season"],
    products: "Copper hydroxide (Kocide) — Available in agricultural stores",
    price: "Approximate price: EGP 80–120 per kilogram",
    safety: { text: "⚠️ Wait 7–10 days after last spray before harvest", cls: "warning" }
  },
  "Tomato_Leaf_Mold": {
    title: "Tomato Leaf Mold ⚠️",
    iconClass: "icon-disease", icon: "⚠️",
    desc: "A fungal disease causing yellow patches on upper leaf surface and olive-green mold underneath. Common in greenhouses with high humidity.",
    treatments: ["Increase ventilation in greenhouse", "Reduce humidity levels", "Spray fungicide (Chlorothalonil)", "Remove heavily infected leaves"],
    products: "Chlorothalonil / Mancozeb — Available in agricultural stores",
    price: "Approximate price: EGP 60–90 per kilogram",
    safety: { text: "⚠️ Wait 14 days after last spray before harvest", cls: "warning" }
  },
  "Tomato_Septoria_leaf_spot": {
    title: "Septoria Leaf Spot ⚠️",
    iconClass: "icon-disease", icon: "⚠️",
    desc: "A fungal disease causing small circular spots with dark borders and light centers on lower leaves. Can defoliate plants if untreated.",
    treatments: ["Remove infected lower leaves", "Spray fungicide every 7–10 days", "Avoid wetting foliage", "Mulch around plants"],
    products: "Mancozeb / Copper fungicide — Available in agricultural stores",
    price: "Approximate price: EGP 50–80 per kilogram",
    safety: { text: "⚠️ Wait 14 days after last spray before harvest", cls: "warning" }
  },
  "Tomato_Spider_mites_Two_spotted_spider_mite": {
    title: "Two-Spotted Spider Mites 🔴",
    iconClass: "icon-severe", icon: "🔴",
    desc: "Tiny pests that cause yellowing, stippling, and bronzing of leaves. In severe infestations, webbing covers the plant. Hot dry weather accelerates spread.",
    treatments: ["Spray miticide (Abamectin or Spiromesifen)", "Increase humidity around plants", "Remove heavily infested leaves", "Introduce beneficial predatory mites if possible"],
    products: "Abamectin (Vertimec) / Spiromesifen (Oberon)",
    price: "Approximate price: EGP 100–180 per package",
    safety: { text: "⚠️ Wait 7 days after last spray before harvest", cls: "warning" }
  }
};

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
    desc: "An unusual condition has been detected. It is recommended to consult an agricultural expert for confirmation.",
    treatments: ["Consult an agricultural expert", "Take a sample of the plant for testing"],
    products: "Based on the expert's diagnosis",
    price: null,
    safety: { text: "Consult an expert before harvesting ⚠️", cls: "warning" }
  };
}

// ======= State =======
let model, webcam, imageForAnalysis = null;
let modelReady = false;

// ======= Plant Selector =======
function selectPlant(key) {
  selectedModelKey = key;
  // Update UI
  document.querySelectorAll('.plant-btn').forEach(btn => btn.classList.remove('selected'));
  document.querySelector(`[data-key="${key}"]`).classList.add('selected');
  // Show upload area
  document.getElementById('uploadSection').style.display = 'block';
  // Load model
  loadModel(MODELS[key].url);
}

// ======= Load Model =======
async function loadModel(url) {
  modelReady = false;
  model = null;
  try {
    const modelURL = url + "model.json";
    const metadataURL = url + "metadata.json";
    model = await tmImage.load(modelURL, metadataURL);
    modelReady = true;
    console.log("Model loaded! Classes:", model.getClassLabels());
  } catch(err) {
    console.error("Model load error:", err);
    alert("There is a problem loading the model. Please check your internet connection and try again.");
  }
}

// ======= File Upload =======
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

// ======= Webcam =======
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

// ======= Analyze =======
async function analyze() {
  if (!imageForAnalysis) { alert("Please upload an image first!"); return; }
  if (!modelReady) { alert("The model is still loading, please wait a moment and try again!"); return; }

  document.getElementById("uploadCard").style.display = "none";
  document.getElementById("loading").style.display = "block";
  document.getElementById("resultCard").style.display = "none";

  try {
    await new Promise(r => setTimeout(r, 800));
    const predictions = await model.predict(imageForAnalysis);
    predictions.sort((a, b) => b.probability - a.probability);
    showResult(predictions[0].className, predictions[0].probability);
  } catch(err) {
    console.error("Prediction error:", err);
    document.getElementById("loading").style.display = "none";
    document.getElementById("uploadCard").style.display = "block";
    alert("There was an error in the analysis. Please try again.");
  }
}

function showResult(className, confidence) {
  document.getElementById('loading').style.display = 'none';
  const info = getInfo(className);
  const pct = Math.round(confidence * 100);

  document.getElementById('resultIcon').className = `result-icon ${info.iconClass}`;
  document.getElementById('resultIcon').textContent = info.icon;
  document.getElementById('resultTitle').textContent = info.title;
  document.getElementById('confidenceText').textContent = `Diagnostic Accuracy: ${pct}%`;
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
