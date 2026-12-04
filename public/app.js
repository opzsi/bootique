/* Boo-tique front end.
   Upload a photo, pick a costume, generate a look.
   Real AI try-on goes through POST /api/tryon (Firebase Function proxy).
   When the key is missing or the endpoint is unreachable, mock mode runs a
   clearly labelled demo transform in the browser. */

"use strict";

var COSTUMES = [
  {
    id: "vampire",
    name: "Vampire",
    tagline: "Cape, fangs, midnight charm.",
    accent: "#8b1a1a",
    tint: "rgba(139, 26, 26, 0.20)",
    prompt: "Dress the person in a classic vampire costume: black cape with a high red-lined collar, formal dark suit, pale elegant makeup, subtle fangs. Keep the same face, pose, and background. Halloween photo, cinematic light.",
    art: '<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M48 14 L86 78 Q66 66 48 78 Q30 66 10 78 Z" fill="#1d1030" stroke="#8b5cf6" stroke-width="2"/><path d="M48 14 L86 78 Q66 66 48 78 L48 14 Z" fill="#8b1a1a" opacity="0.55"/><circle cx="48" cy="38" r="14" fill="#f3e9d2"/><path d="M40 36 L44 36 M52 36 L56 36" stroke="#1d1030" stroke-width="2"/><path d="M42 46 L46 52 L50 46 L54 52" fill="#fff" stroke="#1d1030" stroke-width="1"/></svg>',
    overlay: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><path d="M60 500 L60 330 Q200 280 340 330 L340 500 Z" fill="#1d1030" opacity="0.85"/><path d="M60 330 Q200 280 340 330 L340 360 Q200 310 60 360 Z" fill="#8b1a1a" opacity="0.9"/></svg>',
    overlayPos: "bottom"
  },
  {
    id: "witch",
    name: "Witch",
    tagline: "Pointy hat, big spells.",
    accent: "#6d28d9",
    tint: "rgba(109, 40, 217, 0.18)",
    prompt: "Dress the person in a classic witch costume: tall pointed black hat with a purple band, dark robe, subtle green-tinted makeup. Keep the same face, pose, and background. Halloween photo, moonlight.",
    art: '<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M48 8 L60 44 L84 48 L12 48 L36 44 Z" fill="#1d1030" stroke="#8b5cf6" stroke-width="2"/><rect x="34" y="40" width="28" height="7" fill="#f5a623"/><circle cx="48" cy="62" r="14" fill="#f3e9d2"/><path d="M40 60 L44 60 M52 60 L56 60" stroke="#1d1030" stroke-width="2"/><path d="M42 68 Q48 72 54 68" stroke="#1d1030" stroke-width="2" fill="none"/></svg>',
    overlay: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><path d="M200 30 L250 150 L370 170 L130 170 L150 150 Z" fill="#1d1030" opacity="0.92"/><rect x="140" y="150" width="120" height="16" fill="#f5a623"/></svg>',
    overlayPos: "top"
  },
  {
    id: "zombie",
    name: "Zombie",
    tagline: "Fresh from the grave.",
    accent: "#4d7c0f",
    tint: "rgba(77, 124, 15, 0.22)",
    prompt: "Dress the person as a classic movie zombie: torn clothes, pale green-grey skin, dark eyes, messy hair. Keep the same face, pose, and background. Halloween photo, eerie fog.",
    art: '<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="26" fill="#a3b86b"/><path d="M28 38 Q34 26 48 26 Q66 26 70 40 L64 34 Q58 30 48 30 Q36 30 30 40 Z" fill="#3f2a14"/><circle cx="40" cy="48" r="4" fill="#1d1030"/><circle cx="56" cy="48" r="4" fill="#1d1030"/><path d="M38 62 Q48 58 58 62 L54 68 Q48 66 42 68 Z" fill="#1d1030"/></svg>',
    overlay: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><circle cx="200" cy="430" r="90" fill="#4d7c0f" opacity="0.12"/><path d="M120 500 Q200 420 280 500 Z" fill="#3f2a14" opacity="0.5"/></svg>',
    overlayPos: "bottom"
  },
  {
    id: "ghost",
    name: "Ghost",
    tagline: "Boo. That is the whole plan.",
    accent: "#e5e7eb",
    tint: "rgba(229, 231, 235, 0.16)",
    prompt: "Dress the person as a friendly classic ghost: flowing white sheet costume with eye holes, soft glow. Keep the same face visible through the eye holes, same pose and background. Halloween photo, soft moonlight.",
    art: '<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M48 12 C28 12 20 30 20 52 L20 80 L30 70 L38 80 L48 70 L58 80 L66 70 L76 80 L76 52 C76 30 68 12 48 12 Z" fill="#f3e9d2" stroke="#8b5cf6" stroke-width="2"/><circle cx="40" cy="44" r="5" fill="#1d1030"/><circle cx="56" cy="44" r="5" fill="#1d1030"/><ellipse cx="48" cy="60" rx="5" ry="7" fill="#1d1030"/></svg>',
    overlay: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><path d="M40 500 L40 380 Q200 320 360 380 L360 500 Z" fill="#f3e9d2" opacity="0.18"/></svg>',
    overlayPos: "bottom"
  },
  {
    id: "pirate",
    name: "Pirate",
    tagline: "Arrr. Treasure included.",
    accent: "#b45309",
    tint: "rgba(180, 83, 9, 0.18)",
    prompt: "Dress the person as a classic pirate: tricorn hat, striped shirt, waist sash, eye patch, gold earring. Keep the same face, pose, and background. Halloween photo, warm lantern light.",
    art: '<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M14 44 Q48 14 82 44 Q66 34 48 36 Q30 34 14 44 Z" fill="#1d1030" stroke="#f5a623" stroke-width="2"/><circle cx="48" cy="60" r="16" fill="#f3e9d2"/><circle cx="42" cy="58" r="4" fill="#1d1030"/><path d="M52 52 L66 66" stroke="#1d1030" stroke-width="2"/><path d="M40 70 Q48 74 56 70" stroke="#1d1030" stroke-width="2" fill="none"/><circle cx="64" cy="72" r="3" fill="#f5a623"/></svg>',
    overlay: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><path d="M110 40 L290 40 L260 110 L140 110 Z" fill="#1d1030" opacity="0.92"/><rect x="130" y="100" width="140" height="12" fill="#f5a623"/></svg>',
    overlayPos: "top"
  },
  {
    id: "superhero",
    name: "Superhero",
    tagline: "Cape on. World saved.",
    accent: "#dc2626",
    tint: "rgba(220, 38, 38, 0.16)",
    prompt: "Dress the person as a classic superhero: bright cape, bold mask, emblem suit in red and blue. Keep the same face, pose, and background. Halloween photo, heroic light.",
    art: '<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M48 20 L88 84 Q66 72 48 84 Q30 72 8 84 Z" fill="#dc2626"/><path d="M30 34 L66 34 L62 46 L34 46 Z" fill="#1d4ed8"/><circle cx="40" cy="40" r="3" fill="#f3e9d2"/><circle cx="56" cy="40" r="3" fill="#f3e9d2"/><path d="M44 52 L48 56 L52 52" stroke="#f3e9d2" stroke-width="2" fill="none"/></svg>',
    overlay: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><path d="M60 500 L60 300 Q200 260 340 300 L340 500 Z" fill="#dc2626" opacity="0.8"/><path d="M60 300 Q200 260 340 300 L340 330 Q200 290 60 330 Z" fill="#1d4ed8" opacity="0.9"/></svg>',
    overlayPos: "bottom"
  },
  {
    id: "clown",
    name: "Clown",
    tagline: "Big hair, bigger laugh.",
    accent: "#db2777",
    tint: "rgba(219, 39, 119, 0.16)",
    prompt: "Dress the person as a classic friendly circus clown: rainbow wig, red nose, colorful ruffled collar, bright makeup. Keep the same face, pose, and background. Halloween photo, carnival light.",
    art: '<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="26" cy="30" r="10" fill="#db2777"/><circle cx="70" cy="30" r="10" fill="#f5a623"/><circle cx="48" cy="20" r="10" fill="#8b5cf6"/><circle cx="48" cy="50" r="24" fill="#f3e9d2"/><circle cx="40" cy="48" r="4" fill="#1d1030"/><circle cx="56" cy="48" r="4" fill="#1d1030"/><circle cx="48" cy="56" r="6" fill="#dc2626"/><path d="M36 64 Q48 72 60 64" stroke="#dc2626" stroke-width="2" fill="none"/></svg>',
    overlay: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><circle cx="120" cy="60" r="46" fill="#db2777" opacity="0.85"/><circle cx="280" cy="60" r="46" fill="#f5a623" opacity="0.85"/><circle cx="200" cy="30" r="46" fill="#8b5cf6" opacity="0.85"/></svg>',
    overlayPos: "top"
  },
  {
    id: "skeleton",
    name: "Skeleton",
    tagline: "All bones, no fear.",
    accent: "#a8a29e",
    tint: "rgba(168, 162, 158, 0.18)",
    prompt: "Dress the person as a classic skeleton: black suit printed with white bones, skull face paint. Keep the same face, pose, and background. Halloween photo, cold moonlight.",
    art: '<svg viewBox="0 0 96 96" aria-hidden="true"><ellipse cx="48" cy="38" rx="20" ry="22" fill="#f3e9d2"/><circle cx="41" cy="34" r="5" fill="#1d1030"/><circle cx="55" cy="34" r="5" fill="#1d1030"/><path d="M46 44 L48 50 L50 44" stroke="#1d1030" stroke-width="2" fill="none"/><rect x="40" y="58" width="16" height="12" rx="3" fill="#f3e9d2"/><path d="M44 58 L44 70 M48 58 L48 70 M52 58 L52 70" stroke="#1d1030" stroke-width="1.5"/></svg>',
    overlay: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect x="150" y="330" width="100" height="170" rx="20" fill="#f3e9d2" opacity="0.85"/><path d="M170 360 L170 480 M200 360 L200 480 M230 360 L230 480" stroke="#1d1030" stroke-width="4" opacity="0.85"/></svg>',
    overlayPos: "bottom"
  }
];

