(function(){
"use strict";
/* ================= i18n ================= */
var I18N = {
  zh:{
    idleTitle:"掃描人形身影",
    idleBody:"開啟相機，AI 會即時偵測畫面中的人形——真人或形狀似人的物件——並以經典 SLS 綠色骨架標示。",
    idleHonest:"注意：網頁無法使用 iPhone LiDAR／紅外線點陣，本 app 以相機＋裝置上 AI 姿勢偵測代替；需要少許光線。可選的 AI 深度疊加亦屬估算，並非 LiDAR 量度。",
    startCamera:"開啟相機", testPhoto:"選擇相片測試", retryModel:"重新載入偵測模型",
    stopCam:"停止", stopped:"相機已停止", retryShort:"重試",
    detectionUnavailable:"偵測模型未能載入，夜視相機仍可使用。",
    cpuFallback:"圖形加速不可用，已改用較慢的偵測模式，畫面仍可操作。",
    figures:function(n){ return "人物 " + n; },
    figureN:function(n){ return "人物 " + n; },
    notStarted:"未啟動", loadingModel:function(s){ return "載入模型中… " + s + "s"; }, startingCam:"開啟相機中…",
    detecting:function(fps){ return "偵測中" + (fps ? " · " + fps + " FPS" : ""); },
    photoMode:"相片模式", modelError:"模型載入失敗", camError:"相機無法使用",
    rearCam:"後鏡頭", frontCam:"前鏡頭",
    switchCam:"切換", nightVision:"夜視", torch:"電筒", settings:"設定",
    log:"紀錄", help:"說明", photo:"相片", snapshot:"快門", record:"錄影", stopRec:"停止",
    sensitivity:"靈敏度（信心門檻）", gain:"亮度增益", nightNote:"綠色低光增強",
    fontSize:"字體大小", sessionNote:"語言與字體選擇會同其他 Dixonary GitHub 小工具共用，其他設定會記在這部裝置上。靈敏度越低，越容易在物件上出現骨架。",
    logTitle:"偵測紀錄", copyLog:"複製", clearLog:"清除",
    logEmpty:"尚無紀錄。身影出現或消失時會自動記錄。",
    close:"關閉", backToCam:"✕ 返回相機",
    camDenied:"相機權限被拒絕。請在設定允許相機，或先用相片模式測試。",
    camUnavailable:"找不到相機，或相機正被其他 app 使用。可先用相片模式測試。",
    camGeneric:"相機開啟失敗。可先用相片模式測試。",
    modelFail:"偵測模型載入失敗（網絡或 CDN 問題）。請檢查網絡後重試。",
    modelReady:"模型已就緒", needSource:"請先開啟相機或選擇相片。",
    torchOn:"電筒已開啟", torchOff:"電筒已關閉",
    torchUnsupported:"此裝置／瀏覽器不支援控制電筒（iPhone Safari 通常不支援）。",
    torchNeedCam:"請先開啟相機才可使用電筒。",
    snapSaved:"相片已準備好", snapFail:"相片儲存失敗，請再試。",
    recUnsupported:"此裝置／瀏覽器不支援錄影。",
    recNeedCam:"錄影需要先開啟相機（相片模式不可錄影）。",
    recStarted:"開始錄影", recSaved:"影片已準備好", recFail:"錄影失敗，請再試。",
    shareCancelled:"已取消分享", downloaded:"已下載",
    logCopied:"紀錄已複製", copyFail:"複製失敗，請長按紀錄文字手動複製。",
    logCleared:"紀錄已清除",
    photoNoFigure:"相片中未偵測到人形。可調低靈敏度門檻再試。",
    photoFound:function(n){ return "相片中偵測到 " + n + " 個身影"; },
    photoFail:"相片讀取失敗，請換一張再試。",
    logCamStart:"相機已開啟", logPhoto:"已載入相片測試",
    logAppear:function(n){ return "身影出現 — 現有 " + n + " 個"; },
    logDisappear:function(n){ return "身影消失 — 現有 " + n + " 個"; },
    logSnap:"已拍攝快門相片", logRecStart:"開始錄影", logRecStop:"停止錄影",
    overlay:function(n){ return "SLS 相機 · 人物 " + n; },
    depth:"深度", depthTitle:"AI 深度疊加", depthMode:"顯示模式",
    depthOff:"關", depthHeat:"熱力圖", depthDots:"點陣", depthOpacity:"不透明度",
    near:"近", far:"遠", distNear:"近", distMid:"中", distFar:"遠",
    depthNote:"深度由 AI 從單張畫面估算（非 LiDAR 量度），只反映相對遠近：熱色／大點＝較近，冷色／小點＝較遠。骨架上的數字為相對值（1＝畫面中最前），不是米數。",
    depthStatusOff:"已關閉。開啟熱力圖或點陣後，才會下載深度模型（約 25 MB，建議 Wi-Fi）；骨架偵測不受影響。",
    depthLoading:function(p){ return p == null
      ? "正在下載／載入深度模型（約 25 MB）…相機與骨架偵測可照常使用。"
      : "正在下載深度模型… " + p + "%（約 25 MB）。相機與骨架偵測可照常使用。"; },
    depthReady:function(ms){ return "AI 深度運作中（相對估算，非 LiDAR 量度）" +
      (ms ? " · 約 " + (ms/1000).toFixed(1) + " 秒更新一次" : "") + "。"; },
    depthFailed:"深度模型未能載入或運行，骨架偵測不受影響。請檢查網絡後重試（建議 Wi-Fi）。",
    depthTimeout:"深度模型載入／運行逾時，已停止。骨架偵測不受影響，可重試（建議 Wi-Fi）。",
    depthCancelled:"已取消深度模型下載。骨架偵測不受影響。",
    depthDetails:function(msg){ return "詳情：" + msg; },
    depthCancel:"取消下載", depthRetry:"重新載入深度模型",
    depthChipLoading:function(p){ return "深度 " + (p == null ? "…" : p + "%"); },
    depthChipReady:"深度 ✓", depthChipFailed:"深度 !",
    depthStartToast:"正在載入 AI 深度模型（約 25 MB），期間相機與骨架偵測可照常使用。",
    depthReadyToast:"AI 深度已就緒（相對估算，非 LiDAR 量度）",
    depthStamp:"AI 深度（相對估算）" 
  },
  en:{
    idleTitle:"Scan for human figures",
    idleBody:"Start the camera and AI will detect human shapes in view — people, or people-shaped objects — marking each with a classic SLS green skeleton.",
    idleHonest:"Note: a web app can’t use iPhone LiDAR or the IR dot projector, so this uses the camera plus on-device AI pose detection. Some light is required. The optional AI depth overlay is likewise an estimate, not a LiDAR measurement.",
    startCamera:"Start camera", testPhoto:"Test with a photo", retryModel:"Reload detection model",
    stopCam:"Stop", stopped:"Camera stopped", retryShort:"Retry",
    detectionUnavailable:"Detection model unavailable — the night-vision camera still works.",
    cpuFallback:"GPU acceleration unavailable; using slower detection. Controls stay responsive.",
    figures:function(n){ return "Figures " + n; },
    figureN:function(n){ return "Figure " + n; },
    notStarted:"Not started", loadingModel:function(s){ return "Loading model… " + s + "s"; }, startingCam:"Starting camera…",
    detecting:function(fps){ return "Detecting" + (fps ? " · " + fps + " FPS" : ""); },
    photoMode:"Photo mode", modelError:"Model failed to load", camError:"Camera unavailable",
    rearCam:"Rear", frontCam:"Front",
    switchCam:"Switch", nightVision:"Night", torch:"Torch", settings:"Settings",
    log:"Log", help:"Help", photo:"Photo", snapshot:"Snapshot", record:"Record", stopRec:"Stop",
    sensitivity:"Sensitivity (confidence)", gain:"Brightness gain", nightNote:"Green low-light boost",
    fontSize:"Font size", sessionNote:"Language and font-size choices are shared with the other Dixonary GitHub mini apps; other settings are remembered on this device. Lower sensitivity = more skeletons on objects.",
    logTitle:"Detection log", copyLog:"Copy", clearLog:"Clear",
    logEmpty:"No entries yet. Figures appearing or disappearing will be logged here.",
    close:"Close", backToCam:"✕ Back to camera",
    camDenied:"Camera permission denied. Allow camera access in Settings, or test with a photo first.",
    camUnavailable:"No camera found, or it is in use by another app. You can test with a photo instead.",
    camGeneric:"Could not start the camera. You can test with a photo instead.",
    modelFail:"Detection model failed to load (network or CDN problem). Check your connection and retry.",
    modelReady:"Model ready", needSource:"Start the camera or pick a photo first.",
    torchOn:"Torch on", torchOff:"Torch off",
    torchUnsupported:"Torch control isn’t supported on this device/browser (iPhone Safari usually can’t).",
    torchNeedCam:"Start the camera before using the torch.",
    snapSaved:"Photo ready", snapFail:"Could not save the photo — please retry.",
    recUnsupported:"Video recording isn’t supported on this device/browser.",
    recNeedCam:"Recording needs the camera (not available in photo mode).",
    recStarted:"Recording started", recSaved:"Video ready", recFail:"Recording failed — please retry.",
    shareCancelled:"Share cancelled", downloaded:"Downloaded",
    logCopied:"Log copied", copyFail:"Copy failed — long-press the log text to copy manually.",
    logCleared:"Log cleared",
    photoNoFigure:"No figure detected in this photo. Try lowering the sensitivity threshold.",
    photoFound:function(n){ return n + (n===1 ? " figure" : " figures") + " detected in photo"; },
    photoFail:"Could not read that photo — try another.",
    logCamStart:"Camera started", logPhoto:"Photo test loaded",
    logAppear:function(n){ return "Figure appeared — now " + n; },
    logDisappear:function(n){ return "Figure disappeared — now " + n; },
    logSnap:"Snapshot taken", logRecStart:"Recording started", logRecStop:"Recording stopped",
    overlay:function(n){ return "SLS Camera · Figures " + n; },
    depth:"Depth", depthTitle:"AI depth overlay", depthMode:"Mode",
    depthOff:"Off", depthHeat:"Heatmap", depthDots:"Dot grid", depthOpacity:"Opacity",
    near:"Near", far:"Far", distNear:"Near", distMid:"Mid", distFar:"Far",
    depthNote:"Depth is AI-estimated from a single image (not a LiDAR measurement) and only shows relative distance: hot colours / large dots = nearer, cold colours / small dots = farther. The number on each skeleton is a relative value (1 = nearest in frame), not metres.",
    depthStatusOff:"Off. The depth model (~25 MB, Wi-Fi recommended) downloads only when you enable Heatmap or Dot grid; skeleton detection is unaffected.",
    depthLoading:function(p){ return p == null
      ? "Downloading / loading the depth model (~25 MB)… camera and skeleton detection keep working."
      : "Downloading the depth model… " + p + "% (~25 MB). Camera and skeleton detection keep working."; },
    depthReady:function(ms){ return "AI depth running (relative estimate, not a LiDAR measurement)" +
      (ms ? " · updating about every " + (ms/1000).toFixed(1) + "s" : "") + "."; },
    depthFailed:"The depth model could not load or run; skeleton detection is unaffected. Check your connection and retry (Wi-Fi recommended).",
    depthTimeout:"The depth model timed out and was stopped; skeleton detection is unaffected. You can retry (Wi-Fi recommended).",
    depthCancelled:"Depth model download cancelled. Skeleton detection is unaffected.",
    depthDetails:function(msg){ return "Details: " + msg; },
    depthCancel:"Cancel download", depthRetry:"Reload depth model",
    depthChipLoading:function(p){ return "Depth " + (p == null ? "…" : p + "%"); },
    depthChipReady:"Depth ✓", depthChipFailed:"Depth !",
    depthStartToast:"Loading the AI depth model (~25 MB) — camera and skeleton detection keep working meanwhile.",
    depthReadyToast:"AI depth ready (relative estimate, not a LiDAR measurement)",
    depthStamp:"AI depth (relative estimate)" 
  }
};
var lang = "zh";
function t(k){ return I18N[lang][k]; }

/* ================= state ================= */
var stage = document.getElementById("stage"),
    video = document.getElementById("video"),
    photoImg = document.getElementById("photoImg"),
    overlay = document.getElementById("overlay"),
    depthCanvas = document.getElementById("depthCanvas"),
    dctx = depthCanvas.getContext("2d"),
    octx = overlay.getContext("2d"),
    idle = document.getElementById("idle"),
    idleMsg = document.getElementById("idleMsg"),
    countChip = document.getElementById("countChip"),
    countTxt = document.getElementById("countTxt"),
    statusTxt = document.getElementById("statusTxt"),
    facingChip = document.getElementById("facingChip"),
    toastEl = document.getElementById("toast");

var mode = "idle";            // idle | camera | photo
var facing = "environment";   // environment | user
var stream = null, detector = null, detectorPromise = null;
var night = true, gain = 1.35, sensitivity = 0.20;
var torchOn = false;
var tracks = [];              // smoothed figures {kps, score, lastSeen}
var photoRawPoses = [];
var shownCount = 0, fpsEMA = 0, lastDetectAt = 0;
var statusKey = "notStarted";
var logEntries = [];          // {time:Date, kind, count}
var toastTimer = null;
var modelBanner = document.getElementById("modelBanner");
var modelState = "idle";      // idle | loading | ready | failed
var modelLoadStartedAt = 0, modelTimer = null, modelTimeout = null;
var modelFailedShown = false, cpuNoticeShown = false, backendName = "";
var detectIntervalMs = 125;   // ~8 fps cap; 300 on CPU fallback
var idleMsgKey = null;
var loggedCount = 0, pendingCount = -1, pendingSince = 0;
var lastDrawnN = 0, overlayDirty = true;

function toast(msg){
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toastEl.classList.remove("show"); }, 3400);
}
function setIdleMsg(key){
  idleMsgKey = key;
  idleMsg.textContent = key ? t(key) : "";
}
function pad(n){ return (n<10?"0":"") + n; }
function stamp(d){
  return d.getFullYear() + "-" + pad(d.getMonth()+1) + "-" + pad(d.getDate()) + " " +
         pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
}
function clock(d){ return pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds()); }

