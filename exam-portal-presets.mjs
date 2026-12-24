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
const PX_40_300 = cmToPx(4, 300);
const PX_15_300 = cmToPx(1.5, 300);

export const EXAM_PORTAL_PRESETS = [
  {
    file: "upsc-photo-signature-resizer.html",
    path: "/upsc-photo-signature-resizer/",
    h1: "UPSC photo & signature resizer (photo 20–200 KB)",
    lead: "UPSC asks for a JPG photo of 20 to 200 KB and a signature image of 20 to 100 KB with three signatures, one below the other. Resize both in your browser. This is not the UPSC site.",
    metaTitle: "UPSC Photo & Signature Resizer — 20–200 KB and 20–100 KB",
    metaDescription:
      "Free UPSC photo and signature resizer: photo 20–200 KB, triple signature 20–100 KB, JPG. One-click presets. Private, in-browser compression.",
    keywords:
      "upsc photo resizer, upsc signature size, upsc triple signature, upsc photo 20kb to 200kb, upsc photo compressor",
    buttons: [
      { label: "1-click: UPSC photo, 20–200 KB", href: qs({ kb: 200, minKb: 20, preset: "upsc-photo" }) },
      { label: "1-click: UPSC signature 400×500, 20–100 KB", href: qs({ kb: 100, minKb: 20, w: 400, h: 500, preset: "upsc-sign" }) },
    ],
    rules: [
      ["Photograph", "Not given", "—", "—", "20–200 KB"],
      ["Signature (three, one below the other)", "350 to 500 px", "—", "—", "20–100 KB"],
      ["Live photo", "Taken in the form", "—", "—", "No file"],
    ],
    sections: [
      {
        h2: "Prepare the three signatures",
        list: [
          "Take plain white paper and a black pen. Sign three times in a column, with a little space between the lines.",
          "Sign in your normal way. The three should look alike, because they are compared with your signature at the exam.",
          "Photograph the paper from directly above and cut away everything around the column.",
          "The preset makes 400 × 500 pixels, which is inside the range of 350 to 500 pixels.",
        ],
      },
      {
        h2: "Uploaded photo and live photo must match",
        paragraphs: [
          "The form also takes a picture of you with your camera. Do not upload a photo from two years ago with a different beard, hairstyle or glasses. If the two do not look like the same person, your application can be questioned.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the UPSC photo size in 2026?",
        a: "The instructions for the common application form ask for a JPG of 20 to 200 KB with a plain white background and a face that fills at least three quarters of the picture. They give no pixel size for the photo. Older pages that say 350 × 350 pixels and 300 KB are out of date.",
      },
      {
        q: "How do I make the triple signature?",
        a: "Sign three times on white paper in black ink, one signature below the other. Photograph the paper, crop close to the three signatures and save it as one JPG. Crop to about 4 wide by 5 high before you use the preset, so that the signatures are not stretched.",
      },
      {
        q: "Why a 20 KB minimum?",
        a: "Very small files have too little detail to compare faces. If your result is below 20 KB, start again from the camera file and use more pixels.",
      },
    ],
  },
  {
    file: "ssc-photo-resizer.html",
    path: "/ssc-photo-resizer/",
    h1: "SSC signature resizer and live photo rules",
    lead: "In the 2026 CGL and CHSL forms, SSC takes your photo live and asks you to upload only a signature: JPEG, 10 to 20 KB, about 6 × 2 cm. This page opens the compressor with those limits.",
    metaTitle: "SSC Photo & Signature Resizer — 10–20 KB, 6×2 cm (CGL/CHSL)",
    metaDescription:
      "SSC CGL and CHSL 2026: live photo in the form, signature JPEG of 10–20 KB, about 6×2 cm. Resize the signature free in your browser.",
    keywords: "ssc photo resizer, ssc signature resizer, ssc signature 10kb 20kb, ssc cgl photo size, ssc signature 6cm 2cm",
    buttons: [
      {
        label: "1-click: SSC signature 6×2 cm, 10–20 KB",
        href: qs({ kb: 20, minKb: 10, w: cmToPx(6), h: cmToPx(2), preset: "ssc-sign" }),
      },
      {
        label: "1-click: Signature 4×2 cm, 10–20 KB",
        href: qs({ kb: 20, minKb: 10, w: PX_40_300, h: cmToPx(2), preset: "ssc-sign" }),
      },
    ],
    rules: [
      ["Photograph (CGL, CHSL 2026)", "Live capture", "—", "—", "No file"],
      ["Signature", `${cmToPx(6)}×${cmToPx(2)} px`, "6.0 × 2.0 cm", "300 DPI", "10–20 KB JPEG"],
      ["Signature, size in one CGL annexure", `${PX_40_300}×${cmToPx(2)} px`, "4.0 × 2.0 cm", "300 DPI", "10–20 KB JPEG"],
    ],
    sections: [
      {
        h2: "Why the shape matters",
        paragraphs: [
          "A 6 × 2 cm signature is three times as wide as it is high. A phone photo of a sheet of paper is not. If you put the whole sheet into the preset, the signature becomes flat and hard to read. Crop to a wide strip first.",
          "If your signature is short, leave some white paper on the left and right. Do not stretch it.",
        ],
      },
      {
        h2: "If the live photo fails",
        list: [
          "Give the browser permission to use the camera, then load the page again.",
          "Close other programs that use the camera, such as a video call.",
          "Face a window. Light from behind makes the face dark.",
          "Try a phone if the webcam of the computer is blurred.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I still need a 3.5 × 4.5 cm photo of 20 to 50 KB for SSC?",
        a: "Not for the CGL and CHSL 2026 forms, where the photo is taken live. Keep printed photos for the exam day. Another SSC exam can have its own rule, so read its notice.",
      },
      {
        q: "Which signature size is right, 6 × 2 cm or 4 × 2 cm?",
        a: "Both appear in the SSC notices. Follow the size that the upload screen shows. The file limit of 10 to 20 KB is the same.",
      },
    ],
  },
  {
    file: "ibps-sbi-photo-thumb-resizer.html",
    path: "/ibps-sbi-photo-thumb-resizer/",
    h1: "IBPS / SBI photo & thumb impression resizer",
    lead: "Bank recruitment forms need a photo, a signature and a left thumb impression as separate JPEG files. Open the matching preset, then upload the file on the official site.",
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
      ["Photograph", "200×230 px preferred", "3.5 × 4.5 cm", "—", "20–50 KB"],
      ["Signature, black ink", "140×60 px preferred", "—", "—", "10–20 KB"],
      ["Left thumb impression", "240×240 px", "3 × 3 cm", "200 DPI", "20–50 KB"],
    ],
    sections: [
      {
        h2: "Four files, four different jobs",
        table: {
          headers: ["File", "How to make it"],
          rows: [
            ["Photo", "Recent, in colour, light background, looking at the camera"],
            ["Signature", "Black ink on white paper, joined letters, no capitals"],
            ["Left thumb", "Black or blue ink pad on white paper. Press once and do not roll"],
            ["Declaration", "The text from the notice in your own handwriting, in English"],
          ],
        },
      },
      {
        h2: "Getting a clear thumb impression",
        paragraphs: [
          "Too much ink fills the lines and leaves a black spot. Press the thumb on spare paper first, and use the second or third print. The lines must be visible after you compress the file. If you have no left thumb, the notice explains which finger to use.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do IBPS and SBI use the same sizes?",
        a: "They have been very close in past years. The photo and signature figures here are from the IBPS 2026 notices. SBI runs its own recruitment, so confirm them in the SBI notice before you upload.",
      },
      {
        q: "Do I still have to give a live photo?",
        a: "Yes. The IBPS 2026 forms also take a live photo while you fill them in. It should look like the photo that you upload.",
      },
    ],
  },
  {
    file: "neet-jee-photo-postcard-converter.html",
    path: "/neet-jee-photo-postcard-converter/",
    h1: "NEET / JEE photo & postcard size converter",
    lead: "NEET UG 2026 and JEE Main 2027 accept a photo of 10 to 200 KB and a signature of 10 to 100 KB. Use the presets for these files, or make a 4×6 inch postcard picture for printing.",
    metaTitle: "NEET / JEE Photo & Postcard Size Converter — 4×6 in & Passport",
    metaDescription:
      "Convert photos for NEET UG and JEE Main: photo 10–200 KB, signature 10–100 KB, and a 4×6 inch postcard print. Free in-browser resizer.",
    keywords: "neet photo size, jee main photo compressor, neet postcard size photo, 4x6 photo converter",
    buttons: [
      {
        label: "1-click: NEET/JEE photo 3.5×4.5 cm, ≤200 KB",
        href: qs({ kb: 200, minKb: 10, w: PX_35_300, h: PX_45_300, preset: "neet-photo" }),
      },
      {
        label: "1-click: Postcard 4×6 in (1200×1800 px) for printing",
        href: qs({ kb: 500, minKb: 50, w: 1200, h: 1800, preset: "neet-postcard" }),
      },
      {
        label: "1-click: Signature 3.5×1.5 cm, 10–100 KB",
        href: qs({ kb: 100, minKb: 10, w: PX_35_300, h: PX_15_300, preset: "jee-sign" }),
      },
    ],
    rules: [
      ["NEET / JEE Main photograph", `${PX_35_300}×${PX_45_300} px works`, "3.5 × 4.5 cm", "300 DPI", "10–200 KB"],
      ["Signature", `${PX_35_300}×${PX_15_300} px works`, "3.5 × 1.5 cm", "300 DPI", "10–100 KB"],
      ["Postcard photo for printing", "1200×1800 px", "4 × 6 inch", "300 DPI", "No upload limit"],
    ],
    sections: [
      {
        h2: "Upload file or print?",
        paragraphs: [
          "These are two different things. The upload has a limit in KB, so 413 × 531 pixels is enough. A 4 × 6 inch print has no KB limit but needs many more pixels, 1200 × 1800 at 300 DPI. Do not print the small upload file at postcard size, because it will be blurred.",
        ],
      },
      {
        h2: "Make the postcard print",
        list: [
          "Start from the original camera photo with at least 1200 × 1800 pixels.",
          "Crop it to the shape 2 : 3, with the head and shoulders in the middle.",
          "Use the postcard preset and take the file to a photo shop, or print it on 4 × 6 inch paper.",
          "Ask for matt or glossy paper with no white border if your bulletin does not say anything else.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is the postcard photo uploaded online?",
        a: "Some NEET years asked candidates to bring a printed 4×6 inch photo on the exam day. Read the bulletin and your admit card for your own year. This preset makes a file that you can print.",
      },
      {
        q: "Are the limits the same for JEE Advanced?",
        a: "Not necessarily. JEE Advanced has its own form and brochure, and we have not confirmed its limits for 2027. Keep your original photo and make a new copy when registration opens.",
      },
    ],
  },
  {
    file: "pan-card-photo-signature-resizer.html",
    path: "/pan-card-photo-signature-resizer/",
    h1: "PAN card (NSDL / UTIITSL) photo & signature resizer",
    lead: "The Protean (NSDL) PAN form lists a colour photo of up to 20 KB and a signature of up to 10 KB, both at 200 DPI. This is not the official PAN portal, only a resizer that runs on your device.",
    metaTitle: "PAN Card Photo & Signature Resizer — NSDL / UTIITSL KB Limits",
    metaDescription:
      "Resize a PAN photo (3.5×2.5 cm, up to 20 KB) and signature (2×4.5 cm, up to 10 KB) for Protean NSDL. Notes for UTIITSL. Private browser tool.",
    keywords: "pan card photo resizer, nsdl pan photo size, pan signature 10kb, pan application photo kb",
    buttons: [
      {
        label: "1-click: PAN photo 197×276 px, ≤20 KB",
        href: qs({ kb: 20, w: cmToPx(2.5, 200), h: cmToPx(3.5, 200), preset: "pan-photo" }),
      },
      {
        label: "1-click: PAN signature 354×157 px, ≤10 KB",
        href: qs({ kb: 10, w: cmToPx(4.5, 200), h: cmToPx(2, 200), preset: "pan-sign" }),
      },
    ],
    rules: [
      ["Photograph (Protean / NSDL)", `${cmToPx(2.5, 200)}×${cmToPx(3.5, 200)} px`, "2.5 wide × 3.5 high", "200 DPI", "Up to 20 KB"],
      ["Signature (Protean / NSDL)", `${cmToPx(4.5, 200)}×${cmToPx(2, 200)} px`, "4.5 wide × 2 high", "200 DPI", "Up to 10 KB"],
      ["UTIITSL", "See the form", "—", "—", "See the form"],
    ],
    sections: [
      {
        h2: "Height first, then width",
        paragraphs: [
          "The PAN instructions write the photo as 3.5 × 2.5 cm. The photo is upright, so 3.5 cm is the height. Many people enter the numbers the other way round and get a wide picture with a stretched face. For the signature, 2 cm is the height and 4.5 cm is the width.",
        ],
      },
      {
        h2: "Scan at 200 DPI",
        list: [
          "On a scanner, choose 200 DPI and colour for the photo.",
          "With a phone, take the picture from close up and crop it. The preset then sets the right number of pixels.",
          "Save as JPEG. The form does not take a PNG or HEIC file for the photo.",
          "Scan documents such as proof of address separately. They are uploaded as PDF and have their own limit.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is this the NSDL or UTIITSL website?",
        a: "No. ToolHQ only resizes files on your device. Submit the downloaded JPEG on the official Protean (NSDL) or UTIITSL PAN portal.",
      },
      {
        q: "Why do other pages say 50 KB for the PAN photo?",
        a: "Protean itself shows two numbers on different pages, 20 KB and 50 KB. A file of 20 KB or less fits both. For UTIITSL we found no official page that we could confirm, so use the limit next to its upload button.",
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
      geoFormula: `Target file size is a JPEG under the portal maximum (and usually above a minimum). Pixel size = cm ÷ 2.54 × DPI. Example: 3.5 cm at 300 DPI = ${PX_35_300} px. Always match the live form; ToolHQ is not a government site.`,
      sections: [
        {
          h2: "Exact pixel, cm, DPI and KB rules",
          paragraphs: [
            "Forms give either centimetres or pixels. The DPI column shows the resolution we used to turn centimetres into pixels. If your form lists pixels, use those.",
          ],
          table: {
            headers: ["Upload", "Pixels", "Centimetres", "DPI used", "File size"],
            rows: p.rules,
          },
        },
        ...p.sections,
      ],
      faqs: p.faqs.concat([
        {
          q: "Will my photo leave this device?",
          a: "No. Compression uses the canvas API in your browser. ToolHQ does not receive the image.",
        },
        {
          q: "Are these official government limits?",
          a: "We read them in the official notices and forms on 24 December 2026, except where the page says that we could not confirm a figure. Each exam can change its limits. If the live form disagrees, follow the live form.",
        },
      ]),
      related,
    },
  ]),
);