var GALLERY_KEY = "bootique-gallery";
var photoDataUrl = null;
var photoMime = "image/jpeg";
var selectedCostume = null;
var currentResult = null; // { dataUrl, mimeType, costumeId, costumeName, demo }
var liveMode = false;

function $(id) { return document.getElementById(id); }

function costumeById(id) {
  for (var i = 0; i < COSTUMES.length; i++) {
    if (COSTUMES[i].id === id) return COSTUMES[i];
  }
  return null;
}

function renderCostumes() {
  var grid = $("costume-grid");
  COSTUMES.forEach(function (c) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "costume-card";
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", "false");
    btn.dataset.costumeId = c.id;
    btn.innerHTML = c.art + "<h3>" + c.name + "</h3><p>" + c.tagline + "</p>";
    btn.addEventListener("click", function () { selectCostume(c.id); });
    grid.appendChild(btn);
  });
}

function selectCostume(id) {
  selectedCostume = costumeById(id);
  var cards = document.querySelectorAll(".costume-card");
  cards.forEach(function (card) {
    card.setAttribute("aria-checked", card.dataset.costumeId === id ? "true" : "false");
  });
  updateGenerateButton();
  $("studio-sub").textContent = selectedCostume
    ? "Costume picked: " + selectedCostume.name + ". Press Generate to see your look."
    : "Upload a photo and pick a costume, then press Generate.";
}