/* ================= language / font ================= */
function applyLang(){
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  var nodes = document.querySelectorAll("[data-i18n]");
  for (var i=0;i<nodes.length;i++){
    var k = nodes[i].getAttribute("data-i18n");
    if (typeof t(k) === "string") nodes[i].textContent = t(k);
  }
  document.getElementById("langBtn").textContent = lang === "zh" ? "EN" : "中文";
  document.getElementById("helpZh").hidden = lang !== "zh";
  document.getElementById("helpEn").hidden = lang !== "en";
  document.getElementById("photoChip").textContent = t("backToCam");
  document.getElementById("modelBannerTxt").textContent = t("detectionUnavailable");
  document.getElementById("modelRetryBtn").textContent = t("retryShort");
  if (idleMsgKey) idleMsg.textContent = t(idleMsgKey);
  document.getElementById("recordLbl").textContent = recording ? t("stopRec") : t("record");
  updateStatus(); updateCount(shownCount); renderLog(); updateDepthUI();
  overlayDirty = true;
  if (mode === "photo") drawOverlay();
}
document.getElementById("langBtn").addEventListener("click", function(){
  lang = lang === "zh" ? "en" : "zh";
  applyLang();
});
document.getElementById("fontSeg").addEventListener("click", function(e){
  var b = e.target.closest("button"); if (!b) return;
  var fs = b.getAttribute("data-fs");
  document.documentElement.className = fs === "m" ? "" : "fs-" + fs;
  var btns = this.querySelectorAll("button");
  for (var i=0;i<btns.length;i++) btns[i].classList.toggle("on", btns[i] === b);
  resizeOverlay();
});

/* ================= status / count / log ================= */
function updateStatus(){
  var s;
  if (statusKey === "startingCam") s = t("startingCam");
  else if (statusKey === "camError" && mode === "idle") s = t("camError");
  else if (modelState === "loading")
    s = t("loadingModel")(Math.max(0, Math.floor((Date.now() - modelLoadStartedAt) / 1000)));
  else if (modelState === "failed") s = t("modelError");
  else if (mode === "camera") s = t("detecting")(fpsEMA ? Math.round(fpsEMA) : 0);
  else if (mode === "photo") s = t("photoMode");
  else s = t("notStarted");
  statusTxt.textContent = s;
  document.getElementById("statusChip").classList.toggle("loading", modelState === "loading");
  modelBanner.hidden = !(modelState === "failed" && mode !== "idle");
  facingChip.textContent = mode === "photo" ? t("photoMode")
    : (facing === "environment" ? t("rearCam") : t("frontCam"));
}
function updateCount(n){
  shownCount = n;
  countTxt.textContent = t("figures")(n);
  countChip.classList.toggle("found", n > 0);
}
function addLog(kind, count){
  logEntries.push({ time:new Date(), kind:kind, count:count });
  if (logEntries.length > 300) logEntries.shift();
  if (!document.getElementById("logPanel").hidden) renderLog();
}
function logText(e){
  if (e.kind === "appear") return t("logAppear")(e.count);
  if (e.kind === "disappear") return t("logDisappear")(e.count);
  if (e.kind === "cam") return t("logCamStart");
  if (e.kind === "photo") return t("logPhoto");
  if (e.kind === "snap") return t("logSnap");
  if (e.kind === "recStart") return t("logRecStart");
  if (e.kind === "recStop") return t("logRecStop");
  return e.kind;
}
function renderLog(){
  var ul = document.getElementById("logList");
  ul.innerHTML = "";
  logEntries.slice().reverse().forEach(function(e){
    var li = document.createElement("li");
    if (e.kind === "appear") li.className = "found";
    var tm = document.createElement("span"); tm.className = "tm"; tm.textContent = clock(e.time);
    li.appendChild(tm);
    li.appendChild(document.createTextNode(logText(e)));
    ul.appendChild(li);
  });
  document.getElementById("logEmpty").hidden = logEntries.length > 0;
}
document.getElementById("copyLogBtn").addEventListener("click", function(){
  var text = logEntries.map(function(e){ return stamp(e.time) + "  " + logText(e); }).join("\n");
  if (!text){ toast(t("logEmpty")); return; }
  function fallback(){
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch(e){}
    ta.remove();
    toast(ok ? t("logCopied") : t("copyFail"));
  }
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(function(){ toast(t("logCopied")); }, fallback);
  } else fallback();
});
document.getElementById("clearLogBtn").addEventListener("click", function(){
  logEntries = []; renderLog(); toast(t("logCleared"));
});

