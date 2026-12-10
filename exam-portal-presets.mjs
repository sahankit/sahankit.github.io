/** Dedicated India exam/govt photo & signature landing pages (pixel, cm, DPI, KB). */

function qs(opts) {
  const p = new URLSearchParams();
  if (opts.kb) p.set("kb", String(opts.kb));
  if (opts.minKb) p.set("minKb", String(opts.minKb));
  if (opts.w) p.set("w", String(opts.w));
  if (opts.h) p.set("h", String(opts.h));
  if (opts.preset) p.set("preset", opts.preset);
  return `/reduce-image-size-in-kb/?${p.toString()}`;
}

/** cm → px at a given DPI (1 in = 2.54 cm). */
export function cmToPx(cm, dpi = 300) {
  return Math.round((cm / 2.54) * dpi);
}

const PX_35_300 = cmToPx(3.5, 300);
const PX_45_300 = cmToPx(4.5, 300);
const PX_25_300 = cmToPx(2.5, 300);
const PX_40_300 = cmToPx(4, 300);
const PX_30_300 = cmToPx(3, 300);
const PX_15_300 = cmToPx(1.5, 300);

export const EXAM_PORTAL_PRESETS = [
  {
    file: "upsc-photo-signature-resizer.html",
    path: "/upsc-photo-signature-resizer/",
    h1: "UPSC photo & signature resizer (20–300 KB, 350×350 px)",
    lead: "Resize a JPEG to UPSC ORA-style limits: 20 KB minimum, 300 KB maximum, 350×350 pixels for both photograph and signature. Processed in your browser only—not the UPSC site.",
    metaTitle: "UPSC Photo & Signature Resizer — 20–300 KB, 350×350 px",
    metaDescription:
      "Free UPSC photo and signature resizer: 20 KB–300 KB, 350×350 px JPEG. One-click preset for ORA uploads. Private, in-browser compression.",
    keywords:
      "upsc photo resizer, upsc signature size 350x350, upsc photo 20kb to 300kb, upsc ora photo compressor",
    buttons: [
      { label: "1-click: UPSC photo 350×350, ≤300 KB", href: qs({ kb: 300, minKb: 20, w: 350, h: 350, preset: "upsc-photo" }) },
      { label: "1-click: UPSC signature 350×350, ≤300 KB", href: qs({ kb: 300, minKb: 20, w: 350, h: 350, preset: "upsc-sign" }) },
    ],
    rules: [
      ["Photograph", "350×350 px", "—", "—", "20–300 KB"],
      ["Signature", "350×350 px", "—", "—", "20–300 KB"],
      ["Format", "JPEG / JPG", "—", "—", "Colour photo; signature on white"],
    ],
    faqs: [
      {
        q: "What is the UPSC photo size in 2026?",
        a: "Recent UPSC Online Recruitment Application (ORA) forms ask for a JPEG photograph of 350×350 pixels between 20 KB and 300 KB. Always re-check the live notification—UPSC can change limits per exam.",
      },
      {
        q: "Why a 20 KB minimum?",
        a: "Portals reject files that are both too large and too small. Compress to 300 KB or less, then confirm the saved file is still at least 20 KB (crop less or use a higher JPEG quality if it undershoots).",
      },
    ],
  },
  {
    file: "ssc-photo-resizer.html",
    path: "/ssc-photo-resizer/",
    h1: "SSC photo resizer (20–50 KB, 3.5×4.5 cm)",
    lead: "Staff Selection Commission forms typically want a 3.5 × 4.5 cm colour photo at 20–50 KB, plus a smaller signature. This page opens the compressor with those limits.",
    metaTitle: "SSC Photo Resizer — 20–50 KB, 3.5×4.5 cm (CGL/CHSL)",
    metaDescription:
      "Resize SSC CGL/CHSL photos to 20–50 KB and 3.5×4.5 cm (about 413×531 px at 300 DPI). Free browser tool with a 1-click preset.",
    keywords: "ssc photo resizer, ssc photo 20kb 50kb, ssc 3.5 cm 4.5 cm photo, ssc cgl photo size",
    buttons: [
      {
        label: "1-click: SSC photo 3.5×4.5 cm, ≤50 KB",
        href: qs({ kb: 50, minKb: 20, w: PX_35_300, h: PX_45_300, preset: "ssc-photo" }),
      },
      {
        label: "1-click: SSC signature 4×3 cm, ≤20 KB",
        href: qs({ kb: 20, minKb: 10, w: PX_40_300, h: PX_30_300, preset: "ssc-sign" }),
      },
    ],
    rules: [
      ["Photograph", `${PX_35_300}×${PX_45_300} px`, "3.5 × 4.5 cm", "300 DPI", "20–50 KB"],
      ["Signature", `${PX_40_300}×${PX_30_300} px`, "4.0 × 3.0 cm", "300 DPI", "10–20 KB"],
      ["Format", "JPEG", "Colour, light background", "—", "JPG preferred"],
    ],
    faqs: [
      {
        q: "Is 3.5×4.5 cm the same as 200×230 px?",
        a: "Not exactly. 3.5×4.5 cm at 300 DPI is about 413×531 px. Older SSC notices used 200×230 px. Use the centimetre size if the current form lists cm; use pixels if it lists px.",
      },
    ],
  },
  {
    file: "ibps-sbi-photo-thumb-resizer.html",
    path: "/ibps-sbi-photo-thumb-resizer/",
    h1: "IBPS / SBI photo & thumb impression resizer",
    lead: "Bank recruitment (IBPS PO/Clerk, SBI) usually needs a photo, signature, and left-thumb impression as separate JPEGs. Open the matching 1-click preset, then upload on the official site.",
    metaTitle: "IBPS / SBI Photo & Thumb Impression Resizer — KB & Pixel Presets",
    metaDescription:
      "Resize IBPS and SBI exam photo (200×230, 20–50 KB), signature (140×60, 10–20 KB), and left thumb impression (240×240). Free, private compressor.",
    keywords:
      "ibps photo resizer, sbi photo size, ibps thumb impression size, bank exam signature 20kb",
    buttons: [
      { label: "1-click: Photo 200×230, ≤50 KB", href: qs({ kb: 50, minKb: 20, w: 200, h: 230, preset: "ibps-photo" }) },
      { label: "1-click: Signature 140×60, ≤20 KB", href: qs({ kb: 20, minKb: 10, w: 140, h: 60, preset: "ibps-sign" }) },
      { label: "1-click: Left thumb 240×240, ≤50 KB", href: qs({ kb: 50, minKb: 20, w: 240, h: 240, preset: "ibps-thumb" }) },
    ],
    rules: [
      ["Photograph", "200×230 px", "~3.5 × 4.5 cm", "200 DPI typical", "20–50 KB"],
      ["Signature", "140×60 px", "~4.5 × 1.5 cm", "—", "10–20 KB"],
      ["Left thumb impression", "240×240 px", "~3 × 3 cm", "—", "20–50 KB"],
    ],
    faqs: [
      {
        q: "Do IBPS and SBI use the same sizes?",
        a: "They are usually very close (photo ~200×230, thumb ~240×240). Confirm the PDF notification for that year’s CRP or SBI exam before uploading.",
      },
    ],
  },
  {
    file: "neet-jee-photo-postcard-converter.html",
    path: "/neet-jee-photo-postcard-converter/",
    h1: "NEET / JEE photo & postcard size converter",
    lead: "Engineering and medical entrance forms ask for a passport photo plus, in some years, a postcard-size (4×6 inch) print. Use the presets, then download a JPG under the KB cap.",
    metaTitle: "NEET / JEE Photo & Postcard Size Converter — 4×6 in & Passport",
    metaDescription:
      "Convert photos for NEET UG and JEE Main: passport 3.5×4.5 cm (10–200 KB) and postcard 4×6 inch. Free in-browser resizer.",
    keywords: "neet photo size, jee main photo compressor, neet postcard size photo, 4x6 photo converter",
    buttons: [
      {
        label: "1-click: NEET/JEE passport 3.5×4.5 cm, ≤200 KB",
        href: qs({ kb: 200, minKb: 10, w: PX_35_300, h: PX_45_300, preset: "neet-photo" }),
      },
      {
        label: "1-click: Postcard 4×6 in (1200×1800 px), ≤500 KB",
        href: qs({ kb: 500, minKb: 50, w: 1200, h: 1800, preset: "neet-postcard" }),
      },
      {
        label: "1-click: Signature 3.5×1.5 cm, ≤30 KB",
        href: qs({ kb: 30, minKb: 4, w: PX_35_300, h: PX_15_300, preset: "jee-sign" }),
      },
    ],
    rules: [
      ["NEET / JEE photograph", `${PX_35_300}×${PX_45_300} px`, "3.5 × 4.5 cm", "300 DPI", "10–200 KB"],
      ["Postcard (confirmation page)", "1200×1800 px", "4 × 6 inch", "300 DPI", "often 50–300 KB"],
      ["Signature", `${PX_35_300}×${PX_15_300} px`, "3.5 × 1.5 cm", "300 DPI", "4–30 KB (JEE often 10–30 KB)"],
    ],
    faqs: [
      {
        q: "Is the postcard photo uploaded online?",
        a: "Some NEET cycles asked candidates to keep a 4×6 postcard photo for the confirmation page or exam-day records rather than an upload. This converter still produces the print file locally.",
      },
    ],
  },
  {
    file: "pan-card-photo-signature-resizer.html",
    path: "/pan-card-photo-signature-resizer/",
    h1: "PAN card (NSDL / UTIITSL) photo & signature resizer",
    lead: "Protean (NSDL) and UTIITSL e-PAN forms want a small colour JPEG photo and a tight signature scan. This is not the official PAN portal—only a local resizer.",
    metaTitle: "PAN Card Photo & Signature Resizer — NSDL / UTIITSL KB Limits",
    metaDescription:
      "Resize PAN application photo (3.5×2.5 cm, ~20–50 KB) and signature (10–20 KB) for Protean NSDL and UTIITSL uploads. Private browser tool.",
    keywords: "pan card photo resizer, nsdl pan photo size, utiitsl signature 20kb, pan application photo kb",
    buttons: [
      {
        label: "1-click: PAN photo 3.5×2.5 cm, ≤50 KB",
        href: qs({ kb: 50, minKb: 20, w: PX_35_300, h: PX_25_300, preset: "pan-photo" }),
      },
      {
        label: "1-click: PAN signature ≤20 KB",
        href: qs({ kb: 20, minKb: 10, w: PX_40_300, h: PX_15_300, preset: "pan-sign" }),
      },
    ],
    rules: [
      ["Photograph (NSDL / UTIITSL)", `${PX_35_300}×${PX_25_300} px`, "3.5 × 2.5 cm", "300 DPI", "20–50 KB JPEG"],
      ["Signature", `${PX_40_300}×${PX_15_300} px`, "~4 × 1.5 cm", "300 DPI", "10–20 KB JPEG"],
      ["Background", "White / light", "Face clearly visible", "—", "No scanned form photocopy"],
    ],
    faqs: [
      {
        q: "Is this the NSDL or UTIITSL website?",
        a: "No. ToolHQ only resizes files on your device. Submit the downloaded JPEG on the official Protean (NSDL) or UTIITSL PAN portal.",
      },
    ],
  },
];