function updateGenerateButton() {
  $("generate-btn").disabled = !(photoDataUrl && selectedCostume);
}

function setStatus(el, msg) { el.textContent = msg || ""; }

function loadImage(src) {
  return new Promise(function (resolve, reject) {
    var img = new Image();
    img.onload = function () { resolve(img); };
    img.onerror = reject;
    img.src = src;
  });
}

function drawCover(ctx, img, w, h) {
  var scale = Math.max(w / img.width, h / img.height);
  var dw = img.width * scale;
  var dh = img.height * scale;
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
}

function downscaleDataUrl(dataUrl, maxW) {
  return loadImage(dataUrl).then(function (img) {
    var scale = Math.min(1, maxW / img.width);
    var canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    var ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.85);
  });
}

/* Mock mode: browser-only demo transform. Clearly labelled, never passed
   off as an AI result. */
function mockTransform(photoSrc, costume) {
  return loadImage(photoSrc).then(function (img) {
    var w = Math.min(img.width, 1024);
    var h = Math.round((img.height * w) / img.width);
    var canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    var ctx = canvas.getContext("2d");
    try { ctx.filter = "saturate(0.92) contrast(1.12) brightness(0.96)"; } catch (e) { /* filter unsupported, continue plain */ }
    ctx.drawImage(img, 0, 0, w, h);
    try { ctx.filter = "none"; } catch (e) { /* ignore */ }
    ctx.fillStyle = costume.tint;
    ctx.fillRect(0, 0, w, h);
    var overlaySvg = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(costume.overlay);
    return loadImage(overlaySvg).then(function (ov) {
      if (costume.overlayPos === "top") {
        ctx.drawImage(ov, 0, 0, w, h * 0.45);
      } else {
        ctx.drawImage(ov, 0, h * 0.55, w, h * 0.45);
      }
      ctx.fillStyle = "rgba(13, 7, 20, 0.55)";
      ctx.fillRect(0, h - 34, w, 34);
      ctx.fillStyle = "#f5a623";
      ctx.font = "bold 20px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Boo-tique Demo look: " + costume.name, w / 2, h - 10);
      return canvas.toDataURL("image/png");
    });
  });
}

