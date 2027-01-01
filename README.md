# SLS Camera

**▶ 開啟 App / Open the app: https://dixonary-muse.github.io/sls-camera/**

GhostTube 式 SLS 相機：用裝置上即時運行的 AI 人體姿勢偵測（MoveNet 多人版），喺人形身上畫出經典綠色骨架火柴人，另加 AI 深度疊加（熱力圖／點陣），模擬 LiDAR 點雲效果。唔使安裝，手機瀏覽器直接開就用得；亦可以安裝做 PWA。

A GhostTube-style SLS camera: on-device AI pose detection (MoveNet MultiPose) draws classic green stick-figure skeletons over human shapes, with an AI depth overlay (heatmap / dot grid) for a pseudo-LiDAR point-cloud look. No installation needed — just open it in your phone browser; it can also be installed as a PWA.

## 功能 · Features

- **即時骨架偵測**：最多同時 6 個身影，每個有信心度 %；真人、雕像、掛住衫嘅衣架、形狀似人嘅家具都可能觸發骨架——正如真 SLS 相機一樣
- **夜視模式**：綠色低光增益畫面（增益可調），亦可切回正常彩色
- **靈敏度滑桿**：調低靈敏度門檻，物件上更容易出現骨架
- **AI 深度疊加**：關／熱力圖／點陣三種模式，不透明度可調；每個骨架標示相對遠近（近／中／遠 + 0–1 相對值）
- **影相／錄影**：連骨架、深度疊加同時間戳一齊儲存／分享
- **工作階段紀錄**：身影出現／消失都有時間戳，可複製
- **前／後鏡頭切換**、**電筒**（裝置／瀏覽器支援先有，唔支援會講明）、**相片測試模式**（揀一張相做偵測，唔上載）
- **中英文介面**（預設中文）、**字體大小**小／中／大、**使用說明**；語言同字體選擇同其他 Dixonary GitHub 小工具共用，其他設定記喺呢部裝置
- **PWA**：可安裝到主畫面，App 外殼離線可開（AI 模型需要網絡下載，見下）

- **Live skeleton detection**: up to 6 figures at once, each with a confidence %; people, statues, coat stands with clothes and people-shaped furniture can all trigger a skeleton — exactly like a real SLS camera
- **Night-vision mode**: green low-light gain view (adjustable gain), or normal colour
- **Sensitivity slider**: lower the threshold and objects start growing skeletons
- **AI depth overlay**: Off / Heatmap / Dot-grid modes with opacity control; each skeleton is labelled with relative distance (Near/Mid/Far + a 0–1 relative value)
- **Snapshot / video recording**: saved/shared with skeletons, depth overlay and timestamp burned in
- **Session log**: timestamped appear/disappear entries, copyable
- **Front/rear camera switch**, **torch** (only where the device/browser supports it, and it says so when it doesn't), **photo-test mode** (run detection on a picked photo, never uploaded)
- **Chinese/English UI** (Chinese by default), **font size** small/medium/large, **Help guide**; language and font-size choices shared with the other Dixonary GitHub mini apps; other settings remembered on this device
- **PWA**: installable to the home screen; the app shell opens offline (AI models need a connection to download, see below)

## 使用 · How to use

1. 開啟連結，允許相機權限，將鏡頭指向一個人（或者任何人形物件）
2. 等骨架偵測模型載入（頂部狀態會顯示進度）；期間相機同所有按鈕照常可用
3. 撳「深度」揀熱力圖或點陣——第一次開啟會下載深度模型，期間骨架偵測不受影響
4. 掃描房間、調靈敏度，影相或錄影留低畫面

1. Open the link, allow camera access, and point the camera at a person (or anything people-shaped)
2. Wait for the skeleton model to load (progress shows in the top status bar); the camera and all controls keep working meanwhile
3. Tap **Depth** and choose Heatmap or Dot grid — the depth model downloads on first enable while skeleton detection keeps running
4. Sweep the room, adjust sensitivity, and snapshot or record what you find

## 誠實限制 · Honest limits

- **網頁 App 用唔到 iPhone 嘅 LiDAR、紅外線點陣投射器或雙鏡頭深度資料**——瀏覽器冇呢啲 API（WebAssembly 都幫唔到，佢同 JavaScript 用同一套 API）。呢度用嘅係相機畫面 + 裝置上 AI 姿勢偵測
- **AI 深度係估算，唔係量度**：由單張畫面估計相對遠近，骨架上嘅數字係相對值（1 = 畫面中最前），**唔係米數**
- **需要少少光**：太暗 AI 睇唔到人形，骨架就唔會出現；夜視增益幫到少少，但唔係真紅外線夜視
- **模型下載**：骨架模型開啟時自動下載；深度模型約 25 MB，只喺第一次開啟深度時先下載（建議 Wi-Fi），可以取消或重試，失敗唔會影響骨架偵測
- **私隱**：相機畫面同相片只喺你部裝置處理，唔會上載；網絡只用嚟下載 AI 程式庫同模型（jsDelivr/unpkg、TFHub/Kaggle、Hugging Face）
- 骨架出現喺物件上係模型將人形圖案配對成功，屬 SLS 相機嘅正常行為（誤報），唔係超自然證據

- **A web app cannot use the iPhone's LiDAR, infrared dot projector, or dual-lens depth data** — browsers expose no such API (WebAssembly doesn't help; it gets the same APIs as JavaScript). This app uses the camera feed plus on-device AI pose detection instead
- **AI depth is an estimate, not a measurement**: relative distance guessed from a single image; the number on each skeleton is a relative value (1 = nearest in frame), **not metres**
- **Some light is required**: in near-darkness the AI can't see human shapes and no skeleton appears; night-vision gain helps a little but is not true infrared night vision
- **Model downloads**: the skeleton model downloads automatically on open; the depth model is ~25 MB and downloads only when you first enable depth (Wi-Fi recommended), with cancel/retry — failure never breaks skeleton detection
- **Privacy**: camera frames and photos are processed only on your device and never uploaded; the network is used only to download AI libraries and models (jsDelivr/unpkg, TFHub/Kaggle, Hugging Face)
- Skeletons appearing on objects are the model matching a people-like pattern — normal SLS-camera behaviour (false positives), not evidence of anything paranormal

## 檔案結構 · File structure

- `main` 分支：GitHub Pages 發佈嘅 minified 版本（`index.html` + `assets/` + `manifest.webmanifest` + `sw.js`）
- `source` 分支：可讀源碼，同一結構
- 兩邊都有呢份 README；更新時兩邊同步（assets 先上，`index.html` 最後）

- `main` branch: the minified build GitHub Pages publishes (`index.html` + `assets/` + `manifest.webmanifest` + `sw.js`)
- `source` branch: readable source code, same layout
- This README lives on both branches; updates keep both in sync (assets first, `index.html` last)
