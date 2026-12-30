// SafeMask Studio v1.1 — 100% Offline ID Watermark, Pixel-Burn Redactor, Flattened PDF Export, Live Pro Preview & Universal $9 Key
const ACCEPTED_PRODUCT_IDS = ["VwQe7LOCESoxP35LSu0eTg==", "uQUS4_ev5MjzhP3QrKJ0WQ=="];
const PRO_STORAGE_KEY = "sm_pro";
const LANG_STORAGE_KEY = "sm_lang";

const I18N = {
  en: {
    pageTitle: "SafeMask Studio — Offline ID Watermark, Redactor & EXIF Scrubber",
    offlineBadge: "0 KB Uploaded · Works Offline",
    haveKey: "Have a Pro Key?",
    unlockPro: "Unlock Pro — $9 Lifetime",
    input: "1. Load Image (Local Only)",
    dropHint: "Drop image, paste (Ctrl+V), or click to pick",
    dropSub: "JPG / PNG / WebP · Multiple files for Batch (Pro)",
    demoId: "Demo ID Card",
    demoCode: "Demo API Screenshot",
    audit: "Privacy & EXIF Audit",
    auditClean: "CLEAN",
    auditFound: "STRIPPED ON EXPORT",
    auditNoExif: "No EXIF/GPS metadata found. Re-encoding still strips any hidden comments or color profiles.",
    auditReady: "Load any photo to inspect hidden camera, timestamp & GPS metadata.",
    tool: "2. Pixel-Burn Redaction Tool",
    undo: "Undo",
    clear: "Clear",
    tMosaic: "Mosaic",
    tBlackout: "Blackout",
    tBlur: "Blur",
    tBox: "Box",
    strength: "Strength",
    enableWm: "3. Anti-Misuse Watermark",
    opacity: "Opacity",
    size: "Size",
    angle: "Angle",
    color: "Color",
    dateStamp: "Append today's date (YYYY-MM-DD)",
    proExtras: '4. Pro Extras <span class="pro-pill">PRO</span>',
    tiled: "Dense anti-AI tiled grid watermark",
    frame: "Clean screenshot frame for sharing",
    resize: "Output Max Width",
    batch: "Batch Queue",
    exportAll: "Export All",
    canvasHint: "Drag on the image to permanently redact sensitive areas",
    dlPng: "Download Clean PNG",
    dlJpg: "Download JPG",
    copyImg: "Copy Image",
    exportPdf: "Export Flattened PDF",
    zeroWm: "No branding watermark added — your files stay 100% clean.",
    modalTitle: "Unlock All-Access Pro ($9 Lifetime)",
    modalDesc: "One-time $9 payment (vs $240/yr cloud SaaS). Unlocks BOTH SafeMask Pro AND QuickInvoice Pro forever — even in Airplane Mode.",
    perks: [
      "✓ Dense anti-AI tiled watermark grid (prevents cropping/removal)",
      "✓ Batch queue: watermark, resize & strip EXIF/GPS from multiple images",
      "✓ Clean gradient screenshot frame export for X, blogs & bug reports",
      "✓ BONUS: Same key unlocks QuickInvoice Pro (4-lang PDF + CSV export)",
    ],
    proPreviewText: "Previewing Pro feature — unlock clean export + batch EXIF + QuickInvoice Pro for $9 once.",
    backToFree: "Back to Free",
    previewExportGate: "You're previewing a Pro option (tiled watermark / frame / resize). Unlock for $9 once (also unlocks QuickInvoice Pro), or switch back to Free.",
    licenseKey: "Gumroad License Key",
    activate: "Activate Pro",
    getKey: "Get License Key ($9)",
    footer: '100% offline, zero external scripts, zero uploads — turn off Wi-Fi to verify. · <a href="offline-exif-remover.html">Offline EXIF &amp; GPS Guide</a> · <a href="https://cwshuai.github.io/" target="_blank" rel="noopener">All Free Tools</a> · <a href="https://cwshuai.github.io/quickinvoice-studio/" target="_blank" rel="noopener">QuickInvoice Studio</a>',
    wmPresets: [
      { label: "Rental Only", text: "FOR RENTAL APPLICATION ONLY" },
      { label: "Verification Only", text: "FOR VERIFICATION ONLY — DO NOT COPY" },
      { label: "Confidential", text: "CONFIDENTIAL — INTERNAL USE ONLY" },
    ],
    toastSaved: "✓ Exported clean image (EXIF/GPS stripped)!",
    toastCopied: "✓ Clean image copied to clipboard!",
    toastCopyFail: "Clipboard blocked — use Download PNG.",
    toastPasted: "✓ Image pasted locally (0 KB uploaded)!",
  },
  zh: {
    pageTitle: "SafeMask Studio — 断网可用证件防盗用水印 / 打码 / EXIF 抹除",
    offlineBadge: "0 KB 上传 · 断网/飞行模式可用",
    haveKey: "输入 Pro 激活码",
    unlockPro: "解锁 Pro — $9 买断",
    input: "1. 导入图片（纯本地处理）",
    dropHint: "拖拽图片、Ctrl+V 直接粘贴，或点击选择",
    dropSub: "支持 JPG / PNG / WebP · 多选即开批量队列（Pro）",
    demoId: "示例证件照",
    demoCode: "示例密钥截图",
    audit: "隐私与 EXIF 体检",
    auditClean: "已干净",
    auditFound: "导出时自动抹除",
    auditNoExif: "未检测到 EXIF/GPS 信息，导出重编码仍会清除潜在注释与追踪头。",
    auditReady: "导入任意照片，自动检测隐藏的相机型号、拍摄时间与 GPS 定位。",
    tool: "2. 不可逆像素级打码",
    undo: "撤销",
    clear: "清空",
    tMosaic: "马赛克",
    tBlackout: "实心涂黑",
    tBlur: "模糊",
    tBox: "高亮框",
    strength: "强度",
    enableWm: "3. 证件防盗用水印",
    opacity: "透明度",
    size: "字号",
    angle: "角度",
    color: "颜色",
    dateStamp: "自动附带今日日期 (YYYY-MM-DD)",
    proExtras: '4. Pro 增强 <span class="pro-pill">PRO</span>',
    tiled: "防 AI 裁剪/擦除 · 满屏斜向平铺水印",
    frame: "纯净圆角渐变边框（适合发 X/技术分享）",
    resize: "导出最大宽度",
    batch: "批量队列",
    exportAll: "全部导出",
    canvasHint: "在右侧图片上按住拖动，永久烧录打码敏感区域",
    dlPng: "导出无痕 PNG",
    dlJpg: "导出 JPG",
    copyImg: "复制图片",
    exportPdf: "导出安全 PDF",
    zeroWm: "免费版不加任何工具品牌水印，保护你的证件与截图。",
    modalTitle: "解锁全站通用 Pro（$9 终身买断）",
    modalDesc: "一次付费 $9（对比云端 SaaS $240/年）。同一个激活码同时永久解锁 SafeMask Pro 与 QuickInvoice Pro，断网可用。",
    perks: [
      "✓ 满屏斜向高密度防盗用水印（防裁剪、防一键去水印）",
      "✓ 批量队列：多张证件/照片一键水印、缩放并抹除 EXIF/GPS",
      "✓ 干净圆角渐变外框，方便把打码后的代码/收入图发 X",
      "✓ 附赠：同码解锁 QuickInvoice Pro（无限历史 + 报税 CSV + 4 模板）",
    ],
    proPreviewText: "正在实时预览 Pro 效果 — $9 一次买断解锁导出 + 批量去 EXIF（同码解锁 QuickInvoice Pro）",
    backToFree: "切回免费版",
    previewExportGate: "当前使用了 Pro 选项预览（平铺水印 / 边框 / 缩放）。$9 一次买断解锁导出，也可切回免费版无痕导出。",
    licenseKey: "输入 Gumroad 授权密钥",
    activate: "立即激活 Pro",
    getKey: "获取授权密钥 ($9)",
    footer: '100% 离线本地运行，零外部脚本、零上传——可关 Wi-Fi 自测。 · <a href="offline-exif-remover.html">离线去 EXIF 指南</a> · <a href="https://cwshuai.github.io/" target="_blank" rel="noopener">全部工具</a> · <a href="https://cwshuai.github.io/quickinvoice-studio/" target="_blank" rel="noopener">QuickInvoice Studio</a>',
    wmPresets: [
      { label: "租房专用", text: "仅供租房实名验证使用，他用无效" },
      { label: "入职办理", text: "仅供入职办理使用，复印无效" },
      { label: "银行/签证", text: "仅供银行/签证核验，禁止转用" },
    ],
    toastSaved: "✓ 已导出干净图片（EXIF/GPS 已彻底抹除）！",
    toastCopied: "✓ 已复制无痕图片到剪贴板！",
    toastCopyFail: "剪贴板受限，请直接点击导出 PNG。",
    toastPasted: "✓ 已在本地粘贴图片（0 KB 上传）！",
  },
  ja: {
    pageTitle: "SafeMask Studio — オフライン本人確認透かし・黒塗り・EXIF削除",
    offlineBadge: "送信 0 KB · オフライン動作",
    haveKey: "Proキー入力",
    unlockPro: "Pro解除 — $9 買い切り",
    input: "1. 画像を読み込む（ローカル完結）",
    dropHint: "ドロップ / Ctrl+V 貼り付け / クリック選択",
    dropSub: "JPG / PNG / WebP · 複数選択で一括処理（Pro）",
    demoId: "サンプル身分証",
    demoCode: "サンプル画面",
    audit: "プライバシー / EXIF診断",
    auditClean: "検出なし",
    auditFound: "保存時に自動削除",
    auditNoExif: "EXIF/GPS情報は見つかりませんでした。再エンコードで安全に保存します。",
    auditReady: "写真を読み込むとカメラ・撮影日時・GPS位置情報を自動検査します。",
    tool: "2. 不可逆ピクセル編集ツール",
    undo: "戻す",
    clear: "消去",
    tMosaic: "モザイク",
    tBlackout: "黒塗り",
    tBlur: "ぼかし",
    tBox: "枠線",
    strength: "強さ",
    enableWm: "3. 不正利用防止透かし",
    opacity: "透明度",
    size: "サイズ",
    angle: "角度",
    color: "色",
    dateStamp: "今日の日付を付与 (YYYY-MM-DD)",
    proExtras: '4. Pro機能 <span class="pro-pill">PRO</span>',
    tiled: "切り抜き・AI除去対策の全面タイル透かし",
    frame: "SNS共有向けクリーンフレーム",
    resize: "出力最大幅",
    batch: "一括処理",
    exportAll: "すべて保存",
    canvasHint: "画像上をドラッグして機密部分を完全に塗りつぶします",
    dlPng: "クリーンPNG保存",
    dlJpg: "JPG保存",
    copyImg: "画像コピー",
    exportPdf: "安全PDF出力",
    zeroWm: "当ツールのロゴ透かしは一切入りません。",
    modalTitle: "全ツール共通 Pro 解除（$9 買い切り）",
    modalDesc: "一度きりの$9購入。同一キーで SafeMask Pro と QuickInvoice Pro の両方を永久解除。",
    perks: [
      "✓ 全面タイル透かしで切り抜き・悪用を防止",
      "✓ 複数画像の一括透かし・リサイズ & EXIF/GPS削除",
      "✓ X・ブログ共有向けの洗練されたフレーム書き出し",
      "✓ 特典：QuickInvoice Pro（無制限保存＆CSV出力）も同時解除",
    ],
    proPreviewText: "Pro機能をプレビュー中 — $9買い切りで解除（QuickInvoice Proも同時解除）",
    backToFree: "無料版に戻す",
    previewExportGate: "Proオプションをプレビュー中です。$9買い切りで解除、または無料設定に戻して出力できます。",
    licenseKey: "Gumroad ライセンスキー",
    activate: "Proを有効化",
    getKey: "キーを購入 ($9)",
    footer: '100%オフライン・送信ゼロ。Wi-Fiを切っても動作します。 · <a href="offline-exif-remover.html">EXIF削除ガイド</a> · <a href="https://cwshuai.github.io/" target="_blank" rel="noopener">ツール一覧</a>',
    wmPresets: [
      { label: "本人確認専用", text: "本人確認専用・他目的転用禁止" },
      { label: "賃貸手続き", text: "賃貸契約手続き専用・複製厳禁" },
    ],
    toastSaved: "✓ クリーン画像を保存しました（EXIF削除済）！",
    toastCopied: "✓ 画像をコピーしました！",
    toastCopyFail: "コピーに失敗しました。PNG保存をご利用ください。",
    toastPasted: "✓ 画像をローカル貼り付けしました！",
  },
  es: {
    pageTitle: "SafeMask Studio — Marca de agua, censura y borrado EXIF offline",
    offlineBadge: "0 KB Subidos · Funciona Offline",
    haveKey: "¿Clave Pro?",
    unlockPro: "Pro — $9 Único",
    input: "1. Cargar imagen (solo local)",
    dropHint: "Arrastra, pega (Ctrl+V) o haz clic",
    dropSub: "JPG / PNG / WebP · Selección múltiple (Pro)",
    demoId: "ID de ejemplo",
    demoCode: "Captura de API",
    audit: "Auditoría EXIF y privacidad",
    auditClean: "LIMPIO",
    auditFound: "SE ELIMINA AL EXPORTAR",
    auditNoExif: "Sin metadatos EXIF/GPS detectados. Se re-codifica limpio al exportar.",
    auditReady: "Carga una foto para detectar cámara, fecha y GPS ocultos.",
    tool: "2. Censura irreversible en píxeles",
    undo: "Deshacer",
    clear: "Limpiar",
    tMosaic: "Mosaico",
    tBlackout: "Negro",
    tBlur: "Difuminar",
    tBox: "Recuadro",
    strength: "Nivel",
    enableWm: "3. Marca de agua anti-uso indebido",
    opacity: "Opacidad",
    size: "Tamaño",
    angle: "Ángulo",
    color: "Color",
    dateStamp: "Añadir fecha de hoy (YYYY-MM-DD)",
    proExtras: '4. Extras Pro <span class="pro-pill">PRO</span>',
    tiled: "Cuadrícula repetida anti-IA / recorte",
    frame: "Marco limpio para compartir capturas",
    resize: "Ancho máximo",
    batch: "Cola por lotes",
    exportAll: "Exportar todo",
    canvasHint: "Arrastra sobre la imagen para ocultar datos permanentemente",
    dlPng: "Descargar PNG limpio",
    dlJpg: "Descargar JPG",
    copyImg: "Copiar imagen",
    exportPdf: "Exportar PDF plano",
    zeroWm: "Sin marcas de agua propias — tus archivos salen limpios.",
    modalTitle: "Desbloquea Pro Todo-en-Uno ($9 Único)",
    modalDesc: "Pago único de $9. La misma clave desbloquea SafeMask Pro y QuickInvoice Pro offline.",
    perks: [
      "✓ Marca de agua repetida en cuadrícula anti-recorte",
      "✓ Procesamiento por lotes con redimensionado y borrado EXIF/GPS",
      "✓ Marco elegante para capturas técnicas en X y blogs",
      "✓ EXTRA: Incluye QuickInvoice Pro (historial ilimitado + CSV)",
    ],
    proPreviewText: "Vista previa Pro — desbloquea por $9 único (incluye QuickInvoice Pro).",
    backToFree: "Volver a Gratis",
    previewExportGate: "Estás previsualizando una opción Pro. Desbloquéala por $9 único o vuelve a Gratis.",
    licenseKey: "Clave de licencia Gumroad",
    activate: "Activar Pro",
    getKey: "Obtener clave ($9)",
    footer: '100% offline y privado — apaga el Wi-Fi para comprobarlo. · <a href="offline-exif-remover.html">Guía EXIF offline</a> · <a href="https://cwshuai.github.io/" target="_blank" rel="noopener">Todas las herramientas</a>',
    wmPresets: [
      { label: "Solo verificación", text: "SOLO PARA VERIFICACIÓN DE IDENTIDAD" },
      { label: "Solo alquiler", text: "USO EXCLUSIVO PARA ALQUILER" },
    ],
    toastSaved: "✓ Imagen limpia descargada (EXIF eliminado).",
    toastCopied: "✓ Imagen copiada al portapapeles.",
    toastCopyFail: "Portapapeles bloqueado — usa Descargar PNG.",
    toastPasted: "✓ Imagen pegada localmente.",
  },
};