function tryLiveGenerate(costume) {
  var base64 = photoDataUrl.split(",")[1];
  return fetch("/api/tryon", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ imageBase64: base64, mimeType: photoMime, costumeId: costume.id })
  }).then(function (resp) {
    if (!resp.ok) {
      var err = new Error("tryon failed: " + resp.status);
      err.status = resp.status;
      throw err;
    }
    return resp.json();
  }).then(function (data) {
    if (!data || !data.imageBase64) throw new Error("empty result from server");
    return "data:" + (data.mimeType || "image/png") + ";base64," + data.imageBase64;
  });
}

function showResult(dataUrl, demo) {
  currentResult = {
    dataUrl: dataUrl,
    costumeId: selectedCostume.id,
    costumeName: selectedCostume.name,
    demo: demo
  };
  $("before-img").src = photoDataUrl;
  $("after-img").src = dataUrl;
  $("compare").hidden = false;
  $("demo-note").hidden = !demo;
  setSlider(50);
  $("compare").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function setSlider(value) {
  $("compare-slider").value = value;
  $("after-layer").style.clipPath = "inset(0 0 0 " + value + "%)";
  $("compare-handle").style.left = value + "%";
}

function onGenerate() {
  if (!photoDataUrl || !selectedCostume) return;
  var costume = selectedCostume;
  setStatus($("generate-status"), "Working on your " + costume.name + " look...");
  $("generate-btn").disabled = true;
  tryLiveGenerate(costume).then(function (dataUrl) {
    liveMode = true;
    var badge = $("mode-badge");
    badge.textContent = "Live AI mode";
    badge.classList.add("live");
    setStatus($("generate-status"), "Your " + costume.name + " look is ready.");
    showResult(dataUrl, false);
  }).catch(function () {
    mockTransform(photoDataUrl, costume).then(function (dataUrl) {
      setStatus($("generate-status"), "Demo look ready. The AI key is not set yet, so this is a browser preview.");
      showResult(dataUrl, true);
    }).catch(function () {
      setStatus($("generate-status"), "Something went wrong. Try another photo.");
    });
  }).finally(function () {
    updateGenerateButton();
  });
}

function onPhotoFile(file) {
  if (!file) return;
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) {
    setStatus($("upload-status"), "Please choose a JPG, PNG, or WebP photo.");
    return;
  }
  photoMime = file.type;
  var reader = new FileReader();
  reader.onload = function () {
    photoDataUrl = reader.result;
    $("preview-img").src = photoDataUrl;
    $("preview-box").hidden = false;
    $("upload-label").textContent = file.name;
    setStatus($("upload-status"), "Photo ready. Now pick a costume.");
    updateGenerateButton();
  };
  reader.readAsDataURL(file);
}