/* ================= panels ================= */
function togglePanel(id, btnId){
  var p = document.getElementById(id), show = p.hidden;
  ["settingsPanel","logPanel","depthPanel"].forEach(function(x){
    document.getElementById(x).hidden = true;
  });
  ["settingsBtn","logBtn","depthBtn"].forEach(function(x){
    document.getElementById(x).classList.remove("on");
  });
  p.hidden = !show;
  if (show && id === "logPanel") renderLog();
  document.getElementById(btnId).classList.toggle("on", show);
  updateDepthUI();
}
document.getElementById("depthBtn").addEventListener("click", function(){ togglePanel("depthPanel","depthBtn"); });
document.getElementById("settingsBtn").addEventListener("click", function(){ togglePanel("settingsPanel","settingsBtn"); });
document.getElementById("logBtn").addEventListener("click", function(){ togglePanel("logPanel","logBtn"); });
document.getElementById("helpBtn").addEventListener("click", function(){
  document.getElementById("helpWrap").hidden = false;
});
document.getElementById("helpClose").addEventListener("click", function(){
  document.getElementById("helpWrap").hidden = true;
});
document.getElementById("helpWrap").addEventListener("click", function(e){
  if (e.target === this) this.hidden = true;
});

/* ================= filter / settings ================= */
function filterCSS(){
  if (night) return "brightness(" + gain + ") contrast(1.18) grayscale(1)";
  return "brightness(" + gain + ") contrast(1.05) saturate(1.05)";
}
function applyFilter(){
  video.style.filter = filterCSS();
  photoImg.style.filter = filterCSS();
  stage.classList.toggle("night", night);
  document.getElementById("nightBtn").classList.toggle("on", night);
  var sw = document.getElementById("nightSwitch");
  sw.classList.toggle("on", night);
  sw.setAttribute("aria-checked", night ? "true" : "false");
}
function setNight(v){ night = v; applyFilter(); if (mode==="photo") drawOverlay(); }
document.getElementById("nightBtn").addEventListener("click", function(){ setNight(!night); });
document.getElementById("nightSwitch").addEventListener("click", function(){ setNight(!night); });

var sensRange = document.getElementById("sensRange"),
    gainRange = document.getElementById("gainRange");
function syncSliders(){
  document.getElementById("sensOut").textContent = Math.round(sensitivity*100) + "%";
  document.getElementById("gainOut").textContent = gain.toFixed(2) + "×";
}
sensRange.addEventListener("input", function(){
  sensitivity = Number(this.value) / 100; syncSliders();
  if (mode === "photo"){ applyPhotoPoses(); }
});
gainRange.addEventListener("input", function(){
  gain = Number(this.value) / 100; syncSliders(); applyFilter();
});

/* ================= model (async, timed out, never blocks UI) ================= */
var TF_URLS = [
  "https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.17.0/dist/tf.min.js",
  "https://unpkg.com/@tensorflow/tfjs@4.17.0/dist/tf.min.js"
];
var POSE_URLS = [
  "https://cdn.jsdelivr.net/npm/@tensorflow-models/pose-detection@2.1.3/dist/pose-detection.min.js",
  "https://unpkg.com/@tensorflow-models/pose-detection@2.1.3/dist/pose-detection.min.js"
];
var MODEL_TIMEOUT_MS = 20000;
function sleep(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }
function withTimeout(p, ms){
  return Promise.race([p, new Promise(function(_, rej){
    setTimeout(function(){ rej(new Error("timeout")); }, ms);
  })]);
}
function loadScriptOnce(src){
  return new Promise(function(resolve, reject){
    var el = document.createElement("script");
    var done = false;
    var timer = setTimeout(function(){ finish(new Error("script timeout")); }, 12000);
    function finish(err){
      if (done) return;
      done = true;
      clearTimeout(timer);
      if (err){ el.remove(); reject(err); } else resolve();
    }
    el.src = src;
    el.onload = function(){ finish(null); };
    el.onerror = function(){ finish(new Error("script failed")); };
    document.head.appendChild(el);
  });
}
async function loadScriptAny(urls){
  var lastErr = null;
  for (var i = 0; i < urls.length; i++){
    try { await loadScriptOnce(urls[i]); return; }
    catch(e){ lastErr = e; }
  }
  throw lastErr || new Error("script failed");
}
async function loadDetectorInternal(){
  if (!window.tf) await loadScriptAny(TF_URLS);
  if (!window.poseDetection) await loadScriptAny(POSE_URLS);
  var cpu = false;
  try {
    await withTimeout(tf.setBackend("webgl"), 6000);
    await withTimeout(tf.ready(), 6000);
    if (tf.getBackend() !== "webgl") cpu = true;
  } catch(e){ cpu = true; }
  if (cpu){
    try { await withTimeout(tf.setBackend("cpu"), 6000); await tf.ready(); } catch(e){}
    detectIntervalMs = 300;
    if (!cpuNoticeShown){ cpuNoticeShown = true; toast(t("cpuFallback")); }
  }
  var det = await poseDetection.createDetector(poseDetection.SupportedModels.MoveNet, {
    modelType: poseDetection.movenet.modelType.MULTIPOSE_LIGHTNING,
    enableSmoothing: true,
    trackerType: poseDetection.TrackerType.BoundingBox
  });
  detector = det;
  backendName = (tf.getBackend && tf.getBackend()) || "";
  if (backendName === "cpu") detectIntervalMs = 300;
  /* warm up shader compilation now, during the loading state,
     instead of freezing the first live frame */
  try {
    var c = document.createElement("canvas");
    c.width = 256; c.height = 256;
    await withTimeout(det.estimatePoses(c, { maxPoses: 6, flipHorizontal: false }), 8000);
  } catch(e){}
  return det;
}
function startModelTimer(){
  if (modelTimer) return;
  modelTimer = setInterval(function(){
    if (modelState === "loading") updateStatus();
    else { clearInterval(modelTimer); modelTimer = null; }
  }, 500);
}
function clearModelTimers(){
  if (modelTimeout){ clearTimeout(modelTimeout); modelTimeout = null; }
  if (modelTimer){ clearInterval(modelTimer); modelTimer = null; }
}
function showModelFailure(){
  modelFailedShown = true;
  document.getElementById("retryModelBtn").hidden = false;
  if (mode === "idle") setIdleMsg("modelFail");
  else toast(t("detectionUnavailable"));
  updateStatus();
}
function onModelReady(){
  clearModelTimers();
  modelState = "ready";
  document.getElementById("retryModelBtn").hidden = true;
  if (idleMsgKey === "modelFail") setIdleMsg(null);
  if (modelFailedShown){ modelFailedShown = false; toast(t("modelReady")); }
  updateStatus();
  if (mode === "camera") detectLoop();
  if (mode === "photo") runPhotoDetection(photoGen);
}
function onModelError(){
  clearModelTimers();
  detectorPromise = null;
  modelState = "failed";
  showModelFailure();
}
function ensureDetector(){
  if (detector && modelState === "ready") return Promise.resolve(detector);
  if (!detectorPromise){
    modelLoadStartedAt = Date.now();
    detectorPromise = loadDetectorInternal();
    detectorPromise.then(onModelReady, onModelError);
  }
  modelState = "loading";
  if (!modelTimeout){
    /* hard cap on the *waiting* state: after ~20s the UI declares the
       model unavailable (banner + retry, camera keeps working). The load
       itself continues in the background and auto-recovers if it lands. */
    modelTimeout = setTimeout(function(){
      modelTimeout = null;
      if (modelState === "loading"){
        modelState = "failed";
        if (modelTimer){ clearInterval(modelTimer); modelTimer = null; }
        showModelFailure();
      }
    }, MODEL_TIMEOUT_MS);
  }
  startModelTimer();
  updateStatus();
  return detectorPromise;
}
function retryModel(){
  document.getElementById("retryModelBtn").hidden = true;
  if (idleMsgKey === "modelFail") setIdleMsg(null);
  ensureDetector().catch(function(){});
}
document.getElementById("retryModelBtn").addEventListener("click", retryModel);
document.getElementById("modelRetryBtn").addEventListener("click", retryModel);

/* ================= camera ================= */
async function startCamera(){
  statusKey = "startingCam"; updateStatus();
  var portrait = window.innerHeight >= window.innerWidth;
  var newStream;
  try {
    newStream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: { ideal: facing },
        width: { ideal: portrait ? 540 : 960 },
        height: { ideal: portrait ? 960 : 540 },
        frameRate: { ideal: 24, max: 30 }
      },
      audio: false
    });
  } catch(err){
    var key = "camGeneric";
    if (err && (err.name === "NotAllowedError" || err.name === "SecurityError")) key = "camDenied";
    else if (err && (err.name === "NotFoundError" || err.name === "NotReadableError" ||
                     err.name === "OverconstrainedError")) key = "camUnavailable";
    if (mode === "idle"){
      statusKey = "camError";
      setIdleMsg(key);
      idle.hidden = false;
    } else {
      statusKey = "detecting";
    }
    updateStatus();
    toast(t(key));
    return;
  }
  if (stream) stream.getTracks().forEach(function(tr){ tr.stop(); });
  stream = newStream;
  mode = "camera";
  statusKey = "detecting";
  setIdleMsg(null);
  photoImg.style.display = "none";
  document.getElementById("photoChip").hidden = true;
  video.srcObject = stream;
  video.style.display = "block";
  video.classList.toggle("mirror", facing === "user");
  idle.hidden = true;
  stage.classList.add("scanning");
  torchOn = false;
  document.getElementById("torchBtn").classList.remove("on");
  tracks = []; loggedCount = 0; pendingCount = -1; overlayDirty = true;
  updateCount(0);
  addLog("cam");
  clearDepthData();
  kickDepth();
  updateStatus();
  /* preview is live now; the model loads alongside it and detection
     starts whenever it is ready — the UI never waits on the model */
  ensureDetector().then(function(){ detectLoop(); }, function(){});
}
function stopCamera(){
  if (mode === "idle"){ toast(t("needSource")); return; }
  if (recording) stopRecording();
  if (stream){ stream.getTracks().forEach(function(tr){ tr.stop(); }); stream = null; }
  mode = "idle";
  statusKey = "notStarted";
  video.style.display = "none";
  video.srcObject = null;
  photoImg.style.display = "none";
  document.getElementById("photoChip").hidden = true;
  idle.hidden = false;
  stage.classList.remove("scanning");
  torchOn = false;
  document.getElementById("torchBtn").classList.remove("on");
  tracks = []; photoRawPoses = [];
  loggedCount = 0; pendingCount = -1;
  updateCount(0);
  octx.clearRect(0, 0, overlay.width, overlay.height);
  clearDepthData();
  lastDrawnN = 0; overlayDirty = true;
  updateStatus();
  toast(t("stopped"));
}
document.getElementById("startBtn").addEventListener("click", startCamera);
document.getElementById("stopBtn").addEventListener("click", stopCamera);
document.getElementById("switchBtn").addEventListener("click", function(){
  facing = facing === "environment" ? "user" : "environment";
  updateStatus();
  if (mode === "camera" || mode === "photo") startCamera();
});
document.getElementById("photoChip").addEventListener("click", startCamera);