// Pure-JS binary JPEG APP1 / TIFF EXIF parser (zero dependencies, works offline)
function readAscii(view, offset, len) {
  let out = "";
  for (let i = 0; i < len && offset + i < view.byteLength; i++) {
    const c = view.getUint8(offset + i);
    if (c === 0) break;
    out += String.fromCharCode(c);
  }
  return out.trim();
}

function parseJpegExif(arrayBuffer) {
  const result = { hasExif: false, make: "", model: "", dateTime: "", software: "", hasGps: false, tagCount: 0 };
  if (!arrayBuffer || arrayBuffer.byteLength < 12) return result;
  const view = new DataView(arrayBuffer);
  if (view.getUint16(0, false) !== 0xffd8) return result; // Not JPEG

  let offset = 2;
  while (offset + 4 < view.byteLength) {
    const marker = view.getUint16(offset, false);
    if (marker === 0xffda || marker === 0xffd9) break;
    const segLen = view.getUint16(offset + 2, false);
    if (segLen < 2) break;

    if (marker === 0xffe1 && offset + 10 < view.byteLength) {
      const id = readAscii(view, offset + 4, 6);
      if (id === "Exif") {
        result.hasExif = true;
        const tiffStart = offset + 10;
        if (tiffStart + 8 <= view.byteLength) {
          const endian = view.getUint16(tiffStart, false);
          const little = endian === 0x4949;
          if (little || endian === 0x4d4d) {
            const firstIfd = view.getUint32(tiffStart + 4, little);
            const ifdPos = tiffStart + firstIfd;
            if (ifdPos + 2 <= view.byteLength) {
              const entries = view.getUint16(ifdPos, little);
              result.tagCount = entries;
              for (let i = 0; i < entries; i++) {
                const ent = ifdPos + 2 + i * 12;
                if (ent + 12 > view.byteLength) break;
                const tag = view.getUint16(ent, little);
                const count = view.getUint32(ent + 4, little);
                const valOff = view.getUint32(ent + 8, little);
                if (tag === 0x8825) result.hasGps = true; // GPSInfo IFD pointer
                if (tag === 0x010f || tag === 0x0110 || tag === 0x0131 || tag === 0x0132) {
                  const strPos = count <= 4 ? ent + 8 : tiffStart + valOff;
                  const val = readAscii(view, strPos, count);
                  if (tag === 0x010f) result.make = val;
                  if (tag === 0x0110) result.model = val;
                  if (tag === 0x0131) result.software = val;
                  if (tag === 0x0132) result.dateTime = val;
                }
              }
            }
          }
        }
        break;
      }
    }
    offset += 2 + segLen;
  }
  return result;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { parseJpegExif };
}

