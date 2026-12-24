/**
 * Landing pages for exact KB and pixel upload limits (exam and government forms).
 * Portal limits were checked against the official 2026 notices on 24 December 2026. Where an official
 * source gives no figure, the page says so.
 */

export const IMAGE_KB_PRESETS = [
  {
    file: "compress-photo-to-20kb.html",
    path: "/compress-photo-to-20kb/",
    kb: 20,
    metaTitle: "Compress Photo to 20 KB Online — Free, No Upload",
    metaDescription:
      "Compress a photo to 20 KB or less in your browser. See which pixel size still looks sharp at 20 KB and which forms use this limit.",
    keywords:
      "compress photo to 20kb, reduce image size 20 kb, passport photo 20kb, compress jpg to 20kb online",
    h1: "Compress photo to 20 KB",
    lead: "Make a JPG of 20 KB or less. At this size the pixel count matters more than anything else, so reduce the width and height first.",
    sections: [
      {
        h2: "How sharp is a photo at 20 KB?",
        paragraphs: ["20 KB is 20,480 bytes. The more pixels share them, the less detail each one gets."],
        table: {
          headers: ["Photo size", "Bits for each pixel", "What to expect"],
          rows: bppRows(20, [
            [200, 230, "Clear"],
            [276, 354, "Good"],
            [413, 531, "Soft hair and edges"],
            [600, 800, "Visible blocks"],
          ]),
        },
      },
      {
        h2: "Where a 20 KB limit is used",
        list: [
          'Signatures for <a href="/ssc-photo-resizer/">SSC</a> and <a href="/ibps-photo-20kb/">IBPS</a> forms. Both also need at least 10 KB.',
          'The photo for a <a href="/pan-card-photo-20kb/">PAN application</a> at Protean.',
          "Many state recruitment and college forms.",
        ],
        paragraphs: [
          "Read the form carefully. For UPSC, IBPS photos and several others, 20 KB is the <em>smallest</em> size allowed and not the largest. A file of 15 KB is rejected there.",
        ],
      },
      {
        h2: "If the result looks bad",
        list: [
          "Crop to the head and shoulders. Empty wall uses bytes too.",
          "Use a plain background. Leaves, curtains and patterns are hard to compress.",
          "Set an exact size, such as 200 × 230 pixels, in the optional fields.",
          "Start from the camera file, not from a copy that came through WhatsApp.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why is my file 17 KB when I asked for 20 KB?",
        a: "The number is a maximum. The tool tries several quality levels and keeps the best one that fits, so the result is usually a little smaller. If your form also has a minimum, type it in the minimum field.",
      },
      {
        q: "Can a 5 MB phone photo become 20 KB?",
        a: "Yes, but only with far fewer pixels. The tool lowers the quality first and then the width and height until the file fits.",
      },
    ],
  },
  {
    file: "compress-photo-to-50kb.html",
    path: "/compress-photo-to-50kb/",
    kb: 50,
    metaTitle: "Compress Photo to 50 KB Online — Form & ID Upload",
    metaDescription:
      "Shrink a JPG or PNG to 50 KB or less for online forms. Free and private, with an optional exact width and height.",
    keywords:
      "compress photo to 50kb, reduce image 50 kb, photo compressor 50kb online, resize image under 50kb",
    h1: "Compress photo to 50 KB",
    lead: "50 KB is enough for a sharp passport-style photo. The button opens the compressor with this limit already set.",
    sections: [
      {
        h2: "Best pixel size for 50 KB",
        table: {
          headers: ["Photo size", "Bits for each pixel", "What to expect"],
          rows: bppRows(50, [
            [200, 230, "Limit is higher than you need"],
            [413, 531, "Clear, the size of a 3.5 × 4.5 cm print"],
            [600, 800, "Good for a face, weak for small text"],
            [1200, 1600, "Visible blocks"],
          ]),
        },
        paragraphs: ["A small photo may not reach 50 KB even at the best quality. This is fine, unless the form has a minimum."],
      },
      {
        h2: "A form that asks for 20 to 50 KB",
        paragraphs: [
          'Bank exams by <a href="/ibps-photo-20kb/">IBPS</a> use this range for the photo. Type 50 as the target and 20 as the minimum. The tool then warns you if the result is too small.',
          "If it is too small, use a larger pixel size or a photo with more detail. Do not save the file again at a lower quality.",
        ],
      },
      {
        h2: "Photos of documents",
        paragraphs: [
          'A certificate has much more fine detail than a face. At 50 KB a full A4 page is hard to read. Crop to the important part, or ask if the form accepts a PDF and use <a href="/compress-pdf-under-500kb/">Compress PDF under 500 KB</a>.',
        ],
      },
    ],
    faqs: [
      {
        q: "Is 50 KB the same as 50,000 bytes?",
        a: "This tool counts 1 KB as 1,024 bytes, so 50 KB is 51,200 bytes. A few websites count 1,000. If your file is refused at 50 KB, choose 48 KB and try again.",
      },
      {
        q: "Will a PNG stay a PNG?",
        a: "No. The result is a JPG, because PNG files of photos are much larger. A transparent background becomes white.",
      },
    ],
  },
  {
    file: "compress-signature-10-20kb.html",
    path: "/compress-signature-10-20kb/",
    kb: 20,
    minKb: 10,
    metaTitle: "Compress Signature to 10–20 KB — Exam Form Upload",
    metaDescription:
      "Resize a scanned signature to between 10 KB and 20 KB for exam forms. Sizes for IBPS, SSC, UPSC and NEET, plus scanning tips. Private.",
    keywords:
      "signature resize 10kb to 20kb, compress signature 20kb, reduce signature image size kb, exam signature upload",
    h1: "Compress signature to 10–20 KB",
    lead: "The button opens the compressor with a 20 KB maximum and a 10 KB minimum. Crop close to the ink before you start.",
    sections: [
      {
        h2: "Signature rules in recent notices",
        table: {
          headers: ["Form", "File size", "Dimensions", "Note"],
          rows: [
            ["IBPS PO and Clerk 2026", "10–20 KB", "140 × 60 pixels preferred", "Black ink, no capital letters"],
            ["SSC CGL and CHSL 2026", "10–20 KB", "About 6.0 × 2.0 cm", "JPEG"],
            ["UPSC 2026", "20–100 KB", "350 to 500 pixels", "Three signatures, one below the other"],
            ["NEET UG 2026, JEE Main 2027", "10–100 KB", "Not given", "JPG"],
          ],
        },
        paragraphs: ["The rules can change with each exam. The notice for your own year is the one that counts."],
      },
      {
        h2: "How to get a clean signature",
        list: [
          "Sign on plain white paper with a black pen that is not too thin.",
          "Photograph it in daylight from directly above, so that your hand makes no shadow.",
          'Cut away the empty paper with the <a href="/image-cropper/">image cropper</a>. Leave a small margin.',
          "Then compress. The strokes stay sharp because the empty paper is gone.",
        ],
      },
      {
        h2: "When the file is below 10 KB",
        paragraphs: [
          "A signature is mostly white, so it compresses very well. At 140 × 60 pixels it can easily fall below 10 KB. The tool can add quality only up to a point. If it stays below the minimum, scan the paper again at a higher resolution and set a larger width, such as 280 × 120 pixels.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I use a typed or drawn signature?",
        a: "Most exam notices ask for your own signature on white paper in black ink. It is compared with the one you make at the exam centre. A typed signature can lead to rejection.",
      },
      {
        q: "Must it match the signature on my other documents?",
        a: "Use the same signature on the form, on the admit card and at the centre. A different one can cause problems when your identity is checked.",
      },
    ],
  },
  {
    file: "compress-pdf-under-200kb.html",
    path: "/compress-pdf-under-200kb/",
    kb: null,
    toolHref: "/compress-pdf/",
    metaTitle: "Compress PDF Under 200 KB Online — Free & Private",
    metaDescription:
      "Get a PDF below 200 KB for an upload form. See how many pages fit, which level to choose and what to do when the file is still too big.",
    keywords:
      "compress pdf under 200kb, reduce pdf size 200 kb, pdf compressor 200kb online, small pdf for upload",
    h1: "Compress PDF under 200 KB",
    lead: "A 200 KB limit is comfortable for one or two scanned pages and tight for more. The file is processed on your device.",
    sections: [
      {
        h2: "How many pages fit in 200 KB?",
        table: {
          headers: ["Pages", "KB for each page", "Is it realistic for a scan?"],
          rows: [
            ["1", "200", "Yes, text stays clear"],
            ["2", "100", "Yes, with the medium level"],
            ["3", "67", "Usually, with the strong level"],
            ["5", "40", "Only for simple black text"],
            ["10", "20", "No. Send fewer pages or split the file"],
          ],
        },
      },
      {
        h2: "Which level to choose",
        list: [
          "<strong>Medium</strong> is the right first try. It keeps normal text readable.",
          "<strong>Strong</strong> gives the smallest file. Small print and stamps become soft.",
          "<strong>Light</strong> looks best, but often stays above 200 KB.",
          "<strong>Lossless</strong> keeps real text that you can select. It helps with a PDF from Word, and very little with a scan.",
        ],
      },
      {
        h2: "Still above 200 KB?",
        paragraphs: [
          "Look for blank backs and cover pages and leave them out. Scan in grey instead of colour. If you made the PDF from photos, crop the table around the paper first, because the tool must save that too.",
          'You can build the file again from cropped pictures with <a href="/jpg-to-pdf/">JPG to PDF</a>. This often saves more than another round of compression.',
        ],
      },
    ],
    faqs: [
      {
        q: "Will the text still be selectable?",
        a: "Only with the lossless level. The other three levels turn each page into a picture, which is why they can make the file much smaller.",
      },
      {
        q: "My PDF has a password. Can I compress it?",
        a: "Not directly. Open it with the password in a PDF reader, print or save a copy without the password, and compress that copy.",
      },
    ],
  },
  {
    file: "compress-photo-to-100kb.html",
    path: "/compress-photo-to-100kb/",
    kb: 100,
    metaTitle: "Compress Photo to 100 KB Online — Form Upload",
    metaDescription:
      "Reduce a photo to 100 KB or less with an optional exact pixel size. Good sizes for faces, documents and profile pictures. Free and private.",
    keywords:
      "compress photo to 100kb, resize image 100 kb, photo 100kb online, reduce jpg size 100 kb",
    h1: "Compress photo to 100 KB",
    lead: "100 KB gives a clear portrait and a readable half page of text. The button opens the compressor with this limit.",
    sections: [
      {
        h2: "What fits in 100 KB",
        table: {
          headers: ["Picture", "Pixels", "Bits for each pixel", "Result"],
          rows: [
            ["Passport-style portrait", ...bpp(100, 413, 531), "Very clear"],
            ["Larger portrait", ...bpp(100, 800, 1000), "Clear"],
            ["Photo of half a page", ...bpp(100, 1000, 750), "Text is readable"],
            ["Full A4 page", ...bpp(100, 1240, 1754), "Large text only"],
          ],
        },
      },
      {
        h2: "Exam forms with a limit near 100 KB",
        paragraphs: [
          "NEET UG 2026 and JEE Main 2027 accept a signature of 10 to 100 KB, while the photo may have up to 200 KB. UPSC takes a signature image of up to 100 KB. In these cases you do not need to press the photo down to 100 KB. Use the full limit and keep the quality.",
          'The exact figures are on our <a href="/neet-jee-photo-postcard-converter/">NEET and JEE page</a> and our <a href="/upsc-photo-signature-resizer/">UPSC page</a>.',
        ],
      },
      {
        h2: "For a website or an email",
        paragraphs: [
          "100 KB is also a good goal for a picture in a web article. A width of 1000 to 1200 pixels is enough for most screens. Ten such pictures make about 1 MB, which any mailbox accepts.",
          'If you do not have a fixed limit, the <a href="/image-compress/">quality slider</a> is easier. You see the picture change and stop when it still looks good.',
        ],
      },
    ],
    faqs: [
      {
        q: "Does compressing remove the location from my photo?",
        a: "Yes. The tool draws the picture again and saves a new JPG, so camera details such as the place and the time are not copied into it.",
      },
      {
        q: "Can I compress several photos together?",
        a: "Not on this page. It works with one picture at a time, because each one needs its own quality to reach the limit.",
      },
    ],
  },
  {
    file: "compress-pdf-under-100kb.html",
    path: "/compress-pdf-under-100kb/",
    kb: null,
    toolHref: "/compress-pdf/",
    metaTitle: "Compress PDF Under 100 KB Online — Free, Private",
    metaDescription:
      "How to bring a scanned PDF below 100 KB and keep it readable: one page, grey scan, tight crop, strong level. Runs in your browser.",
    keywords: "compress pdf under 100kb, pdf 100 kb limit, reduce pdf to 100kb online",
    h1: "Compress PDF under 100 KB",
    lead: "100 KB is a hard limit for a scan. It works well for one page, so prepare the page before you compress it.",
    sections: [
      {
        h2: "Prepare the page first",
        list: [
          "Send only the page that the form asks for. A caste, income or marks certificate is often one side.",
          "Scan in grey or black and white. Colour adds size and rarely matters.",
          "Crop to the edge of the paper. A dark table around it costs many KB.",
          "Scan at 150 DPI. Anything higher is thrown away later.",
        ],
      },
      {
        h2: "Example: a one-page certificate",
        list: [
          "A phone photo of the certificate is often several MB, because it has about 12 million pixels.",
          "Crop it to the paper and save it in grey.",
          "Make a PDF and try the medium level. If it is above 100 KB, start again from the same PDF with the strong level.",
          "A page with a coloured border, a seal and a photo needs more space than plain text. Crop the empty margin too.",
        ],
      },
      {
        h2: "Check it before you submit",
        paragraphs: [
          "Open the small file and zoom to 150%. Read the name, the certificate number and the date. If you cannot read them, the officer cannot either, and the application may be refused.",
          "If 100 KB makes the text unreadable, take a new picture in better light. A sharp photo compresses better than a blurred one.",
        ],
      },
      {
        h2: "A PDF that was never a scan",
        paragraphs: [
          "A bill or a letter from a computer is often below 100 KB already. If not, use the lossless level first. It removes unused data and keeps the text sharp.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can two pages fit in 100 KB?",
        a: "Sometimes. Each page then has 50 KB, which is enough for plain black text at the strong level. Pages with photos or stamps usually do not fit.",
      },
      {
        q: "The site says “file too large” but my PDF has 99 KB. Why?",
        a: "Some websites count 1 KB as 1,000 bytes and others as 1,024. A file of 99 KB can have more than 100,000 bytes. Aim for 95 KB to be safe.",
      },
    ],
  },
  {
    file: "compress-pdf-under-500kb.html",
    path: "/compress-pdf-under-500kb/",
    kb: null,
    toolHref: "/compress-pdf/",
    metaTitle: "Compress PDF Under 500 KB Online — Free",
    metaDescription:
      "Reduce a PDF to under 500 KB for marksheets, CVs and applications. Page budget, best level and tips for mixed files. No upload.",
    keywords: "compress pdf under 500kb, pdf compressor 500 kb, reduce pdf size 500kb",
    h1: "Compress PDF under 500 KB",
    lead: "500 KB is enough for about five clear scanned pages. Start with the lighter levels, because you may not need the strong one.",
    sections: [
      {
        h2: "Page budget for 500 KB",
        table: {
          headers: ["Document", "Pages", "KB for each page", "Level to try first"],
          rows: [
            ["Identity card, both sides", "1–2", "250–500", "Light"],
            ["Marksheets of three years", "3", "167", "Light or medium"],
            ["Bank statement for three months", "6", "83", "Medium"],
            ["Agreement or report", "12", "42", "Strong, or split it"],
          ],
        },
      },
      {
        h2: "Several documents in one file",
        paragraphs: [
          'Many forms want all marksheets in one PDF. Join them with <a href="/pdf-merge/">Merge PDF</a> first and compress the result once. If you compress each file and then join them, you cannot see which page uses the most space.',
          "Put the pages in the order that the form gives. Turn sideways pages before you join them.",
        ],
      },
      {
        h2: "For a CV or a cover letter",
        paragraphs: [
          "Do not use a level that turns pages into pictures. Many employers use software that reads the text, and it finds nothing in a picture. Use the lossless level. If the file is still too large, the reason is usually a photo inside it. Make that photo smaller in the original document and export again.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which level should I start with for 500 KB?",
        a: "Light for one to three pages and medium for four to eight. Look at the size after each try, and always start again from the original file.",
      },
      {
        q: "Can I send a 500 KB PDF by email?",
        a: "Yes. Most mail services accept 20 to 25 MB in total. A limit of 500 KB normally comes from an upload form and not from email.",
      },
    ],
  },
  {
    file: "upsc-photo-size-20kb.html",
    path: "/upsc-photo-size-20kb/",
    kb: 200,
    minKb: 20,
    metaTitle: "UPSC Photo Size — 20 KB Minimum, 200 KB Maximum",
    metaDescription:
      "UPSC photo size: JPG from 20 KB to 200 KB. 20 KB is the minimum, not the target. Set both limits and resize the photo in your browser.",
    keywords: "upsc photo size 20kb, upsc photo size in kb, compress photo for upsc online",
    h1: "UPSC photo size: 20 KB to 200 KB",
    lead: "In the UPSC instructions, 20 KB is the smallest photo allowed and 200 KB is the largest. The button opens the compressor with both limits set.",
    sections: [
      {
        h2: "What the UPSC instructions say",
        table: {
          headers: ["Upload", "File size", "Other rules"],
          rows: [
            ["Photograph", "20–200 KB, JPG", "Plain white background, face at least three quarters of the picture"],
            ["Signature", "20–100 KB, JPG", "Three signatures in black ink, one below the other, 350 to 500 pixels"],
            ["Live photo", "Taken in the form", "Must look like the photo that you upload"],
          ],
        },
        paragraphs: [
          "These rules are from UPSC's instructions for its common application form, read on 24 December 2026. They give no pixel size for the photograph. Pages that ask for 200 × 230 pixels describe other exams.",
        ],
      },
      {
        h2: "Do not compress it to 20 KB",
        paragraphs: [
          "Many people aim for 20 KB because they have seen this number. A file of 19 KB is refused, and one of 21 KB looks worse than it needs to. Use 100 to 180 KB. The face is clearer, and the system has less trouble when it compares it with your live photo.",
        ],
      },
      {
        h2: "Before you upload",
        list: [
          "Use a recent photo. Your beard, glasses and hair should look as they do now.",
          "Look straight at the camera, with even light and no shadow on the wall.",
          "Keep the same look for the live photo, and for the exam day too.",
          'For the signature sheet, use the <a href="/upsc-photo-signature-resizer/">UPSC photo and signature page</a>.',
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a fixed pixel size for the UPSC photo?",
        a: "The instructions we read give only a file size for the photograph. A picture of about 600 × 750 pixels fits easily between 20 and 200 KB and is clear.",
      },
      {
        q: "What if my photo is below 20 KB?",
        a: "It has too few pixels or was compressed too much. Go back to the original camera file. Saving a small file again at a higher quality makes it larger but not clearer.",
      },
    ],
  },
  {
    file: "ssc-photo-20kb.html",
    path: "/ssc-photo-20kb/",
    kb: 20,
    minKb: 10,
    w: 709,
    h: 236,
    metaTitle: "SSC Photo & Signature Size 2026 — What to Upload",
    metaDescription:
      "SSC CGL and CHSL 2026 take your photo live in the form. Only the signature is uploaded: 10–20 KB JPEG. Resize it here in your browser.",
    keywords: "ssc photo size 20kb, ssc signature size 20kb, ssc cgl photo size kb, ssc chsl signature",
    h1: "SSC photo and signature size (20 KB)",
    lead: "SSC no longer asks you to upload a photo file for CGL and CHSL. The form takes a live photo. The 20 KB limit is for your signature, and the button opens the compressor for it.",
    sections: [
      {
        h2: "What changed",
        paragraphs: [
          "Older SSC forms wanted a photo of 20 to 50 KB. In the 2026 notices for CGL and CHSL, the photo is taken with your phone or webcam while you fill in the form. A file from a studio cannot be used for it.",
          "The signature is still a file. It must be a JPEG of 10 to 20 KB, about 6.0 cm wide and 2.0 cm high. One annexure of the CGL notice gives 4.0 × 2.0 cm, so follow the size shown on the upload screen.",
        ],
      },
      {
        h2: "Get ready for the live photo",
        list: [
          "Choose a place with a plain, light wall and light from the front.",
          "Look straight at the camera with your whole face inside the frame.",
          "Take off your cap and mask, and avoid reflections on glasses.",
          "Allow the camera when the browser or the app asks for it.",
        ],
      },
      {
        h2: "Make the signature file",
        list: [
          "Sign on white paper with a pen in the colour that your notice names.",
          "Photograph it and crop close to the signature. The shape should be three times as wide as it is high.",
          "Open the preset. It uses 709 × 236 pixels, which is 6 × 2 cm at 300 DPI.",
          "Check that the result is between 10 and 20 KB.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a 20 KB photo for SSC CGL 2026?",
        a: "No photo file is uploaded in the CGL and CHSL 2026 forms. Another SSC exam can have its own rules, so read the part about photo and signature in its notice.",
      },
      {
        q: "Why was my SSC signature rejected?",
        a: "Common reasons are a blurred picture, a signature that is very small on a large white sheet, and a file outside 10 to 20 KB. Crop closer and try again.",
      },
    ],
  },
  {
    file: "neet-photo-50kb.html",
    path: "/neet-photo-50kb/",
    kb: 200,
    minKb: 10,
    metaTitle: "NEET Photo Size in KB — 10 to 200 KB, Free Resizer",
    metaDescription:
      "NEET UG 2026 accepts a photo of 10–200 KB and a signature of 10–100 KB in JPG. 50 KB also works. Resize yours privately in the browser.",
    keywords: "neet photo size 50kb, neet photo size in kb, neet ug photo compressor, compress neet photo online",
    h1: "NEET photo size: 10 KB to 200 KB",
    lead: "The NEET UG 2026 bulletin allows a photo of up to 200 KB. A 50 KB file is accepted too, but you do not have to go that low.",
    sections: [
      {
        h2: "NEET UG 2026 upload rules",
        table: {
          headers: ["Upload", "File size", "Details"],
          rows: [
            ["Photograph", "10–200 KB, JPG", "White background, 80% face, ears visible"],
            ["Signature", "10–100 KB, JPG", "Full signature on white paper"],
            ["Live photo", "Taken in the form", "Compared with your other photo"],
          ],
        },
        paragraphs: [
          "The 2026 bulletin asked for a photo taken after 1 January 2026. Expect a similar rule for 2027, and read the new bulletin when NTA publishes it.",
        ],
      },
      {
        h2: "How to frame the face",
        paragraphs: [
          "For 80% face, the head from chin to hair should fill about four fifths of the height. In a picture of 531 pixels, that is about 425 pixels. Both ears must be visible, so move long hair behind them.",
          'The <a href="/passport-size-photo/">passport photo maker</a> has a guide for the head and gives a 3.5 × 4.5 cm picture. Zoom in a little more than its guide shows.',
        ],
      },
      {
        h2: "Which file size to choose",
        paragraphs: [
          "Choose 100 to 180 KB. It is clear on the admit card and safely below the limit. Use 50 KB only if your internet connection is so slow that the upload stops.",
          'You also need prints on the exam day. For the larger one, see our <a href="/neet-jee-photo-postcard-converter/">postcard size page</a>.',
        ],
      },
    ],
    faqs: [
      {
        q: "Can I wear glasses in the NEET photo?",
        a: "If you always wear them, clear glasses are normally accepted when your eyes can be seen without reflections. Dark glasses are not. The bulletin for your year has the final rule.",
      },
      {
        q: "Can I use a selfie?",
        a: "Better not. A phone held close makes the nose larger and the ears hard to see. Ask somebody to stand about one and a half metres away and then crop.",
      },
    ],
  },
  {
    file: "jee-photo-50kb.html",
    path: "/jee-photo-50kb/",
    kb: 200,
    minKb: 10,
    metaTitle: "JEE Main Photo Size in KB — 10 to 200 KB Resizer",
    metaDescription:
      "JEE Main 2027 takes a colour photo of 10–200 KB and a signature of 10–100 KB. Resize both in your browser. JEE Advanced has its own rules.",
    keywords: "jee main photo size 50kb, jee main photo size in kb, jee photo compressor, reduce jee photo kb",
    h1: "JEE Main photo size: 10 KB to 200 KB",
    lead: "JEE Main 2027 accepts a colour photo between 10 KB and 200 KB. The button opens the compressor with these limits, and 50 KB is also inside them.",
    sections: [
      {
        h2: "JEE Main 2027 at a glance",
        list: [
          "<strong>Photo:</strong> 10 to 200 KB, in colour, white background, face about 80% of the picture.",
          "<strong>Signature:</strong> 10 to 100 KB.",
          "<strong>Live photo:</strong> also taken while you fill in the form.",
        ],
        paragraphs: ["We read these limits in the JEE Main 2027 information on 24 December 2026."],
      },
      {
        h2: "JEE Advanced is a separate form",
        paragraphs: [
          "It is run by an IIT and not by NTA. We could not confirm its photo limits for 2027, so we do not give a number here. Keep your original photo. When registration opens, make a new copy that follows its brochure.",
        ],
      },
      {
        h2: "One photo, several uses",
        table: {
          headers: ["Use", "Copy to make"],
          rows: [
            ["JEE Main form", "JPG, 100–180 KB"],
            ["Exam day", "Prints of the same photo, 3.5 × 4.5 cm"],
            ["JEE Advanced or counselling", "New copy with the limits in that brochure"],
            ["Your own archive", "The camera file, never compressed"],
          ],
        },
        paragraphs: [
          'Print from the original and not from the small copy. The <a href="/passport-size-photo/">passport photo maker</a> puts several prints on one sheet.',
        ],
      },
    ],
    faqs: [
      {
        q: "Should I compress the JEE photo to 50 KB?",
        a: "You can, but there is no reason to. The limit is 200 KB, and a larger file keeps more detail of your face for the check at the exam centre.",
      },
      {
        q: "Can I change the photo after I submit the form?",
        a: "NTA usually opens a short correction window, but it does not let you change every field. Look at the preview carefully before you pay.",
      },
    ],
  },
  {
    file: "ibps-photo-20kb.html",
    path: "/ibps-photo-20kb/",
    kb: 50,
    minKb: 20,
    w: 200,
    h: 230,
    metaTitle: "IBPS Photo Size — 200×230 px, 20 KB to 50 KB",
    metaDescription:
      "IBPS PO and Clerk photo: 200×230 pixels, 20–50 KB. Signature 140×60 pixels, 10–20 KB. Open the preset and resize in your browser.",
    keywords: "ibps photo size 20kb, ibps photo dimension 200x230, bank exam photo compressor",
    h1: "IBPS photo — 200×230 px, 20 to 50 KB",
    lead: "The IBPS notice asks for a photo of 20 to 50 KB, so 20 KB is the lower limit. The button sets both limits and the 200 × 230 pixel size.",
    sections: [
      {
        h2: "Rules in the IBPS 2026 notices",
        table: {
          headers: ["Upload", "Pixels (preferred)", "File size"],
          rows: [
            ["Photograph, 4.5 × 3.5 cm", "200 × 230", "20–50 KB"],
            ["Signature, black ink", "140 × 60", "10–20 KB"],
            ["Live photo", "Taken in the form", "Not a file"],
          ],
        },
        paragraphs: [
          'You also upload a left thumb impression and a handwritten declaration. The presets for the photo, signature and thumb are together on the <a href="/ibps-sbi-photo-thumb-resizer/">IBPS and SBI page</a>.',
        ],
      },
      {
        h2: "The usual problem: the file is too small",
        paragraphs: [
          `A picture of 200 × 230 pixels has only 46,000 pixels. With a plain white wall, a good JPG can fall below the minimum of 20 KB. To reach 20 KB, the picture needs about ${((20 * 1024 * 8) / 46000).toFixed(1)} bits for each pixel, and that is high quality.`,
          "Use a sharp original and do not blur the background. If the result is still too small, set 300 × 345 pixels. It has the same shape, and 200 × 230 is described as preferred.",
        ],
      },
      {
        h2: "Common reasons for rejection",
        list: [
          "The signature is in capital letters.",
          "The photo and the signature were uploaded in each other's place.",
          "A cap or dark glasses hide part of the face. Religious head cover is allowed if the face is visible.",
          "The photo is a picture of a printed photo, with reflections on it.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does SBI use the same photo size as IBPS?",
        a: "SBI's notices have used the same photo size in the past. It runs its own recruitment, so check the annexure of the SBI notice for your exam.",
      },
      {
        q: "Is 200 × 230 the width or the height first?",
        a: "The width comes first. The photo is 200 pixels wide and 230 pixels high, so it is a little taller than it is wide.",
      },
    ],
  },
  {
    file: "pan-card-photo-20kb.html",
    path: "/pan-card-photo-20kb/",
    kb: 20,
    w: 197,
    h: 276,
    metaTitle: "PAN Card Photo Size 20 KB — Resize for Protean (NSDL)",
    metaDescription:
      "Resize a PAN photo to 3.5×2.5 cm at 200 DPI and 20 KB or less, and the signature to 10 KB. Private browser tool, not a government site.",
    keywords: "pan card photo 20kb, pan card photo size, pan application photo size, compress pan photo online",
    h1: "PAN card photo — 20 KB",
    lead: "Protean (earlier NSDL) lists a colour photo of 3.5 × 2.5 cm at 200 DPI with a maximum of 20 KB. The button sets this size as 197 × 276 pixels.",
    sections: [
      {
        h2: "Sizes for the Protean form",
        table: {
          headers: ["Upload", "Paper size", "Pixels at 200 DPI", "Maximum"],
          rows: [
            ["Photo, colour", "3.5 cm high, 2.5 cm wide", "197 × 276", "20 KB"],
            ["Signature", "2 cm high, 4.5 cm wide", "354 × 157", "10 KB"],
          ],
        },
        paragraphs: [
          "Another page of the same company says 50 KB for each file. A file that follows the smaller limit is accepted under both rules, so we use the smaller one.",
        ],
      },
      {
        h2: "If you apply through UTIITSL",
        paragraphs: [
          'We could not confirm the current UTIITSL limits from an official page. Read the numbers next to its upload button and type them into the <a href="/reduce-image-size-in-kb/">KB tool</a>. The shape and the resolution are different from the Protean form, so make a new file from the original photo.',
        ],
      },
      {
        h2: "Do you need a photo at all?",
        list: [
          "<strong>Instant e-PAN with Aadhaar:</strong> no photo upload. The photo comes from your Aadhaar record.",
          "<strong>Application with e-KYC:</strong> usually no upload, for the same reason.",
          "<strong>Application with scanned documents:</strong> photo, signature and documents are uploaded.",
          "<strong>Paper form:</strong> two printed photos are glued to the form.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will the photo on the card look as small as this file?",
        a: "Yes. The picture on the card is only about 2.5 cm wide. 197 pixels over that width is 200 DPI, which looks normal in print.",
      },
      {
        q: "Can I sign with a blue pen?",
        a: "Use black. It gives a clear picture at 10 KB. The signature must stay inside its box and must not touch the edge.",
      },
    ],
  },
  {
    file: "passport-photo-200x230.html",
    path: "/passport-photo-200x230/",
    kb: 50,
    w: 200,
    h: 230,
    metaTitle: "Photo 200×230 Pixels — Resize Online, 20–50 KB",
    metaDescription:
      "Resize a photo to 200×230 pixels for bank exam forms. See how it differs from a 3.5×4.5 cm passport photo and what an Indian passport needs.",
    keywords: "photo 200x230, passport photo 200x230, 200x230 pixel photo, 3.5cm x 4.5cm photo online",
    h1: "Resize a photo to 200×230 pixels",
    lead: "200 × 230 pixels is the photo size of bank exam forms such as IBPS. It is not the size for an Indian passport. The button opens the resizer with this size set.",
    sections: [
      {
        h2: "200 × 230 pixels and 3.5 × 4.5 cm are not the same",
        table: {
          headers: ["Size", "Width divided by height", "Used for"],
          rows: [
            ["200 × 230 pixels", (200 / 230).toFixed(2), "IBPS and similar exam forms"],
            ["413 × 531 pixels (3.5 × 4.5 cm at 300 DPI)", (413 / 531).toFixed(2), "Printed passport-style photos"],
            ["630 × 810 pixels", (630 / 810).toFixed(2), "Indian passport applications abroad"],
          ],
        },
        paragraphs: [
          "The first shape is wider. If you force a 3.5 × 4.5 cm photo into it, the face becomes wide, or the top and bottom are cut. Crop from the original photo each time.",
        ],
      },
      {
        h2: "Photo for an Indian passport",
        list: [
          "<strong>In India:</strong> you do not upload a photo. The passport centre takes it during your appointment.",
          "<strong>Children under four:</strong> bring a printed photo of 4.5 × 3.5 cm with a white background.",
          "<strong>At an Indian mission abroad:</strong> several missions ask for 630 × 810 pixels, a white background and a face that fills 80 to 85%. Read the page of your own mission.",
        ],
      },
      {
        h2: "How to resize without a stretched face",
        list: [
          'Cut the photo to the shape 20 : 23 with the <a href="/image-cropper/">image cropper</a>.',
          "Open the preset on this page and choose the cropped file.",
          "Compare the result with the original. The face should have the same shape.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many centimetres are 200 × 230 pixels?",
        a: "It depends on the print resolution. At 300 DPI it is about 1.7 × 1.9 cm. At 145 DPI it is about 3.5 × 4.0 cm. A form that counts pixels does not care about centimetres.",
      },
      {
        q: "Where can I make a printed passport photo?",
        a: "Use our passport size photo tool. It has the 35 × 45 mm size, a guide for the head and a sheet with several copies for printing.",
      },
    ],
  },
  {
    file: "upi-qr-fixed-amount.html",
    path: "/upi-qr-fixed-amount/",
    kb: null,
    toolHref: "/upi-payment-link-generator/?am=500",
    metaTitle: "UPI QR Code with Fixed Amount — Free Generator",
    metaDescription:
      "Make a UPI QR code or payment link with the amount already filled in. Learn what pa, pn, am and tn mean. ToolHQ does not handle the money.",
    keywords: "upi qr code fixed amount, upi pay link with amount, upi://pay am generator india",
    h1: "UPI QR code with a fixed amount",
    lead: "Your customer scans the code and the amount is already there. The button opens the generator with ₹500 as an example, which you can change.",
    sections: [
      {
        h2: "What is inside the code",
        paragraphs: ["A UPI QR code is a short text. This one asks for ₹500: <code>upi://pay?pa=shop@bank&amp;pn=Shop&amp;am=500.00&amp;cu=INR&amp;tn=Invoice%2042</code>"],
        table: {
          headers: ["Part", "Meaning", "Example"],
          rows: [
            ["pa", "UPI ID that receives the money", "shop@bank"],
            ["pn", "Name shown to the payer", "Shop"],
            ["am", "Amount in rupees", "500.00"],
            ["cu", "Currency, always INR", "INR"],
            ["tn", "Short note", "Invoice 42"],
          ],
        },
      },
      {
        h2: "Fixed amount or open amount?",
        list: [
          "<strong>Fixed:</strong> society maintenance, event tickets, one invoice, a course fee. Nobody types a wrong number.",
          "<strong>Open:</strong> a shop counter, tips or donations, where each payment is different.",
        ],
        paragraphs: ["Make a new code for each invoice and put the invoice number in the note. It then appears in the payment details, and you can match payments more easily."],
      },
      {
        h2: "Test it before you print",
        list: [
          "Scan the code with a second phone and check the name and the amount.",
          "Send ₹1 to the same UPI ID to be sure that it reaches the right account.",
          "Print the code at least 3 cm wide, with white space around it.",
          "Look at a printed code in a public place now and then. Somebody can put another sticker over it.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I add a fixed amount to a UPI link?",
        a: "Add am= with the amount, for example upi://pay?pa=shop@bank&pn=Shop&am=500.00&cu=INR. The amount is in rupees with two decimals. The generator does this for you.",
      },
      {
        q: "Can the customer change the amount?",
        a: "Many UPI apps lock the amount when it is part of the code, but not all of them. Check the amount you received before you hand over the goods.",
      },
      {
        q: "Does ToolHQ take a fee or see the payment?",
        a: "No. We only create the text and the picture. The payment goes from the customer's UPI app to your bank account.",
      },
    ],
  },
];

/** Pixel size and bits per pixel for a file of `kb` kilobytes. */
function bpp(kb, w, h) {
  return [`${w} × ${h}`, ((kb * 1024 * 8) / (w * h)).toFixed(1)];
}
function bppRows(kb, sizes) {
  return sizes.map(([w, h, note]) => [...bpp(kb, w, h), note]);
}

export const kbPresetPageSeo = Object.fromEntries(
  IMAGE_KB_PRESETS.map((p) => [
    p.file,
    {
      metaTitle: p.metaTitle,
      metaDescription: p.metaDescription,
      keywords: p.keywords,
      sitemapPriority: "0.85",
      sitemapChangefreq: "monthly",
      directAnswer: p.lead,
      sections: p.sections,
      faqs: p.faqs,
      related: p.toolHref?.startsWith("/upi")
        ? [
            { href: "/upi-payment-link-generator/", label: "UPI payment link generator" },
            { href: "/upi-id-format/", label: "UPI ID format checker" },
            { href: "/qr-code-generator/", label: "QR code generator" },
            { href: "/india-invoice/", label: "GST invoice template" },
          ]
        : [
            { href: "/reduce-image-size-in-kb/", label: "Reduce image size in KB" },
            { href: "/compress-photo-to-20kb/", label: "Compress photo to 20 KB" },
            { href: "/compress-photo-to-50kb/", label: "Compress photo to 50 KB" },
            { href: "/compress-signature-10-20kb/", label: "Compress signature" },
            { href: "/upsc-photo-size-20kb/", label: "UPSC photo size" },
            { href: "/passport-photo-200x230/", label: "Photo 200×230 pixels" },
            { href: "/compress-pdf-under-200kb/", label: "Compress PDF under 200 KB" },
            { href: "/passport-size-photo/", label: "Passport size photo" },
          ].filter((r) => r.href !== p.path),
    },
  ]),
);