document.getElementById("torchBtn").addEventListener("click", async function(){
  if (mode !== "camera" || !stream){ toast(t("torchNeedCam")); return; }
  var track = stream.getVideoTracks()[0];
  var caps = track && track.getCapabilities ? track.getCapabilities() : {};
  if (!caps.torch){ toast(t("torchUnsupported")); return; }
  try {
    torchOn = !torchOn;
    await track.applyConstraints({ advanced: [{ torch: torchOn }] });
    this.classList.toggle("on", torchOn);
    toast(torchOn ? t("torchOn") : t("torchOff"));
  } catch(e){
    torchOn = false; this.classList.remove("on");
    toast(t("torchUnsupported"));
  }
});

/* ================= photo mode ================= */
var fileInput = document.getElementById("fileInput");
var photoGen = 0, photoRunningGen = -1;
function pickPhoto(){ fileInput.value = ""; fileInput.click(); }
document.getElementById("photoBtn").addEventListener("click", pickPhoto);
document.getElementById("idlePhotoBtn").addEventListener("click", pickPhoto);
fileInput.addEventListener("change", function(){
  var f = this.files && this.files[0];
  if (!f) return;
  var url = URL.createObjectURL(f);
  var img = new Image();
  img.onload = function(){
    if (recording) stopRecording();
    mode = "photo";
    statusKey = "photoMode";
    photoGen++;
    if (stream){ stream.getTracks().forEach(function(tr){ tr.stop(); }); stream = null; }
    video.style.display = "none";
    video.srcObject = null;
    photoImg.src = url;
    photoImg.style.display = "block";
    idle.hidden = true;
    stage.classList.remove("scanning");
    document.getElementById("photoChip").hidden = false;
    tracks = []; photoRawPoses = [];
    loggedCount = 0; pendingCount = -1; overlayDirty = true;
    updateCount(0);
    updateStatus();
    addLog("photo");
    clearDepthData();
    kickDepth();
    runPhotoDetection(photoGen);
  };
  img.onerror = function(){ toast(t("photoFail")); };
  img.src = url;
});
async function runPhotoDetection(gen){
  if (mode !== "photo" || photoRunningGen === gen) return;
  photoRunningGen = gen;
  try {
    var det = await ensureDetector();
    if (gen !== photoGen || mode !== "photo") return;
    var grab = grabPhotoFrame();
    if (!grab) return;
    var poses = await det.estimatePoses(grab.canvas, { maxPoses: 6, flipHorizontal: false });
    if (gen !== photoGen || mode !== "photo") return;
    photoRawPoses = scalePoses(poses, grab.scale);
    applyPhotoPoses(true);
  } catch(e){
    if (modelState === "ready" && gen === photoGen && mode === "photo") toast(t("photoFail"));
  } finally {
    if (photoRunningGen === gen) photoRunningGen = -1;
  }
}
function applyPhotoPoses(announce){
  var now = performance.now();
  tracks = photoRawPoses
    .filter(function(p){ return (p.score || 0) >= sensitivity; })
    .map(function(p){ return { kps: p.keypoints, score: p.score || 0, lastSeen: now, photo: true }; });
  loggedCount = tracks.length;
  updateCount(tracks.length);
  overlayDirty = true;
  drawOverlay();
  if (announce) toast(tracks.length ? t("photoFound")(tracks.length) : t("photoNoFigure"));
}

/* ================= detection loop + smoothing ================= */
/* Inference is throttled hard so the UI thread always gets air:
   input downscaled to <=256px wide, ~8 fps cap (slower on CPU),
   one estimatePoses at a time, a real sleep between runs,
   paused while the page is hidden. */
var detecting = false;
var inferCanvas = document.createElement("canvas");
var inferCtx = inferCanvas.getContext("2d");
var photoCanvas = document.createElement("canvas");
var photoCtx = photoCanvas.getContext("2d");
function grabVideoFrame(){
  var vw = video.videoWidth, vh = video.videoHeight;
  var scale = Math.min(256 / vw, 320 / vh, 1);
  var cw = Math.max(2, Math.round(vw * scale));
  var ch = Math.max(2, Math.round(vh * scale));
  if (inferCanvas.width !== cw || inferCanvas.height !== ch){
    inferCanvas.width = cw; inferCanvas.height = ch;
  }
  inferCtx.drawImage(video, 0, 0, cw, ch);
  return { canvas: inferCanvas, scale: vw / cw };
}
function grabPhotoFrame(){
  var nw = photoImg.naturalWidth, nh = photoImg.naturalHeight;
  if (!nw || !nh) return null;
  var scale = Math.min(1024 / nw, 1024 / nh, 1);
  var cw = Math.max(2, Math.round(nw * scale));
  var ch = Math.max(2, Math.round(nh * scale));
  if (photoCanvas.width !== cw || photoCanvas.height !== ch){
    photoCanvas.width = cw; photoCanvas.height = ch;
  }
  photoCtx.drawImage(photoImg, 0, 0, cw, ch);
  return { canvas: photoCanvas, scale: nw / cw };
}
function scalePoses(poses, scale){
  if (scale === 1) return poses;
  return poses.map(function(p){
    return {
      score: p.score,
      keypoints: p.keypoints.map(function(k){
        return { x: k.x * scale, y: k.y * scale, score: k.score, name: k.name };
      })
    };
  });
}
async function detectLoop(){
  if (detecting) return;
  detecting = true;
  var lastStart = 0;
  while (mode === "camera" && detector && modelState === "ready"){
    if (document.hidden || video.readyState < 2 || !video.videoWidth){
      await sleep(250);
      continue;
    }
    var t0 = performance.now();
    if (lastStart){
      var inst = 1000 / Math.max(1, t0 - lastStart);
      fpsEMA = fpsEMA ? fpsEMA * 0.7 + inst * 0.3 : inst;
    }
    lastStart = t0;
    try {
      var grab = grabVideoFrame();
      var poses = await detector.estimatePoses(grab.canvas, { maxPoses: 6, flipHorizontal: false });
      if (mode === "camera") mergePoses(scalePoses(poses, grab.scale));
    } catch(e){ /* transient frame error: keep going */ }
    var elapsed = performance.now() - t0;
    if (performance.now() - lastDetectAt > 600){
      lastDetectAt = performance.now();
      if (mode === "camera") updateStatus();
    }
    /* cap the rate and keep inference under ~60% duty cycle */
    var wait = Math.max(detectIntervalMs - elapsed, elapsed * 0.6, 40);
    await sleep(wait);
  }
  detecting = false;
}
function centroid(kps){
  var x=0,y=0,n=0;
  kps.forEach(function(k){ if (k.score > 0.15){ x+=k.x; y+=k.y; n++; } });
  return n ? { x:x/n, y:y/n } : null;
}
function mergePoses(poses){
  var now = performance.now();
  var fresh = poses.filter(function(p){ return (p.score || 0) >= sensitivity; });
  var used = {};
  var diag = Math.hypot(video.videoWidth || 640, video.videoHeight || 480);
  fresh.forEach(function(p){
    var c = centroid(p.keypoints);
    var best = -1, bestD = diag * 0.28;
    tracks.forEach(function(tr, i){
      if (used[i]) return;
      var tc = centroid(tr.kps);
      if (!c || !tc) return;
      var d = Math.hypot(c.x - tc.x, c.y - tc.y);
      if (d < bestD){ bestD = d; best = i; }
    });
    if (best >= 0){
      used[best] = true;
      var tr = tracks[best];
      tr.kps = p.keypoints.map(function(k, i){
        var old = tr.kps[i];
        if (!old) return k;
        var a = 0.55;
        return { x: old.x + (k.x - old.x) * a, y: old.y + (k.y - old.y) * a,
                 score: old.score + (k.score - old.score) * a, name: k.name };
      });
      tr.score = tr.score * 0.5 + (p.score || 0) * 0.5;
      tr.lastSeen = now;
    } else {
      tracks.push({ kps: p.keypoints, score: p.score || 0, lastSeen: now });
      used[tracks.length - 1] = true;
    }
  });
  tracks = tracks.filter(function(tr){ return now - tr.lastSeen < 750; });
}

/* ================= drawing ================= */
function resizeOverlay(){
  var r = stage.getBoundingClientRect();
  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  overlay.width = Math.round(r.width * dpr);
  overlay.height = Math.round(r.height * dpr);
  depthCanvas.width = overlay.width;
  depthCanvas.height = overlay.height;
  overlayDirty = true;
  if (mode === "photo") drawOverlay();
}
window.addEventListener("resize", resizeOverlay);