const related = [
  { href: "/reduce-image-size-in-kb/", label: "Reduce image size in KB" },
  { href: "/passport-size-photo/", label: "Passport size photo maker" },
  { href: "/signature-maker/", label: "Signature maker" },
  { href: "/image-compress/", label: "JPEG quality compressor" },
];

export const examPortalPageSeo = Object.fromEntries(
  EXAM_PORTAL_PRESETS.map((p) => [
    p.file,
    {
      metaTitle: p.metaTitle,
      metaDescription: p.metaDescription,
      keywords: p.keywords,
      sitemapPriority: "0.9",
      sitemapChangefreq: "monthly",
      directAnswer: p.lead,
      geoFormula: `Target file size is a JPEG under the portal maximum (and usually above a minimum). Pixel size ≈ cm ÷ 2.54 × DPI. Example: 3.5 cm at 300 DPI = ${PX_35_300} px. Always match the live form; ToolHQ is not a government site.`,
      sections: [
        {
          h2: "Exact pixel, cm, DPI and KB rules",
          paragraphs: [
            "Portals publish either centimetres or pixels. This table uses 300 DPI when converting cm → px. If a form lists pixels, prefer that column.",
          ],
          table: {
            headers: ["Upload", "Pixels", "Centimetres", "DPI used", "File size"],
            rows: p.rules,
          },
        },
        {
          h2: "How to use the 1-click preset",
          list: [
            "Click a preset button — it opens the compressor with width, height, min KB and max KB filled.",
            "Choose your photo or signature scan (crop extra background first).",
            "Download the JPG and upload it on the official exam or PAN portal.",
          ],
        },
      ],
      faqs: p.faqs.concat([
        {
          q: "Will my photo leave this device?",
          a: "No. Compression uses the canvas API in your browser. ToolHQ does not receive the image.",
        },
        {
          q: "Are these official government limits?",
          a: "They match typical notices. Each exam cycle can change min/max KB. If the live form disagrees, follow the live form.",
        },
      ]),
      related,
    },
  ]),
);