function readGallery() {
  try {
    return JSON.parse(localStorage.getItem(GALLERY_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function renderGallery() {
  var items = readGallery();
  var grid = $("gallery-grid");
  grid.innerHTML = "";
  $("gallery-empty").hidden = items.length > 0;
  items.forEach(function (item) {
    var figure = document.createElement("figure");
    figure.className = "gallery-item";
    var img = document.createElement("img");
    img.src = item.dataUrl;
    img.alt = "Your " + item.costumeName + " look";
    var caption = document.createElement("figcaption");
    var name = document.createElement("span");
    name.textContent = item.costumeName + (item.demo ? " (Demo)" : "");
    var remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    remove.addEventListener("click", function () {
      var next = readGallery().filter(function (g) { return g.id !== item.id; });
      localStorage.setItem(GALLERY_KEY, JSON.stringify(next));
      renderGallery();
    });
    caption.appendChild(name);
    caption.appendChild(remove);
    figure.appendChild(img);
    figure.appendChild(caption);
    grid.appendChild(figure);
  });
}

function onSaveToGallery() {
  if (!currentResult) return;
  downscaleDataUrl(currentResult.dataUrl, 480).then(function (small) {
    var items = readGallery();
    items.unshift({
      id: "look-" + Date.now(),
      costumeId: currentResult.costumeId,
      costumeName: currentResult.costumeName,
      demo: currentResult.demo,
      dataUrl: small,
      createdAt: new Date().toISOString()
    });
    try {
      localStorage.setItem(GALLERY_KEY, JSON.stringify(items.slice(0, 12)));
    } catch (e) {
      setStatus($("action-status"), "Gallery is full in this browser. Remove an old look first.");
      return;
    }
    renderGallery();
    setStatus($("action-status"), "Saved to your gallery.");
  });
}

function dataUrlToBlob(dataUrl) {
  var parts = dataUrl.split(",");
  var mime = parts[0].match(/:(.*?);/)[1];
  var binary = atob(parts[1]);
  var arr = new Uint8Array(binary.length);
  for (var i = 0; i < binary.length; i++) arr[i] = binary.charCodeAt(i);
  return new Blob([arr], { type: mime });
}

function onDownload() {
  if (!currentResult) return;
  var blob = dataUrlToBlob(currentResult.dataUrl);
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = "bootique-" + currentResult.costumeId + ".png";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  setStatus($("action-status"), "Downloaded your " + currentResult.costumeName + " look.");
}

function onShare() {
  if (!currentResult) return;
  var blob = dataUrlToBlob(currentResult.dataUrl);
  var file = new File([blob], "bootique-" + currentResult.costumeId + ".png", { type: blob.type });
  var text = "My " + currentResult.costumeName + " look from Boo-tique. Happy Halloween!";
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    navigator.share({ files: [file], text: text }).catch(function () { /* user cancelled */ });
  } else if (navigator.share) {
    navigator.share({ text: text }).catch(function () { /* user cancelled */ });
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(function () {
      setStatus($("action-status"), "Share is not available here, so the message was copied. Your PNG download is one tap away.");
    });
  } else {
    setStatus($("action-status"), "Sharing is not available in this browser. Use Download instead.");
  }
}

document.addEventListener("DOMContentLoaded", function () {
  renderCostumes();
  renderGallery();
  $("photo-input").addEventListener("change", function (e) { onPhotoFile(e.target.files[0]); });
  $("change-photo").addEventListener("click", function () { $("photo-input").click(); });
  $("generate-btn").addEventListener("click", onGenerate);
  $("compare-slider").addEventListener("input", function (e) { setSlider(Number(e.target.value)); });
  $("download-btn").addEventListener("click", onDownload);
  $("share-btn").addEventListener("click", onShare);
  $("save-btn").addEventListener("click", onSaveToGallery);
});