function sourceSize(){
  if (mode === "photo") return { w: photoImg.naturalWidth, h: photoImg.naturalHeight };
  return { w: video.videoWidth, h: video.videoHeight };
}
/* map source px -> target canvas px (cover for camera, contain for photo) */
function makeMapper(tw, th){
  var s = sourceSize();
  if (!s.w || !s.h) return null;
  var scale = mode === "photo" ? Math.min(tw / s.w, th / s.h)
                               : Math.max(tw / s.w, th / s.h);
  var ox = (tw - s.w * scale) / 2, oy = (th - s.h * scale) / 2;
  var mirror = mode === "camera" && facing === "user";
  return function(x, y){
    return { x: mirror ? tw - (ox + x * scale) : ox + x * scale, y: oy + y * scale, scale: scale };
  };
}
var KP = { nose:0, leye:1, reye:2, lear:3, rear:4, lsh:5, rsh:6, lel:7, rel:8,
           lwr:9, rwr:10, lhip:11, rhip:12, lknee:13, rknee:14, lank:15, rank:16 };

function drawFigure(ctx, kps, map, idx, score, alpha, unit){
  var kpThresh = Math.max(0.08, sensitivity * 0.6);
  function P(i){
    var k = kps[i];
    if (!k || k.score < kpThresh) return null;
    return map(k.x, k.y);
  }
  function mid(a, b){ return a && b ? { x:(a.x+b.x)/2, y:(a.y+b.y)/2 } : (a || b); }
  var nose=P(KP.nose), leye=P(KP.leye), reye=P(KP.reye), lear=P(KP.lear), rear=P(KP.rear);
  var lsh=P(KP.lsh), rsh=P(KP.rsh), lel=P(KP.lel), rel=P(KP.rel), lwr=P(KP.lwr), rwr=P(KP.rwr);
  var lhip=P(KP.lhip), rhip=P(KP.rhip), lknee=P(KP.lknee), rknee=P(KP.rknee),
      lank=P(KP.lank), rank=P(KP.rank);
  var neck = mid(lsh, rsh), pelvis = mid(lhip, rhip);
  var headC = nose || mid(leye, reye) || mid(lear, rear) || neck;
  if (!neck && !pelvis && !headC) return;
  var shoulderW = (lsh && rsh) ? Math.hypot(lsh.x-rsh.x, lsh.y-rsh.y) : unit * 60;
  var headR = Math.max(unit*13, Math.min(unit*46, shoulderW * 0.42));

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "#3dff6e";
  ctx.fillStyle = "#3dff6e";
  ctx.lineWidth = Math.max(2, unit * 3.4);
  var baseW = ctx.lineWidth;
  ctx.lineCap = "round"; ctx.lineJoin = "round";

  function line(a, b){
    if (!a || !b) return;
    ctx.strokeStyle = "rgba(61,255,110,.25)";
    ctx.lineWidth = baseW * 2.7;
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    ctx.strokeStyle = "#3dff6e";
    ctx.lineWidth = baseW;
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }
  line(lsh, rsh); line(lhip, rhip);
  line(neck, pelvis);
  if (headC && neck) line({x:headC.x, y:headC.y + headR*0.7}, neck);
  line(lsh, lel); line(lel, lwr);
  line(rsh, rel); line(rel, rwr);
  line(lhip, lknee); line(lknee, lank);
  line(rhip, rknee); line(rknee, rank);
  if (headC){
    ctx.strokeStyle = "rgba(61,255,110,.25)";
    ctx.lineWidth = baseW * 2.7;
    ctx.beginPath(); ctx.arc(headC.x, headC.y, headR, 0, Math.PI*2); ctx.stroke();
    ctx.strokeStyle = "#3dff6e";
    ctx.lineWidth = baseW;
    ctx.beginPath(); ctx.arc(headC.x, headC.y, headR, 0, Math.PI*2); ctx.stroke();
  }
  [neck, pelvis, lsh, rsh, lel, rel, lwr, rwr, lhip, rhip, lknee, rknee, lank, rank]
    .forEach(function(p){
      if (!p) return;
      ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(2.4, unit*4), 0, Math.PI*2); ctx.fill();
    });

  /* label chip */
  var label = t("figureN")(idx + 1) + " · " + Math.round(score * 100) + "%";
  var dist = figureDistance(kps);
  if (dist) label += " · " + t(dist.key) + " " + dist.value.toFixed(2);
  var fs = Math.max(12, unit * 14);
  ctx.font = "700 " + fs + "px -apple-system,'PingFang TC',sans-serif";
  var tw = ctx.measureText(label).width;
  var anchor = headC || neck || pelvis;
  var lx = Math.max(6, Math.min(ctx.canvas.width - tw - 18, anchor.x - tw/2 - 6));
  var ly = Math.max(6, anchor.y - headR - fs - 16);
  ctx.fillStyle = "rgba(2,26,10,.85)";
  ctx.strokeStyle = "rgba(61,255,110,.8)";
  ctx.lineWidth = 1.2;
  var bw = tw + 14, bh = fs + 10;
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(lx, ly, bw, bh, 7); else ctx.rect(lx, ly, bw, bh);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#3dff6e";
  ctx.textBaseline = "middle";
  ctx.fillText(label, lx + 7, ly + bh/2 + 1);
  ctx.restore();
}

function visibleTracks(now){
  if (mode === "photo") return tracks;
  return tracks.filter(function(tr){ return now - tr.lastSeen < 750; });
}
function drawFigures(ctx, tw, th, now){
  var map = makeMapper(tw, th);
  if (!map) return 0;
  var unit = Math.max(0.7, tw / 430);
  var list = visibleTracks(now);
  list.forEach(function(tr, i){
    var age = mode === "photo" ? 0 : now - tr.lastSeen;
    var alpha = age <= 350 ? 1 : Math.max(0.15, 1 - (age - 350) / 400);
    drawFigure(ctx, tr.kps, map, i, tr.score, alpha, unit);
  });
  return list.length;
}
function drawOverlay(){
  var now = performance.now();
  octx.clearRect(0, 0, overlay.width, overlay.height);
  renderDepthLayer();
  overlayDirty = false;
  if (mode === "idle"){ lastDrawnN = 0; return; }
  var n = drawFigures(octx, overlay.width, overlay.height, now);
  lastDrawnN = n;
  if (mode === "camera"){
    if (n !== shownCount) updateCount(n);
    /* log only counts that hold steady, so flicker cannot spam the log/DOM */
    if (n !== loggedCount){
      if (pendingCount !== n){ pendingCount = n; pendingSince = now; }
      else if (now - pendingSince > 600){
        addLog(n > loggedCount ? "appear" : "disappear", n);
        loggedCount = n;
        pendingCount = -1;
      }
    } else pendingCount = -1;
  }
}
var lastOverlayAt = 0;
function renderLoop(now){
  requestAnimationFrame(renderLoop);
  if (mode !== "camera") return;
  if (now - lastOverlayAt < 66) return;          /* ~15 fps overlay */
  if (!overlayDirty && lastDrawnN === 0 && shownCount === 0 &&
      visibleTracks(now).length === 0 &&
      !(depthMode !== "off" && depthData)) return;   /* nothing to draw or expire */
  lastOverlayAt = now;
  drawOverlay();
}
requestAnimationFrame(renderLoop);


/* ================= AI depth overlay (pseudo-LiDAR) =================
   Monocular depth estimation (Depth Anything small via transformers.js)
   in a Web Worker, downloaded ONLY when the user first enables depth.
   It never blocks the UI, camera, or pose detection: inference is
   throttled adaptively (~1-2 fps, slower on slow devices, duty cycle
   capped so pose keeps priority), one call at a time, paused while
   hidden / off / idle. Failure, timeout, or cancel leaves the SLS
   pose camera fully working with a retry. Depth values are RELATIVE
   (bright/hot = nearer in frame), never metres. */
var depthMode = "off";            // off | heat | dots
var depthOpacity = 0.55;
var depthState = "idle";          // idle | loading | ready | failed | cancelled
var depthFailKind = "error";      // error | timeout
var depthErrorMsg = "";           // actual error, shown in the Details line
var depthWanted = false;
var depthWorker = null, depthBusy = false, depthLoopRunning = false;
var depthJobSeq = 0, depthCurrentId = 0, depthResolveFn = null;
var depthWatchdog = null, depthProgress = null, depthLastMs = 0;
var depthData = null;             // {w,h,float:Float32Array,target:Uint8Array,transitioning,heatDirty}
var depthForPhotoGen = -1;
var depthEpoch = 0, depthFrameEpoch = 0, depthFrameMode = "idle";
var photoBlendTimer = null;
var depthHeatCanvas = document.createElement("canvas");
var depthHeatImg = null;
var depthGrabCanvas = document.createElement("canvas");
var depthGrabCtx = depthGrabCanvas.getContext("2d", { willReadFrequently: true });
var DEPTH_LOAD_TIMEOUT_MS = 240000;   // ~25 MB first download, as in 3D Photo Viewer
var DEPTH_RUN_TIMEOUT_MS = 90000;

var DEPTH_LUT = (function(){
  var stops = [[0,20,10,60],[0.25,0,70,200],[0.5,0,200,160],[0.75,255,220,0],[1,255,40,0]];
  var lut = [];
  for (var i = 0; i < 256; i++){
    var v = i / 255, a = stops[0], b = stops[stops.length - 1];
    for (var j = 0; j < stops.length - 1; j++)
      if (v >= stops[j][0] && v <= stops[j+1][0]){ a = stops[j]; b = stops[j+1]; break; }
    var f = (v - a[0]) / Math.max(0.0001, b[0] - a[0]);
    lut.push([Math.round(a[1] + (b[1]-a[1]) * f),
              Math.round(a[2] + (b[2]-a[2]) * f),
              Math.round(a[3] + (b[3]-a[3]) * f)]);
  }
  return lut;
})();