if (typeof document !== "undefined") {
  const $ = (id) => document.getElementById(id);

  function detectLang() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && I18N[saved]) return saved;
    } catch {}
    const nav = (navigator.language || "en").toLowerCase();
    if (nav.startsWith("zh")) return "zh";
    if (nav.startsWith("ja")) return "ja";
    if (nav.startsWith("es")) return "es";
    return "en";
  }

  const state = {
    lang: detectLang(),
    isPro: localStorage.getItem(PRO_STORAGE_KEY) === "1" || localStorage.getItem("qi_pro") === "1",
    tool: "mosaic",
    sourceCanvas: document.createElement("canvas"),
    sourceName: "safemask-demo",
    marks: [],
    drawing: false,
    startPt: null,
    curPt: null,
    auditInfo: null,
    batch: [],
    activeBatchIdx: 0,
  };

  const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k];
  let toastTimer = null;

  function showToast(msg) {
    $("statusToast").textContent = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { if ($("statusToast").textContent === msg) $("statusToast").textContent = ""; }, 2600);
  }

  function openModal() { $("licenseMsg").textContent = ""; $("licenseModal").classList.remove("hidden"); }
  function closeModal() { $("licenseModal").classList.add("hidden"); }

  function renderPresets() {
    const wrap = $("wmPresets");
    wrap.innerHTML = "";
    t("wmPresets").forEach((p) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "preset-pill";
      b.textContent = p.label;
      b.onclick = () => { $("wmText").value = p.text; render(); };
      wrap.appendChild(b);
    });
  }

  function renderAudit() {
    const pill = $("auditStatus");
    const body = $("auditDetails");
    const info = state.auditInfo;
    if (!info) {
      pill.textContent = "READY";
      pill.className = "audit-pill clean";
      body.textContent = t("auditReady");
      return;
    }
    if (info.hasExif || info.hasGps) {
      pill.textContent = t("auditFound");
      pill.className = "audit-pill warn";
      const parts = [];
      if (info.make || info.model) parts.push(`Camera: ${[info.make, info.model].filter(Boolean).join(" ")}`);
      if (info.dateTime) parts.push(`Date: ${info.dateTime}`);
      if (info.hasGps) parts.push("GPS Location Tag FOUND");
      if (info.software) parts.push(`Software: ${info.software}`);
      if (parts.length === 0) parts.push(`EXIF block (${info.tagCount} tags)`);
      body.textContent = parts.join(" · ");
    } else {
      pill.textContent = t("auditClean");
      pill.className = "audit-pill clean";
      body.textContent = t("auditNoExif");
    }
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.title = t("pageTitle");
    $("langSelect").value = state.lang;
    $("offlineBadge").textContent = t("offlineBadge");
    $("openLicenseBtn").textContent = t("haveKey");
    $("buyProLink").textContent = t("unlockPro");
    $("lblInput").textContent = t("input");
    $("dropHint").textContent = t("dropHint");
    $("dropSub").textContent = t("dropSub");
    $("demoIdBtn").textContent = t("demoId");
    $("demoCodeBtn").textContent = t("demoCode");
    $("lblAudit").textContent = t("audit");
    $("lblTool").textContent = t("tool");
    $("undoBtn").textContent = t("undo");
    $("clearMarksBtn").textContent = t("clear");
    document.querySelectorAll("#toolGroup .seg").forEach((b) => {
      if (b.dataset.tool === "mosaic") b.textContent = t("tMosaic");
      if (b.dataset.tool === "blackout") b.textContent = t("tBlackout");
      if (b.dataset.tool === "blur") b.textContent = t("tBlur");
      if (b.dataset.tool === "highlight") b.textContent = t("tBox");
    });
    $("lblStrength").textContent = t("strength");
    $("lblEnableWm").textContent = t("enableWm");
    $("lblOpacity").textContent = t("opacity");
    $("lblSize").textContent = t("size");
    $("lblAngle").textContent = t("angle");
    $("lblColor").textContent = t("color");
    $("lblDateStamp").textContent = t("dateStamp");
    $("lblProExtras").innerHTML = t("proExtras");
    $("lblTiled").textContent = t("tiled");
    $("lblFrame").textContent = t("frame");
    $("lockTiled").classList.toggle("hidden", state.isPro);
    $("lockFrame").classList.toggle("hidden", state.isPro);
    if ($("lockResize")) $("lockResize").classList.toggle("hidden", state.isPro);
    if ($("lblResize")) $("lblResize").innerHTML = `${t("resize")} ${state.isPro ? "" : '<span id="lockResize">🔒</span>'}`;
    $("batchDownloadBtn").textContent = state.isPro ? t("exportAll") : `${t("exportAll")} 🔒`;
    $("lblCanvasHint").textContent = t("canvasHint");
    $("downloadPngBtn").textContent = t("dlPng");
    $("downloadJpgBtn").textContent = t("dlJpg");
    $("copyPngBtn").textContent = t("copyImg");
    if ($("exportPdfBtn")) $("exportPdfBtn").textContent = t("exportPdf");
    if ($("proPreviewText")) $("proPreviewText").textContent = t("proPreviewText");
    if ($("proPreviewBuy")) $("proPreviewBuy").textContent = t("unlockPro");
    if ($("resetFreePreviewBtn")) $("resetFreePreviewBtn").textContent = t("backToFree");
    $("zeroWmNote").textContent = t("zeroWm");
    $("modalTitle").textContent = t("modalTitle");
    $("modalDesc").textContent = t("modalDesc");
    $("modalPerks").innerHTML = t("perks").map((p) => `<li>${p}</li>`).join("");
    $("lblLicenseKey").textContent = t("licenseKey");
    $("verifyKeyBtn").textContent = t("activate");
    $("modalBuyLink").textContent = t("getKey");
    $("footerText").innerHTML = t("footer");
    $("planBadge").textContent = state.isPro ? "PRO" : "FREE";
    $("planBadge").classList.toggle("is-pro", state.isPro);
    renderPresets();
    renderAudit();
  }

  function applyMarkToCtx(ctx, mark, srcW, srcH) {
    const x = Math.max(0, Math.min(mark.x, mark.x + mark.w));
    const y = Math.max(0, Math.min(mark.y, mark.y + mark.h));
    const w = Math.min(srcW - x, Math.abs(mark.w));
    const h = Math.min(srcH - y, Math.abs(mark.h));
    if (w < 3 || h < 3) return;

    if (mark.tool === "blackout") {
      ctx.fillStyle = "#090d16";
      ctx.fillRect(x, y, w, h);
    } else if (mark.tool === "highlight") {
      ctx.save();
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = Math.max(3, Math.round(srcW / 240));
      ctx.strokeRect(x, y, w, h);
      ctx.restore();
    } else if (mark.tool === "mosaic") {
      const bs = Math.max(6, mark.strength || 16);
      const ix = Math.floor(x), iy = Math.floor(y), iw = Math.ceil(w), ih = Math.ceil(h);
      const imgData = ctx.getImageData(ix, iy, iw, ih);
      const data = imgData.data;
      for (let py = 0; py < ih; py += bs) {
        for (let px = 0; px < iw; px += bs) {
          let r = 0, g = 0, b = 0, cnt = 0;
          for (let dy = 0; dy < bs && py + dy < ih; dy++) {
            for (let dx = 0; dx < bs && px + dx < iw; dx++) {
              const idx = ((py + dy) * iw + (px + dx)) * 4;
              r += data[idx]; g += data[idx + 1]; b += data[idx + 2]; cnt++;
            }
          }
          const mr = r / cnt, mg = g / cnt, mb = b / cnt;
          for (let dy = 0; dy < bs && py + dy < ih; dy++) {
            for (let dx = 0; dx < bs && px + dx < iw; dx++) {
              const idx = ((py + dy) * iw + (px + dx)) * 4;
              data[idx] = mr; data[idx + 1] = mg; data[idx + 2] = mb;
            }
          }
        }
      }
      ctx.putImageData(imgData, ix, iy);
    } else if (mark.tool === "blur") {
      const tmp = document.createElement("canvas");
      tmp.width = Math.ceil(w); tmp.height = Math.ceil(h);
      const tctx = tmp.getContext("2d");
      tctx.filter = `blur(${Math.max(4, Math.round((mark.strength || 16) * 0.75))}px)`;
      tctx.drawImage(ctx.canvas, x, y, w, h, 0, 0, w, h);
      ctx.drawImage(tmp, x, y, w, h);
    }
  }

  function getWatermarkString() {
    let txt = ($("wmText").value || "").trim();
    if (!txt) return "";
    if ($("wmDateStamp").checked) {
      const d = new Date();
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      txt += ` · ${iso}`;
    }
    return txt;
  }

  function drawWatermarkOnCtx(ctx, w, h) {
    if (!$("enableWm").checked) return;
    const text = getWatermarkString();
    if (!text) return;
    const alpha = (parseInt($("wmOpacity").value, 10) || 28) / 100;
    const fontSize = Math.round(((parseInt($("wmSize").value, 10) || 26) * Math.max(w, 800)) / 960);
    const angle = ((parseInt($("wmAngle").value, 10) || -24) * Math.PI) / 180;
    const color = $("wmColor").value || "#ef4444";
    const tiled = $("wmTiled").checked;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.font = `700 ${fontSize}px "PingFang SC", "Microsoft YaHei", "Hiragino Sans", "Segoe UI", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    if (tiled) {
      ctx.translate(w / 2, h / 2);
      ctx.rotate(angle);
      const metrics = ctx.measureText(text);
      const stepX = Math.max(metrics.width + fontSize * 2.2, fontSize * 7);
      const stepY = fontSize * 3.8;
      const diag = Math.hypot(w, h);
      for (let ry = -diag; ry <= diag; ry += stepY) {
        for (let rx = -diag; rx <= diag; rx += stepX) {
          ctx.fillText(text, rx + ((Math.round(ry / stepY) % 2) * stepX * 0.5), ry);
        }
      }
    } else {
      ctx.translate(w / 2, h / 2);
      ctx.rotate(angle);
      ctx.fillText(text, 0, 0);
    }
    ctx.restore();
  }

  function buildCompositeCanvas(srcCanvas, marksList, includeFrame, maxWidth) {
    const sw = srcCanvas.width, sh = srcCanvas.height;
    const inner = document.createElement("canvas");
    inner.width = sw; inner.height = sh;
    const ictx = inner.getContext("2d");
    ictx.drawImage(srcCanvas, 0, 0);
    marksList.forEach((m) => applyMarkToCtx(ictx, m, sw, sh));
    drawWatermarkOnCtx(ictx, sw, sh);

    let out = inner;
    if (includeFrame) {
      const pad = Math.round(Math.min(sw, sh) * 0.08);
      out = document.createElement("canvas");
      out.width = sw + pad * 2;
      out.height = sh + pad * 2;
      const octx = out.getContext("2d");
      const grad = octx.createLinearGradient(0, 0, out.width, out.height);
      grad.addColorStop(0, "#0f172a");
      grad.addColorStop(0.5, "#1e3a5f");
      grad.addColorStop(1, "#064e3b");
      octx.fillStyle = grad;
      octx.fillRect(0, 0, out.width, out.height);

      octx.save();
      octx.shadowColor = "rgba(0,0,0,0.45)";
      octx.shadowBlur = Math.round(pad * 0.8);
      octx.shadowOffsetY = Math.round(pad * 0.25);
      octx.beginPath();
      octx.roundRect(pad, pad, sw, sh, Math.round(pad * 0.28));
      octx.fillStyle = "#000";
      octx.fill();
      octx.restore();

      octx.save();
      octx.beginPath();
      octx.roundRect(pad, pad, sw, sh, Math.round(pad * 0.28));
      octx.clip();
      octx.drawImage(inner, pad, pad);
      octx.restore();
    }

    const mw = parseInt(maxWidth || 0, 10);
    if (mw > 0 && Math.max(out.width, out.height) > mw) {
      const scale = mw / Math.max(out.width, out.height);
      const scaled = document.createElement("canvas");
      scaled.width = Math.round(out.width * scale);
      scaled.height = Math.round(out.height * scale);
      scaled.getContext("2d").drawImage(out, 0, 0, scaled.width, scaled.height);
      return scaled;
    }
    return out;
  }

  function usesProPreview() {
    return !state.isPro && ($("wmTiled").checked || $("frameMode").checked || parseInt($("outMaxWidth")?.value || "0", 10) > 0);
  }

  function render() {
    const sw = state.sourceCanvas.width, sh = state.sourceCanvas.height;
    if (!sw || !sh) return;
    const useFrame = $("frameMode").checked;
    const maxW = parseInt($("outMaxWidth")?.value || "0", 10);
    const comp = buildCompositeCanvas(state.sourceCanvas, state.marks, useFrame, maxW);
    const canvas = $("editorCanvas");
    canvas.width = comp.width;
    canvas.height = comp.height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(comp, 0, 0);

    // Live drag selection guide
    if (state.drawing && state.startPt && state.curPt) {
      const rx = Math.min(state.startPt.x, state.curPt.x);
      const ry = Math.min(state.startPt.y, state.curPt.y);
      const rw = Math.abs(state.curPt.x - state.startPt.x);
      const rh = Math.abs(state.curPt.y - state.startPt.y);
      ctx.save();
      ctx.strokeStyle = "#34d399";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.restore();
    }

    $("dimsLabel").textContent = `${comp.width} × ${comp.height} px`;
    if ($("proPreviewBar")) $("proPreviewBar").classList.toggle("hidden", !usesProPreview());
  }

  function getCanvasCoords(e) {
    const rect = $("editorCanvas").getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const sx = $("editorCanvas").width / rect.width;
    const sy = $("editorCanvas").height / rect.height;
    const useFrame = $("frameMode").checked;
    const maxW = parseInt($("outMaxWidth")?.value || "0", 10);
    const rawW = state.sourceCanvas.width + (useFrame ? Math.round(Math.min(state.sourceCanvas.width, state.sourceCanvas.height) * 0.08) * 2 : 0);
    const rawH = state.sourceCanvas.height + (useFrame ? Math.round(Math.min(state.sourceCanvas.width, state.sourceCanvas.height) * 0.08) * 2 : 0);
    const downScale = maxW > 0 && Math.max(rawW, rawH) > maxW ? maxW / Math.max(rawW, rawH) : 1;
    const pad = useFrame ? Math.round(Math.min(state.sourceCanvas.width, state.sourceCanvas.height) * 0.08) : 0;
    return {
      x: ((clientX - rect.left) * sx) / downScale - pad,
      y: ((clientY - rect.top) * sy) / downScale - pad,
    };
  }

  function onPointerDown(e) {
    if (!state.sourceCanvas.width) return;
    e.preventDefault();
    state.drawing = true;
    state.startPt = getCanvasCoords(e);
    state.curPt = state.startPt;
  }
  function onPointerMove(e) {
    if (!state.drawing) return;
    e.preventDefault();
    state.curPt = getCanvasCoords(e);
    render();
  }
  function onPointerUp() {
    if (!state.drawing) return;
    state.drawing = false;
    if (state.startPt && state.curPt) {
      const w = state.curPt.x - state.startPt.x;
      const h = state.curPt.y - state.startPt.y;
      if (Math.abs(w) >= 4 && Math.abs(h) >= 4) {
        state.marks.push({
          tool: state.tool,
          x: state.startPt.x,
          y: state.startPt.y,
          w,
          h,
          strength: parseInt($("toolStrength").value, 10) || 16,
        });
      }
    }
    state.startPt = null; state.curPt = null;
    render();
  }

  function drawDemoIdCard() {
    const c = state.sourceCanvas;
    c.width = 1200; c.height = 760;
    const ctx = c.getContext("2d");
    const bg = ctx.createLinearGradient(0, 0, 1200, 760);
    bg.addColorStop(0, "#eef2f7"); bg.addColorStop(1, "#dbe6f2");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 1200, 760);

    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(70, 60, 1060, 640, 28); ctx.fill(); ctx.stroke();

    ctx.fillStyle = "#0f766e";
    ctx.beginPath(); ctx.roundRect(70, 60, 1060, 104, [28, 28, 0, 0]); ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = '800 34px "Segoe UI", "PingFang SC", sans-serif';
    ctx.fillText("SAMPLE IDENTITY CARD · DEMO ONLY", 118, 124);

    // Fictional Avatar Placeholder
    ctx.fillStyle = "#cbd5e1";
    ctx.beginPath(); ctx.roundRect(118, 210, 240, 300, 18); ctx.fill();
    ctx.fillStyle = "#64748b";
    ctx.beginPath(); ctx.arc(238, 316, 56, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(238, 468, 92, Math.PI, 0); ctx.fill();

    // Fictional fields
    ctx.fillStyle = "#64748b";
    ctx.font = '600 20px "Segoe UI", sans-serif';
    const fields = [
      ["FULL NAME", "ALEX CHEN (FICTIONAL DEMO)"],
      ["ID NUMBER", "DEMO-1990-0101-8842"],
      ["RESIDENTIAL ADDRESS", "123 Sample Street, Suite 4B, Demo City"],
      ["PHONE / EMAIL", "+1 (555) 019-2834  ·  hello@alexstudio.dev"],
    ];
    let fy = 228;
    fields.forEach(([lbl, val]) => {
      ctx.fillStyle = "#64748b"; ctx.font = '700 18px "Segoe UI", sans-serif';
      ctx.fillText(lbl, 412, fy);
      ctx.fillStyle = "#0f172a"; ctx.font = '700 28px "Segoe UI", monospace';
      ctx.fillText(val, 412, fy + 38);
      fy += 96;
    });

    ctx.fillStyle = "#94a3b8";
    ctx.font = '600 18px "Segoe UI", sans-serif';
    ctx.fillText("Drag across the ID Number or Address above to pixelate / blackout permanently.", 118, 636);

    state.sourceName = "sample-id-card";
    state.marks = [
      { tool: "mosaic", x: 404, y: 332, w: 455, h: 48, strength: 14 },
    ];
    state.auditInfo = { hasExif: true, make: "SamplePhone", model: "Pro 16 (Demo)", dateTime: "2026:12:26 13:10:00", hasGps: true, software: "DemoCam", tagCount: 12 };
    renderAudit();
    render();
  }

  function drawDemoCodeShot() {
    const c = state.sourceCanvas;
    c.width = 1200; c.height = 700;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, 1200, 700);
    ctx.fillStyle = "#1e293b"; ctx.fillRect(0, 0, 1200, 56);
    ["#ef4444", "#f59e0b", "#22c55e"].forEach((col, i) => {
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(34 + i * 24, 28, 8, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#94a3b8"; ctx.font = '600 18px monospace';
    ctx.fillText(".env.production  (demo — not real keys)", 128, 34);

    const lines = [
      ["# Backend Config (Demo)", "#64748b"],
      ["PORT=3000", "#38bdf8"],
      ["API_ENDPOINT=https://api.example.dev/v2", "#a7f3d0"],
      ["STRIPE_SECRET_KEY=sk_demo_9941_XXXX_YYYY_ZZZZ", "#fca5a5"],
      ["DATABASE_URL=postgres://demo:pass123@db.internal:5432/app", "#fca5a5"],
      ["PUBLIC_SITE_URL=https://cwshuai.github.io/", "#a7f3d0"],
    ];
    let ly = 140;
    ctx.font = '600 28px Consolas, Menlo, monospace';
    lines.forEach(([txt, col]) => {
      ctx.fillStyle = col;
      ctx.fillText(txt, 60, ly);
      ly += 76;
    });

    state.sourceName = "sample-env-screenshot";
    state.marks = [
      { tool: "blackout", x: 356, y: 334, w: 500, h: 46, strength: 16 },
      { tool: "mosaic", x: 274, y: 410, w: 690, h: 46, strength: 14 },
    ];
    state.auditInfo = { hasExif: false, hasGps: false };
    renderAudit();
    render();
  }

  function loadImageFile(file, addToBatchOnly) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        const buf = reader.result;
        const exif = parseJpegExif(buf);
        const blob = new Blob([buf], { type: file.type || "image/png" });
        const url = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => {
          const item = { name: file.name.replace(/\.[^.]+$/, ""), img, exif };
          URL.revokeObjectURL(url);
          if (!addToBatchOnly) {
            setActiveImage(item);
          }
          resolve(item);
        };
        img.src = url;
      };
      reader.readAsArrayBuffer(file);
    });
  }

  function setActiveImage(item) {
    const c = state.sourceCanvas;
    const maxDim = 2200;
    const scale = Math.min(1, maxDim / Math.max(item.img.width, item.img.height));
    c.width = Math.round(item.img.width * scale);
    c.height = Math.round(item.img.height * scale);
    c.getContext("2d").drawImage(item.img, 0, 0, c.width, c.height);
    state.sourceName = item.name;
    state.auditInfo = item.exif;
    state.marks = [];
    renderAudit();
    render();
  }

  function renderBatchUI() {
    const show = state.batch.length > 1;
    $("batchSection").classList.toggle("hidden", !show);
    if (!show) return;
    $("batchCount").textContent = String(state.batch.length);
    const list = $("batchList");
    list.innerHTML = "";
    state.batch.forEach((it, idx) => {
      const row = document.createElement("div");
      row.className = "batch-item" + (idx === state.activeBatchIdx ? " active" : "");
      row.innerHTML = `<span>${it.name}</span><span>${it.exif.hasExif || it.exif.hasGps ? "EXIF" : "OK"}</span>`;
      row.onclick = () => {
        state.activeBatchIdx = idx;
        setActiveImage(it);
        renderBatchUI();
      };
      list.appendChild(row);
    });
  }

  async function handleFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith("image/"));
    if (!files.length) return;
    const items = [];
    for (let i = 0; i < files.length; i++) {
      items.push(await loadImageFile(files[i], i > 0));
    }
    state.batch = items;
    state.activeBatchIdx = 0;
    renderBatchUI();
    showToast(t("toastPasted"));
  }

  function gateProPreview() {
    if (!usesProPreview()) return false;
    openModal();
    $("licenseMsg").style.color = "#fbbf24";
    $("licenseMsg").textContent = t("previewExportGate");
    return true;
  }

  function exportSingle(format) {
    if (gateProPreview()) return;
    const useFrame = $("frameMode").checked;
    const maxW = parseInt($("outMaxWidth")?.value || "0", 10);
    const out = buildCompositeCanvas(state.sourceCanvas, state.marks, useFrame, maxW);
    const ext = format === "jpeg" ? "jpg" : "png";
    const mime = format === "jpeg" ? "image/jpeg" : "image/png";
    const a = document.createElement("a");
    a.download = `${state.sourceName}-clean.${ext}`;
    a.href = out.toDataURL(mime, format === "jpeg" ? 0.92 : 1.0);
    a.click();
    showToast(t("toastSaved"));
  }

  // Event bindings
  $("langSelect").onchange = () => {
    state.lang = $("langSelect").value;
    try { localStorage.setItem(LANG_STORAGE_KEY, state.lang); } catch {}
    $("wmText").value = t("wmPresets")[0].text;
    applyI18n();
    render();
  };

  $("dropZone").onclick = () => $("fileInput").click();
  $("fileInput").onchange = (e) => handleFiles(e.target.files);
  $("dropZone").ondragover = (e) => { e.preventDefault(); $("dropZone").classList.add("dragover"); };
  $("dropZone").ondragleave = () => $("dropZone").classList.remove("dragover");
  $("dropZone").ondrop = (e) => {
    e.preventDefault();
    $("dropZone").classList.remove("dragover");
    handleFiles(e.dataTransfer.files);
  };

  window.addEventListener("paste", (e) => {
    const items = e.clipboardData?.items || [];
    for (const it of items) {
      if (it.type.startsWith("image/")) {
        const f = it.getAsFile();
        if (f) handleFiles([f]);
        break;
      }
    }
  });

  $("demoIdBtn").onclick = () => { state.batch = []; renderBatchUI(); drawDemoIdCard(); };
  $("demoCodeBtn").onclick = () => { state.batch = []; renderBatchUI(); drawDemoCodeShot(); };

  document.querySelectorAll("#toolGroup .seg").forEach((btn) => {
    btn.onclick = () => {
      state.tool = btn.dataset.tool;
      document.querySelectorAll("#toolGroup .seg").forEach((b) => b.classList.toggle("active", b === btn));
    };
  });
  $("toolStrength").oninput = () => { $("strengthVal").textContent = `${$("toolStrength").value}px`; };
  $("undoBtn").onclick = () => { state.marks.pop(); render(); };
  $("clearMarksBtn").onclick = () => { state.marks = []; render(); };
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && state.marks.length) {
      e.preventDefault();
      state.marks.pop();
      render();
    }
  });

  ["enableWm", "wmText", "wmOpacity", "wmSize", "wmAngle", "wmColor", "wmDateStamp"].forEach((id) => {
    $(id).addEventListener("input", render);
    $(id).addEventListener("change", render);
  });

  $("wmTiled").onchange = render;
  $("frameMode").onchange = render;
  if ($("outMaxWidth")) $("outMaxWidth").onchange = render;
  if ($("resetFreePreviewBtn")) {
    $("resetFreePreviewBtn").onclick = () => {
      $("wmTiled").checked = false;
      $("frameMode").checked = false;
      if ($("outMaxWidth")) $("outMaxWidth").value = "0";
      render();
    };
  }
  $("batchDownloadBtn").onclick = () => {
    if (!state.isPro) { openModal(); return; }
    const useFrame = $("frameMode").checked;
    const maxW = parseInt($("outMaxWidth")?.value || "0", 10);
    state.batch.forEach((it, idx) => {
      const tmp = document.createElement("canvas");
      tmp.width = it.img.width; tmp.height = it.img.height;
      tmp.getContext("2d").drawImage(it.img, 0, 0);
      const out = buildCompositeCanvas(tmp, [], useFrame, maxW);
      setTimeout(() => {
        const a = document.createElement("a");
        a.download = `${it.name}-clean.png`;
        a.href = out.toDataURL("image/png");
        a.click();
      }, idx * 250);
    });
    showToast(t("toastSaved"));
  };

  const canvasEl = $("editorCanvas");
  canvasEl.addEventListener("mousedown", onPointerDown);
  window.addEventListener("mousemove", onPointerMove);
  window.addEventListener("mouseup", onPointerUp);
  canvasEl.addEventListener("touchstart", onPointerDown, { passive: false });
  canvasEl.addEventListener("touchmove", onPointerMove, { passive: false });
  window.addEventListener("touchend", onPointerUp);

  $("downloadPngBtn").onclick = () => exportSingle("png");
  $("downloadJpgBtn").onclick = () => exportSingle("jpeg");
  $("copyPngBtn").onclick = () => {
    if (gateProPreview()) return;
    $("editorCanvas").toBlob(async (blob) => {
      try { await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]); showToast(t("toastCopied")); }
      catch { showToast(t("toastCopyFail")); }
    });
  };
  if ($("exportPdfBtn")) {
    $("exportPdfBtn").onclick = () => {
      if (gateProPreview()) return;
      const out = buildCompositeCanvas(state.sourceCanvas, state.marks, $("frameMode").checked, parseInt($("outMaxWidth")?.value || "0", 10));
      const img = $("printOnlyImg");
      img.onload = () => { window.print(); };
      img.src = out.toDataURL("image/png");
    };
  }

  $("openLicenseBtn").onclick = openModal;
  $("closeModalBtn").onclick = closeModal;
  $("licenseModal").onclick = (e) => { if (e.target === $("licenseModal")) closeModal(); };
  $("verifyKeyBtn").onclick = async () => {
    const key = $("licenseKeyInput").value.trim();
    if (!key) { $("licenseMsg").style.color = "#f87171"; $("licenseMsg").textContent = "Please enter your Gumroad license key."; return; }
    $("licenseMsg").style.color = "#94a3b8"; $("licenseMsg").textContent = "Verifying...";
    try {
      let valid = false;
      for (const pid of ACCEPTED_PRODUCT_IDS) {
        const res = await fetch("https://api.gumroad.com/v2/licenses/verify", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({ product_id: pid, license_key: key }),
        });
        const data = await res.json();
        if (data.success && !data.purchase?.refunded && !data.purchase?.chargebacked) { valid = true; break; }
      }
      if (valid) {
        state.isPro = true;
        localStorage.setItem(PRO_STORAGE_KEY, "1");
        localStorage.setItem("qi_pro", "1");
        $("licenseMsg").style.color = "#4ade80";
        $("licenseMsg").textContent = "✓ All-Access Pro unlocked! SafeMask + QuickInvoice active.";
        applyI18n();
        render();
        setTimeout(closeModal, 900);
      } else {
        $("licenseMsg").style.color = "#f87171";
        $("licenseMsg").textContent = "Invalid or refunded license key.";
      }
    } catch {
      $("licenseMsg").style.color = "#f87171";
      $("licenseMsg").textContent = "Verification failed — check connection.";
    }
  };

  // Init
  applyI18n();
  $("wmText").value = t("wmPresets")[0].text;
  drawDemoIdCard();
}