/* Library entry point must be the jsDelivr +esm bundle: the package's
   dist/transformers.web.min.js starts with bare-specifier imports
   ("onnxruntime-common"/"onnxruntime-web") that no browser can resolve
   without an import map, so depth failed instantly. The +esm bundle
   rewrites those to jsDelivr URLs. Single-thread WASM is forced so it
   runs without cross-origin isolation / SharedArrayBuffer. */
var DEPTH_WORKER_SRC = [
"import { pipeline, RawImage, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/+esm';",
"env.allowLocalModels = false;",
"try{ if(env.backends && env.backends.onnx && env.backends.onnx.wasm){",
"  env.backends.onnx.wasm.numThreads = 1;",
"  env.backends.onnx.wasm.proxy = false;",
"} }catch(e){}",
"var estimator = null;",
"self.onmessage = async function(e){",
"  var d = e.data;",
"  try{",
"    if(!estimator){",
"      self.postMessage({type:'status', stage:'loading', id:d.id});",
"      estimator = await pipeline('depth-estimation', 'Xenova/depth-anything-small-hf', {",
"        dtype: 'q8', device: 'wasm',",
"        progress_callback: function(p){",
"          if(p && p.status === 'progress' && typeof p.progress === 'number')",
"            self.postMessage({type:'progress', progress:p.progress, id:d.id});",
"        }",
"      });",
"    }",
"    self.postMessage({type:'status', stage:'running', id:d.id});",
"    var img = new RawImage(new Uint8Array(d.data), d.width, d.height, 3);",
"    var out = await estimator(img);",
"    var depth = out.depth;",
"    var buf = depth.data.buffer.slice(depth.data.byteOffset, depth.data.byteOffset + depth.data.byteLength);",
"    self.postMessage({type:'done', data:buf, width:depth.width, height:depth.height, id:d.id}, [buf]);",
"  }catch(err){",
"    estimator = null;",
"    self.postMessage({type:'error', message:String((err && err.message) || err), id:d.id});",
"  }",
"};"
].join("\n");

function updateDepthUI(){
  var seg = document.getElementById("depthSeg");
  if (!seg) return;
  var btns = seg.querySelectorAll("button");
  for (var i = 0; i < btns.length; i++)
    btns[i].classList.toggle("on", btns[i].getAttribute("data-depth") === depthMode);
  document.getElementById("depthBtn").classList.toggle("on",
    depthMode !== "off" || !document.getElementById("depthPanel").hidden);
  document.getElementById("depthOpacityOut").textContent = Math.round(depthOpacity * 100) + "%";
  var status = document.getElementById("depthStatus");
  if (depthMode === "off") status.textContent = t("depthStatusOff");
  else if (depthState === "loading") status.textContent = t("depthLoading")(depthProgress);
  else if (depthState === "ready") status.textContent = t("depthReady")(depthLastMs);
  else if (depthState === "failed")
    status.textContent = t(depthFailKind === "timeout" ? "depthTimeout" : "depthFailed");
  else if (depthState === "cancelled") status.textContent = t("depthCancelled");
  else status.textContent = t("depthLoading")(null);
  var details = document.getElementById("depthDetails");
  if (details){
    var showDetails = depthMode !== "off" && depthState === "failed" && !!depthErrorMsg;
    details.hidden = !showDetails;
    if (showDetails) details.textContent = t("depthDetails")(depthErrorMsg);
  }
  document.getElementById("depthCancelBtn").hidden =
    !(depthMode !== "off" && depthState === "loading");
  document.getElementById("depthRetryBtn").hidden =
    !(depthMode !== "off" && (depthState === "failed" || depthState === "cancelled"));
  var chip = document.getElementById("depthChip");
  var showChip = depthMode !== "off" &&
    (depthState === "loading" || depthState === "ready" || depthState === "failed");
  chip.hidden = !showChip;
  if (showChip){
    chip.textContent = depthState === "loading" ? t("depthChipLoading")(depthProgress)
      : depthState === "ready" ? t("depthChipReady") : t("depthChipFailed");
  }
  document.getElementById("topbar").classList.toggle("depth-on", showChip);
  document.getElementById("depthLegend").hidden = !(depthMode !== "off" && depthData);
}

function clearDepthData(){
  depthEpoch++;            /* any in-flight result is now stale: discard it */
  depthData = null;
  depthForPhotoGen = -1;
  if (depthCanvas.width) dctx.clearRect(0, 0, depthCanvas.width, depthCanvas.height);
  updateDepthUI();
}
function settleDepth(cont){
  if (depthWatchdog){ clearTimeout(depthWatchdog); depthWatchdog = null; }
  depthBusy = false;
  var r = depthResolveFn;
  depthResolveFn = null;
  if (r) r(cont);
}
function terminateDepthWorker(){
  if (depthWorker){ try { depthWorker.terminate(); } catch(e){} depthWorker = null; }
}
function failDepth(kind, detail){
  depthFailKind = kind;
  if (detail) depthErrorMsg = String(detail).slice(0, 300);
  depthWanted = false;
  depthState = "failed";
  depthProgress = null;
  terminateDepthWorker();
  updateDepthUI();
  toast(t(kind === "timeout" ? "depthTimeout" : "depthFailed"));
}
function ensureDepthWorker(){
  if (depthWorker) return true;
  try {
    depthWorker = new Worker(
      URL.createObjectURL(new Blob([DEPTH_WORKER_SRC], { type: "text/javascript" })),
      { type: "module" });
  } catch(e){ depthErrorMsg = String((e && e.message) || e); return false; }
  depthWorker.onmessage = function(e){
    var m = e.data;
    if (!m || m.id !== depthCurrentId) return;
    if (m.type === "progress"){
      var p = Math.max(0, Math.min(100, Math.round(m.progress)));
      if (p !== depthProgress){ depthProgress = p; updateDepthUI(); }
    } else if (m.type === "status"){
      if (m.stage === "loading" && depthState !== "loading"){
        depthState = "loading"; updateDepthUI();
      }
    } else if (m.type === "done"){
      var wasLoading = depthState !== "ready";
      depthState = "ready";
      depthProgress = 100;
      if (depthFrameMode !== "idle" && depthFrameEpoch === depthEpoch) acceptDepth(m);
      updateDepthUI();
      if (wasLoading) toast(t("depthReadyToast"));
      settleDepth(true);
    } else if (m.type === "error"){
      failDepth("error", m.message);
      settleDepth(false);
    }
  };
  depthWorker.onerror = function(e){
    if (!depthBusy && depthState !== "loading") return;
    failDepth("error", (e && e.message) ||
      "worker failed to load (library import, CSP, or network blocked)");
    settleDepth(false);
  };
  return true;
}
function grabDepthFrame(){
  if (mode === "idle"){
    /* dummy frame: enabling depth before starting the camera still
       downloads/loads the model in the worker; result is discarded */
    var rgb = new Uint8Array(64 * 64 * 3);
    for (var i = 0; i < rgb.length; i++) rgb[i] = 128;
    return { data: rgb.buffer, width: 64, height: 64 };
  }
  var src = mode === "photo" ? photoImg : video;
  var sw = mode === "photo" ? photoImg.naturalWidth : video.videoWidth;
  var sh = mode === "photo" ? photoImg.naturalHeight : video.videoHeight;
  if (!sw || !sh) return null;
  var scale = Math.min(1, 256 / Math.max(sw, sh));
  var w = Math.max(2, Math.round(sw * scale));
  var h = Math.max(2, Math.round(sh * scale));
  if (depthGrabCanvas.width !== w || depthGrabCanvas.height !== h){
    depthGrabCanvas.width = w; depthGrabCanvas.height = h;
  }
  depthGrabCtx.drawImage(src, 0, 0, w, h);
  var px = depthGrabCtx.getImageData(0, 0, w, h).data;
  var rgb = new Uint8Array(w * h * 3);
  for (var i = 0; i < w * h; i++){
    rgb[i*3] = px[i*4]; rgb[i*3+1] = px[i*4+1]; rgb[i*3+2] = px[i*4+2];
  }
  return { data: rgb.buffer, width: w, height: h };
}
function runDepthOnce(){
  return new Promise(function(resolve){
    var frame = null;
    try { frame = grabDepthFrame(); } catch(e){ frame = null; }
    if (!frame){ resolve(true); return; }
    if (!ensureDepthWorker()){ failDepth("error"); resolve(false); return; }
    depthCurrentId = ++depthJobSeq;
    depthFrameEpoch = depthEpoch;
    depthFrameMode = mode;
    depthBusy = true;
    depthResolveFn = resolve;
    var timeoutMs = depthState === "ready" ? DEPTH_RUN_TIMEOUT_MS : DEPTH_LOAD_TIMEOUT_MS;
    depthWatchdog = setTimeout(function(){
      depthCurrentId = ++depthJobSeq;   /* ignore any late reply */
      failDepth("timeout", "timed out after " + Math.round(timeoutMs / 1000) + "s");
      settleDepth(false);
    }, timeoutMs);
    try {
      depthWorker.postMessage(
        { id: depthCurrentId, data: frame.data, width: frame.width, height: frame.height },
        [frame.data]);
    } catch(e){
      failDepth("error", String((e && e.message) || e));
      settleDepth(false);
    }
  });
}
async function depthLoop(){
  if (depthLoopRunning) return;
  depthLoopRunning = true;
  while (depthWanted && depthMode !== "off"){
    if (document.hidden){ await sleep(400); continue; }
    if (mode === "idle" && depthState === "ready"){ await sleep(500); continue; }
    if (mode === "photo" && depthData && depthForPhotoGen === photoGen){
      await sleep(500); continue;
    }
    if (mode === "camera" && (video.readyState < 2 || !video.videoWidth)){
      await sleep(300); continue;
    }
    var wasReady = depthState === "ready";
    var t0 = performance.now();
    var cont = await runDepthOnce();
    if (!cont) break;
    var elapsed = performance.now() - t0;
    if (wasReady && depthState === "ready" && mode === "camera"){
      depthLastMs = depthLastMs ? depthLastMs * 0.6 + elapsed * 0.4 : elapsed;
      updateDepthUI();
    }
    if (mode === "photo"){ await sleep(400); continue; }
    /* ~1-2 fps target, but cap duty cycle so pose detection keeps priority */
    var wait = Math.max(700 - elapsed, elapsed * 0.8, 250);
    await sleep(wait);
  }
  depthLoopRunning = false;
}
function kickDepth(){
  if (depthWanted && depthMode !== "off") depthLoop();
}
function startDepth(){
  depthWanted = true;
  depthErrorMsg = "";
  if (depthState !== "ready"){
    depthState = "loading";
    depthProgress = null;
    toast(t("depthStartToast"));
  }
  updateDepthUI();
  depthLoop();
}
function setDepthMode(m){
  if (m === depthMode){ updateDepthUI(); return; }
  var wasOff = depthMode === "off";
  depthMode = m;
  if (m === "off"){
    depthWanted = false;
    if (depthState === "loading"){
      /* turning off mid-download pauses it for real */
      depthCurrentId = ++depthJobSeq;
      terminateDepthWorker();
      depthState = "cancelled";
      depthProgress = null;
      settleDepth(false);
    }
    renderDepthLayer();
  } else if (wasOff || !depthWanted){
    startDepth();
    renderDepthLayer();
  }
  overlayDirty = true;
  updateDepthUI();
  if (mode === "photo") drawOverlay();
}
document.getElementById("depthSeg").addEventListener("click", function(e){
  var b = e.target.closest("button");
  if (b) setDepthMode(b.getAttribute("data-depth"));
});
document.getElementById("depthOpacityRange").addEventListener("input", function(){
  depthOpacity = Number(this.value) / 100;
  updateDepthUI();
  renderDepthLayer();
});
document.getElementById("depthCancelBtn").addEventListener("click", function(){
  depthWanted = false;
  depthCurrentId = ++depthJobSeq;
  terminateDepthWorker();
  depthState = "cancelled";
  depthProgress = null;
  settleDepth(false);
  updateDepthUI();
  toast(t("depthCancelled"));
});
document.getElementById("depthRetryBtn").addEventListener("click", function(){
  startDepth();
});

function acceptDepth(m){
  var data = new Uint8Array(m.data);
  if (!depthData || depthData.w !== m.width || depthData.h !== m.height){
    depthData = { w: m.width, h: m.height,
      float: Float32Array.from(data), target: data,
      transitioning: false, heatDirty: true };
  } else {
    depthData.target = data;
    depthData.transitioning = true;   /* blend in drawDepth: no strobing */
    depthData.heatDirty = true;
  }
  depthForPhotoGen = mode === "photo" ? photoGen : -1;
  overlayDirty = true;
  if (mode === "photo"){
    drawOverlay();
    if (depthData.transitioning && !photoBlendTimer){
      photoBlendTimer = setInterval(function(){
        if (mode !== "photo" || !depthData || !depthData.transitioning){
          clearInterval(photoBlendTimer); photoBlendTimer = null; return;
        }
        drawOverlay();
      }, 66);
    }
  } else renderDepthLayer();
}
function sampleDepth(u, v){
  if (!depthData) return null;
  var x = Math.max(0, Math.min(1, u)) * (depthData.w - 1);
  var y = Math.max(0, Math.min(1, v)) * (depthData.h - 1);
  var x0 = Math.floor(x), y0 = Math.floor(y);
  var x1 = Math.min(depthData.w - 1, x0 + 1), y1 = Math.min(depthData.h - 1, y0 + 1);
  var fx = x - x0, fy = y - y0, f = depthData.float, w = depthData.w;
  var top = f[y0*w+x0] * (1-fx) + f[y0*w+x1] * fx;
  var bot = f[y1*w+x0] * (1-fx) + f[y1*w+x1] * fx;
  return top * (1-fy) + bot * fy;
}
/* relative distance at the torso: 1 = nearest in frame, 0 = farthest.
   Monocular depth is unscaled, so this is never presented as metres. */
function figureDistance(kps){
  if (depthMode === "off" || !depthData) return null;
  var s = sourceSize();
  if (!s.w || !s.h) return null;
  var pts = [KP.lsh, KP.rsh, KP.lhip, KP.rhip, KP.nose], sum = 0, n = 0;
  pts.forEach(function(i){
    var k = kps[i];
    if (!k || k.score <= 0.15) return;
    var v = sampleDepth(k.x / s.w, k.y / s.h);
    if (v != null){ sum += v; n++; }
  });
  if (!n) return null;
  var value = Math.max(0, Math.min(1, sum / n / 255));
  return { value: value,
           key: value >= 0.66 ? "distNear" : value >= 0.38 ? "distMid" : "distFar" };
}
function sourceRect(tw, th){
  var s = sourceSize();
  if (!s.w || !s.h) return null;
  var scale = mode === "photo" ? Math.min(tw / s.w, th / s.h)
                               : Math.max(tw / s.w, th / s.h);
  return { x: (tw - s.w * scale) / 2, y: (th - s.h * scale) / 2,
           w: s.w * scale, h: s.h * scale,
           mirror: mode === "camera" && facing === "user" };
}
function advanceDepthBlend(){
  if (!depthData || !depthData.transitioning) return;
  var f = depthData.float, tg = depthData.target, maxD = 0;
  for (var i = 0; i < f.length; i++){
    var d = tg[i] - f[i];
    f[i] += d * 0.35;
    if (Math.abs(d) > maxD) maxD = Math.abs(d);
  }
  if (maxD < 1.5){ f.set(tg); depthData.transitioning = false; }
  depthData.heatDirty = true;
}
function rebuildHeatCanvas(){
  var w = depthData.w, h = depthData.h;
  if (depthHeatCanvas.width !== w || depthHeatCanvas.height !== h){
    depthHeatCanvas.width = w; depthHeatCanvas.height = h;
    depthHeatImg = null;
  }
  var ctx = depthHeatCanvas.getContext("2d");
  if (!depthHeatImg) depthHeatImg = ctx.createImageData(w, h);
  var px = depthHeatImg.data, f = depthData.float;
  for (var i = 0; i < w * h; i++){
    var c = DEPTH_LUT[Math.max(0, Math.min(255, Math.round(f[i])))];
    px[i*4] = c[0]; px[i*4+1] = c[1]; px[i*4+2] = c[2]; px[i*4+3] = 255;
  }
  ctx.putImageData(depthHeatImg, 0, 0);
  depthData.heatDirty = false;
}
function drawDepth(ctx, tw, th){
  if (depthMode === "off" || !depthData || mode === "idle") return;
  var r = sourceRect(tw, th);
  if (!r) return;
  advanceDepthBlend();
  ctx.save();
  if (depthMode === "heat"){
    if (depthData.heatDirty) rebuildHeatCanvas();
    ctx.globalAlpha = depthOpacity;
    ctx.imageSmoothingEnabled = true;
    if (r.mirror){ ctx.translate(tw, 0); ctx.scale(-1, 1); }
    /* rect is centred, so the flipped destination x equals r.x */
    ctx.drawImage(depthHeatCanvas, r.x, r.y, r.w, r.h);
  } else {
    var unit = Math.max(0.7, tw / 430);
    var spacing = Math.max(11, tw / 28);
    var x0 = Math.max(spacing / 2, r.x + spacing / 2);
    var y0 = Math.max(spacing / 2, r.y + spacing / 2);
    for (var y = y0; y < Math.min(th, r.y + r.h); y += spacing){
      for (var x = x0; x < Math.min(tw, r.x + r.w); x += spacing){
        var u = (x - r.x) / r.w;
        if (r.mirror) u = 1 - u;
        var v = sampleDepth(u, (y - r.y) / r.h);
        if (v == null) continue;
        var tv = v / 255;
        var c = DEPTH_LUT[Math.max(0, Math.min(255, Math.round(v)))];
        ctx.fillStyle = "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," +
          (depthOpacity * (0.25 + 0.75 * tv)).toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(x, y, (0.8 + tv * 2.6) * unit, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}
function renderDepthLayer(){
  if (!depthCanvas.width) return;
  dctx.clearRect(0, 0, depthCanvas.width, depthCanvas.height);
  drawDepth(dctx, depthCanvas.width, depthCanvas.height);
}

/* ================= snapshot / record composite ================= */
function compositeCanvas(w, h, withStamp){
  var c = document.createElement("canvas");
  c.width = w; c.height = h;
  var ctx = c.getContext("2d");
  ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, h);
  var src = mode === "photo" ? photoImg : video;
  var s = sourceSize();
  if (s.w && s.h){
    var scale = mode === "photo" ? Math.min(w/s.w, h/s.h) : Math.max(w/s.w, h/s.h);
    var dw = s.w * scale, dh = s.h * scale;
    ctx.save();
    try { ctx.filter = filterCSS(); } catch(e){}
    if (mode === "camera" && facing === "user"){
      ctx.translate(w, 0); ctx.scale(-1, 1);
    }
    ctx.drawImage(src, (w-dw)/2, (h-dh)/2, dw, dh);
    ctx.restore();
  }
  if (night){
    ctx.fillStyle = "rgba(24,220,90,.20)";
    ctx.fillRect(0, 0, w, h);
  }
  if (night){
    ctx.fillStyle = "rgba(61,255,110,.16)";
    var step = Math.max(18, w / 26);
    for (var x = step/2; x < w; x += step)
      for (var y = step/2; y < h; y += step){
        ctx.beginPath(); ctx.arc(x, y, 1.4, 0, Math.PI*2); ctx.fill();
      }
  }
  drawDepth(ctx, w, h);
  var n = drawFigures(ctx, w, h, performance.now());
  if (withStamp){
    var fs = Math.max(15, w * 0.032);
    ctx.font = "700 " + fs + "px -apple-system,'PingFang TC',sans-serif";
    var text = t("overlay")(n) +
      (depthMode !== "off" && depthData ? "  ·  " + t("depthStamp") : "") +
      "  ·  " + stamp(new Date());
    var tw = ctx.measureText(text).width;
    ctx.fillStyle = "rgba(2,26,10,.82)";
    ctx.fillRect(0, h - fs - 26, Math.min(w, tw + 28), fs + 26);
    ctx.fillStyle = "#3dff6e";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 14, h - (fs + 26)/2 + 1);
  }
  return c;
}
function shareOrDownload(blob, filename, doneMsg){
  var file = null;
  try { file = new File([blob], filename, { type: blob.type }); } catch(e){}
  if (file && navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share){
    navigator.share({ files: [file] }).then(function(){ toast(doneMsg); }, function(err){
      if (err && err.name === "AbortError") toast(t("shareCancelled"));
      else downloadBlob(blob, filename, doneMsg);
    });
  } else {
    downloadBlob(blob, filename, doneMsg);
  }
}
function downloadBlob(blob, filename, doneMsg){
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  toast(doneMsg + " · " + t("downloaded"));
}
function fileStamp(){
  var d = new Date();
  return d.getFullYear() + pad(d.getMonth()+1) + pad(d.getDate()) + "-" +
         pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds());
}
document.getElementById("snapBtn").addEventListener("click", function(){
  if (mode === "idle"){ toast(t("needSource")); return; }
  var r = stage.getBoundingClientRect();
  var w = 1080, h = Math.round(1080 * r.height / r.width);
  h = Math.max(540, Math.min(1920, h));
  var c = compositeCanvas(w, h, true);
  c.toBlob(function(blob){
    if (!blob){ toast(t("snapFail")); return; }
    addLog("snap");
    shareOrDownload(blob, "sls-" + fileStamp() + ".jpg", t("snapSaved"));
  }, "image/jpeg", 0.92);
});

/* recording */
var recording = false, recorder = null, recChunks = [], recCanvas = null,
    recCtx = null, recStartAt = 0, recTimer = null, recRaf = 0;
var recordBtn = document.getElementById("recordBtn");
function recMime(){
  if (!window.MediaRecorder) return null;
  var cands = ["video/mp4", "video/webm;codecs=vp9", "video/webm"];
  for (var i=0;i<cands.length;i++)
    if (MediaRecorder.isTypeSupported(cands[i])) return cands[i];
  return "";
}
recordBtn.addEventListener("click", function(){
  if (recording){ stopRecording(); return; }
  if (mode !== "camera"){ toast(t("recNeedCam")); return; }
  var mime = recMime();
  if (mime === null){ toast(t("recUnsupported")); return; }
  var r = stage.getBoundingClientRect();
  var w = 540, h = Math.round(540 * r.height / r.width);
  h = Math.max(360, Math.min(960, h));
  recCanvas = document.createElement("canvas");
  recCanvas.width = w; recCanvas.height = h;
  recCtx = recCanvas.getContext("2d");
  var streamOut;
  try { streamOut = recCanvas.captureStream(15); }
  catch(e){ toast(t("recUnsupported")); return; }
  recChunks = [];
  try {
    recorder = new MediaRecorder(streamOut,
      mime ? { mimeType: mime, videoBitsPerSecond: 6000000 } : undefined);
  } catch(e){ toast(t("recUnsupported")); return; }
  recorder.ondataavailable = function(e){ if (e.data && e.data.size) recChunks.push(e.data); };
  recorder.onstop = function(){
    var type = (recorder && recorder.mimeType) || mime || "video/webm";
    var ext = type.indexOf("mp4") >= 0 ? "mp4" : "webm";
    var blob = new Blob(recChunks, { type: type });
    if (!blob.size){ toast(t("recFail")); return; }
    shareOrDownload(blob, "sls-" + fileStamp() + "." + ext, t("recSaved"));
  };
  recording = true;
  recStartAt = Date.now();
  recordBtn.classList.add("recording");
  document.getElementById("recordLbl").textContent = t("stopRec");
  document.getElementById("recBadge").hidden = false;
  addLog("recStart");
  toast(t("recStarted"));
  recorder.start(250);
  var lastPaint = 0;
  (function paint(ts){
    if (!recording) return;
    recRaf = requestAnimationFrame(paint);
    if (ts - lastPaint < 66) return;
    lastPaint = ts;
    var frame = compositeCanvas(recCanvas.width, recCanvas.height, true);
    recCtx.drawImage(frame, 0, 0);
  })(0);
  recTimer = setInterval(function(){
    var s = Math.floor((Date.now() - recStartAt) / 1000);
    document.getElementById("recTime").textContent =
      "REC " + pad(Math.floor(s/60)) + ":" + pad(s % 60);
  }, 500);
});
function stopRecording(){
  recording = false;
  cancelAnimationFrame(recRaf);
  clearInterval(recTimer);
  recordBtn.classList.remove("recording");
  document.getElementById("recordLbl").textContent = t("record");
  document.getElementById("recBadge").hidden = true;
  addLog("recStop");
  if (recorder && recorder.state !== "inactive") recorder.stop();
}


/* ================= GitHub version: remembered settings + PWA =================
   The in-Muse version keeps settings session-only; this hosted copy
   remembers language/font/settings in localStorage on this device. */
var PREF_KEY = "sls-camera-prefs-v1";
function savePrefs(){
  try {
    var fs = document.documentElement.className.indexOf("fs-s") >= 0 ? "s"
           : document.documentElement.className.indexOf("fs-l") >= 0 ? "l" : "m";
    localStorage.setItem("dixonary-lang", lang);
    localStorage.setItem("dixonary-font-size", fs);
    localStorage.setItem(PREF_KEY, JSON.stringify({
      lang: lang, fs: fs, night: night, gain: gain,
      sensitivity: sensitivity, depthOpacity: depthOpacity
    }));
  } catch(e){}
}
function restorePrefs(){
  var p = null;
  try { p = JSON.parse(localStorage.getItem(PREF_KEY) || "null"); } catch(e){}
  if (!p || typeof p !== "object") p = {};
  var sharedLang = null, sharedFs = null;
  try {
    sharedLang = localStorage.getItem("dixonary-lang");
    sharedFs = localStorage.getItem("dixonary-font-size");
  } catch(e){}
  if (sharedLang === "en" || sharedLang === "zh") lang = sharedLang;
  else if (p.lang === "en" || p.lang === "zh") lang = p.lang;
  try { localStorage.setItem("dixonary-lang", lang); } catch(e){}
  if (typeof p.night === "boolean") night = p.night;
  if (typeof p.gain === "number") gain = Math.min(2.4, Math.max(0.6, p.gain));
  if (typeof p.sensitivity === "number") sensitivity = Math.min(0.6, Math.max(0.05, p.sensitivity));
  if (typeof p.depthOpacity === "number") depthOpacity = Math.min(0.9, Math.max(0.1, p.depthOpacity));
  sensRange.value = Math.round(sensitivity * 100);
  gainRange.value = Math.round(gain * 100);
  document.getElementById("depthOpacityRange").value = Math.round(depthOpacity * 100);
  var resolvedFs = (sharedFs === "s" || sharedFs === "m" || sharedFs === "l") ? sharedFs
    : ((p.fs === "s" || p.fs === "m" || p.fs === "l") ? p.fs : "m");
  try { localStorage.setItem("dixonary-font-size", resolvedFs); } catch(e){}
  document.documentElement.className = resolvedFs === "m" ? "" : "fs-" + resolvedFs;
  var btns = document.getElementById("fontSeg").querySelectorAll("button");
  for (var i = 0; i < btns.length; i++)
    btns[i].classList.toggle("on", btns[i].getAttribute("data-fs") === resolvedFs);
}
restorePrefs();
["langBtn","fontSeg","nightBtn","nightSwitch"].forEach(function(id){
  document.getElementById(id).addEventListener("click", function(){ setTimeout(savePrefs, 0); });
});
[sensRange, gainRange, document.getElementById("depthOpacityRange")].forEach(function(el){
  el.addEventListener("input", savePrefs);
});
if ("serviceWorker" in navigator && /(^|\.)github\.io$/.test(location.hostname)){
  navigator.serviceWorker.register("sw.js").catch(function(){});
}

/* ================= init ================= */
syncSliders();
applyFilter();
applyLang();
resizeOverlay();
/* load the model after first paint so the UI is interactive immediately;
   status chip shows progress, failure shows retry — neither blocks taps */
setTimeout(function(){ ensureDetector().catch(function(){}); }, 400);
})();
