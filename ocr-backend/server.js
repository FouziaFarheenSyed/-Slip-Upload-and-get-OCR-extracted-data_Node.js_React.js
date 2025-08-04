// const express = require('express');
// const multer = require('multer');
// const Tesseract = require('tesseract.js');
// const cors = require('cors');
// const path = require('path');
// const fs = require('fs');
// const XLSX = require('xlsx');

// const app = express();
// app.use(cors());
// app.use(express.json());

// const upload = multer({ dest: 'uploads/' });

// function extractFields(ocrText) {
//   const result = {
//     atmId: "",
//     date: "",
//     time: "",
//     location: "",
//     code: "",
//     cassette2: {},
//     cassette3: {},
//     cassette4: {},
//     totalAmount: 0
//   };

//   const lines = ocrText.split("\n").map(line => line.trim()).filter(line => line.length);

//   const atmIdLine = lines.find(line => /^\d{6,}/.test(line));
//   if (atmIdLine) {
//     result.atmId = atmIdLine.match(/\d{6,}/)?.[0] || "";
//   }

//   const dateTimeRegex = /(\d{2}[\/\-]\d{2}[\/\-]\d{2,4})[\s,]*(\d{2}:\d{2}:\d{2})/;
//   const dateTimeMatch = lines.join(" ").match(dateTimeRegex);
//   if (dateTimeMatch) {
//     result.date = dateTimeMatch[1];
//     result.time = dateTimeMatch[2];
//   }

//   const locIndex = lines.findIndex(line => /^\d{6,}\s+/.test(line));
//   if (locIndex >= 0) {
//     result.location = lines[locIndex].split(/\s+/).slice(1).join(" ");
//   }

//   const rspLine = lines.find(line => /RSP CODE/i.test(line));
//   if (rspLine) {
//     result.code = rspLine.split(":")[1]?.trim() || "";
//   }

//   const extractCassette = (lines, number, defaultDenom) => {
//     const idx = lines.findIndex(line => new RegExp(`CASSETTE\\s*${number}`, "i").test(line));
//     if (idx === -1) return {};

//     const cash = lines[idx + 1]?.match(/RS\.*\s*([\d.]+)/i)?.[1] || defaultDenom;
//     const beg = lines[idx + 2]?.match(/BEG\s*:\s*(\d+)/i)?.[1] || "";
//     const end = lines[idx + 2]?.match(/END\s*:\s*(\d+)/i)?.[1] || "";
//     const dsp = lines[idx + 3]?.match(/DSP\s*:\s*(\d+)/i)?.[1] || "";
//     const adj = lines[idx + 3]?.match(/ADJ\s*:\s*(\d+)/i)?.[1] || "";
//     const notes = beg && end ? parseInt(beg) - parseInt(end) : "";
//     const denom = parseInt(cash) || defaultDenom;
//     const amount = notes ? notes * denom : "";

//     return { cash, beg, end, dsp, adj, denom, notes, amount };
//   };

//   result.cassette2 = extractCassette(lines, 2, 100);
//   result.cassette3 = extractCassette(lines, 3, 500);
//   result.cassette4 = extractCassette(lines, 4, 200);

//   result.totalAmount = [result.cassette2, result.cassette3, result.cassette4]
//     .reduce((sum, c) => sum + (parseInt(c.amount) || 0), 0);

//   return result;
// }

// function parseRejectedSlip(text) {
//   const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
//   const result = {
//     type: "rejected",
//     date: "",
//     time: "",
//     lastCleared: "",
//     cassettes: {
//       cassette1: {},
//       cassette2: {},
//       cassette3: {},
//       cassette4: {}
//     },
//   };
//   for (const line of lines) {
//     if (line.includes("DATE-TIME")) {
//       const match = line.match(/(\d{2}\/\d{2}\/\d{2})\s+(\d{2}:\d{2})/);
//       if (match) {
//         result.date = match[1];
//         result.time = match[2];
//       }
//     }
//     if (line.includes("LAST CLEARED")) {
//       const match = line.match(/LAST CLEARED\s+(\d{2}\/\d{2}\/\d{2})\s+(\d{2}:\d{2})/);
//       if (match) {
//         result.lastCleared = `${match[1]} ${match[2]}`;
//       }
//     }
//   }
//   const labels = ["CASSETTE", "+REJECTED", "=REMAINING", "+DISPENSED", "=TOTAL"];
//   const type1Start = lines.findIndex((l) => l.includes("TYPE 1") && l.includes("TYPE 2"));
//   const type3Start = lines.findIndex((l) => l.includes("TYPE 3") && l.includes("TYPE 4"));
//   const extractCassetteValues = (startIndex, keys) => {
//     for (let i = 0; i < labels.length; i++) {
//       const parts = (lines[startIndex + 1 + i] || "").split(/\s+/);
//       const labelKey = labels[i].replace(/[+=]/g, '').toLowerCase();
//       result.cassettes[keys[0]][labelKey] = parseInt(parts[1] || "0") || 0;
//       result.cassettes[keys[1]][labelKey] = parseInt(parts[2] || "0") || 0;
//     }
//   };
//   if (type1Start !== -1) extractCassetteValues(type1Start, ["cassette1", "cassette2"]);
//   if (type3Start !== -1) extractCassetteValues(type3Start, ["cassette3", "cassette4"]);
//   return result;
// }
// module.exports = {
//   parseRejectedSlip,
// };

// app.post('/api/ocr/rejected', upload.single('image'), async (req, res) => {
//   if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

//   const imagePath = req.file.path;

//   try {
//     const { data: { text } } = await Tesseract.recognize(imagePath, 'eng');
//     fs.unlinkSync(imagePath);

//     const fields = extractFields(text);
//     res.json({ fields, text });
//   } catch (err) {
//     if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
//     res.status(500).json({ error: 'OCR failed' });
//   }
// });

// app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));



///////////////////////old///////////
// ✅ This version fixes the total mismatch issue from OCR misreads in rejected slips.

const express = require("express");
const multer = require("multer");
const Tesseract = require("tesseract.js");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const upload = multer({ dest: "uploads/" });

app.use(cors());
app.use(express.json());

function extractFields(ocrText) {
  const result = {
    atmId: "",
    date: "",
    time: "",
    location: "",
    code: "",
    cassette2: {},
    cassette3: {},
    cassette4: {},
    totalAmount: 0,
  };

  const lines = ocrText.split("\n").map(line => line.trim()).filter(Boolean);

  const atmIdLine = lines.find(line => /^\d{6,}/.test(line));
  if (atmIdLine) {
    result.atmId = atmIdLine.match(/\d{6,}/)?.[0] || "";
  }

  const dateTimeRegex = /(\d{2}[\/\-]\d{2}[\/\-]\d{2,4})[\s,]*(\d{2}:\d{2}:\d{2})/;
  const dateTimeMatch = lines.join(" ").match(dateTimeRegex);
  if (dateTimeMatch) {
    result.date = dateTimeMatch[1];
    result.time = dateTimeMatch[2];
  }

  const locIndex = lines.findIndex(line => /^\d{6,}\s+/.test(line));
  if (locIndex >= 0) {
    result.location = lines[locIndex].split(/\s+/).slice(1).join(" ");
  }

  const rspLine = lines.find(line => /RSP CODE/i.test(line));
  if (rspLine) {
    result.code = rspLine.split(":")[1]?.trim() || "";
  }

  const extractCassette = (lines, number, defaultDenom) => {
    const idx = lines.findIndex(line => new RegExp(`CASSETTE\\s*${number}`, "i").test(line));
    if (idx === -1) return {};

    const cash = lines[idx + 1]?.match(/RS\.*\s*([\d.]+)/i)?.[1] || defaultDenom;
    const beg = lines[idx + 2]?.match(/BEG\s*:\s*(\d+)/i)?.[1] || "";
    const end = lines[idx + 2]?.match(/END\s*:\s*(\d+)/i)?.[1] || "";
    const dsp = lines[idx + 3]?.match(/DSP\s*:\s*(\d+)/i)?.[1] || "";
    const adj = lines[idx + 3]?.match(/ADJ\s*:\s*(\d+)/i)?.[1] || "";
    const notes = beg && end ? parseInt(beg) - parseInt(end) : 0;
    const denom = parseInt(cash) || defaultDenom;
    const amount = notes * denom;

    return { cash, beg, end, dsp, adj, denom, notes, amount };
  };

  result.cassette2 = extractCassette(lines, 2, 100);
  result.cassette3 = extractCassette(lines, 3, 500);
  result.cassette4 = extractCassette(lines, 4, 200);

  result.totalAmount = [result.cassette2, result.cassette3, result.cassette4]
    .reduce((sum, c) => sum + (parseInt(c.amount) || 0), 0);

  return result;
}

function parseRejectedSlip(text) {
  const lines = text.split("\n").map(l => l.trim()).filter(Boolean);

  const result = {
    type: "rejected",
    date: "",
    time: "",
    lastCleared: "",
    cassettes: {
      cassette1: {},
      cassette2: {},
      cassette3: {},
      cassette4: {},
    },
  };

  for (const line of lines) {
    if (line.includes("DATE-TIME")) {
      const match = line.match(/(\d{2}\/\d{2}\/\d{2})\s+(\d{2}:\d{2})/);
      if (match) {
        result.date = match[1];
        result.time = match[2];
      }
    }
    if (line.includes("LAST CLEARED")) {
      const match = line.match(/(\d{2}\/\d{2}\/\d{2})\s+(\d{2}:\d{2})/);
      if (match) {
        result.lastCleared = `${match[1]} ${match[2]}`;
      }
    }
  }

  const parseCassetteBlock = (startIndex, cassetteKeys) => {
    const [cassetteA, cassetteB] = cassetteKeys;
    for (let i = 1; i <= 6; i++) {
      const line = (lines[startIndex + i] || "").toUpperCase();
      const numbers = line.match(/\d{1,5}/g) || [];
      const isRejected = /REJ/.test(line);
      const isRemaining = /MAIN|REMA|REME|REMN/.test(line);
      const isDispensed = /DISP/.test(line);
      const isTotal = /TOTAL|TOTL|T0TAL/.test(line);

      if (isRejected) {
        result.cassettes[cassetteA].rejected = parseInt(numbers[0]) || 0;
        result.cassettes[cassetteB].rejected = parseInt(numbers[1]) || 0;
      } else if (isRemaining) {
        result.cassettes[cassetteA].remaining = parseInt(numbers[0]) || 0;
        result.cassettes[cassetteB].remaining = parseInt(numbers[1]) || 0;
      } else if (isDispensed) {
        result.cassettes[cassetteA].dispensed = parseInt(numbers[0]) || 0;
        result.cassettes[cassetteB].dispensed = parseInt(numbers[1]) || 0;
      } else if (isTotal) {
        result.cassettes[cassetteA].total = parseInt(numbers[0]) || 0;
        result.cassettes[cassetteB].total = parseInt(numbers[1]) || 0;
      }
    }

    // Force total fallback if missing
    for (const key of [cassetteA, cassetteB]) {
      const c = result.cassettes[key];
      if (c.total === undefined || isNaN(c.total)) {
        c.total = (c.remaining || 0) + (c.dispensed || 0);
      }
    }
  };

  const type1Start = lines.findIndex(l => l.includes("TYPE 1") && l.includes("TYPE 2"));
  const type3Start = lines.findIndex(l => l.includes("TYPE 3") && l.includes("TYPE 4"));

  if (type1Start !== -1) parseCassetteBlock(type1Start, ["cassette1", "cassette2"]);
  if (type3Start !== -1) parseCassetteBlock(type3Start, ["cassette3", "cassette4"]);

  return result;
}

app.post("/api/ocr", upload.single("image"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  const imagePath = req.file.path;
  try {
    const { data: { text } } = await Tesseract.recognize(imagePath, "eng");
    fs.unlinkSync(imagePath);
    const fields = extractFields(text);
    res.json({ type: "indent", fields, text });
  } catch (err) {
    if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    res.status(500).json({ error: "OCR failed" });
  }
});

app.post("/api/ocr/rejected", upload.single("image"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  const imagePath = req.file.path;
  try {
    const { data: { text } } = await Tesseract.recognize(imagePath, "eng");
    fs.unlinkSync(imagePath);
    const fields = parseRejectedSlip(text);
    res.json({ type: "rejected", fields, text });
  } catch (err) {
    if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    res.status(500).json({ error: "OCR failed" });
  }
});

app.listen(5000, "0.0.0.0", () => {
  console.log("✅ Server running at 5000");
});



// ////////////////new///////////
// const express = require("express");
// const multer = require("multer");
// const Tesseract = require("tesseract.js");
// const cors = require("cors");
// const fs = require("fs");
// const path = require("path");

// const app = express();
// const upload = multer({ dest: "uploads/" });

// app.use(cors());
// app.use(express.json());

// // ---------- Indent Slip OCR Parsing ----------
// function extractFields(ocrText) {
//   const result = {
//     atmId: "",
//     date: "",
//     time: "",
//     location: "",
//     code: "",
//     cassette2: {},
//     cassette3: {},
//     cassette4: {},
//     totalAmount: 0,
//   };

//   const lines = ocrText
//     .split("\n")
//     .map((line) => line.trim())
//     .filter((line) => line.length);

//   const atmIdLine = lines.find((line) => /^\d{6,}/.test(line));
//   if (atmIdLine) {
//     result.atmId = atmIdLine.match(/\d{6,}/)?.[0] || "";
//   }

//   const dateTimeRegex = /(\d{2}[\/\-]\d{2}[\/\-]\d{2,4})[\s,]*(\d{2}:\d{2}:\d{2})/;
//   const dateTimeMatch = lines.join(" ").match(dateTimeRegex);
//   if (dateTimeMatch) {
//     result.date = dateTimeMatch[1];
//     result.time = dateTimeMatch[2];
//   }

//   const locIndex = lines.findIndex((line) => /^\d{6,}\s+/.test(line));
//   if (locIndex >= 0) {
//     result.location = lines[locIndex].split(/\s+/).slice(1).join(" ");
//   }

//   const rspLine = lines.find((line) => /RSP CODE/i.test(line));
//   if (rspLine) {
//     result.code = rspLine.split(":")[1]?.trim() || "";
//   }

//   const extractCassette = (lines, number, defaultDenom) => {
//     const idx = lines.findIndex((line) =>
//       new RegExp(`CASSETTE\\s*${number}`, "i").test(line)
//     );
//     if (idx === -1) return {};

//     const cash = lines[idx + 1]?.match(/RS\.*\s*([\d.]+)/i)?.[1] || defaultDenom;
//     const beg = lines[idx + 2]?.match(/BEG\s*:\s*(\d+)/i)?.[1] || "0";
//     const end = lines[idx + 2]?.match(/END\s*:\s*(\d+)/i)?.[1] || "0";
//     const dsp = lines[idx + 3]?.match(/DSP\s*:\s*(\d+)/i)?.[1] || "0";
//     const adj = lines[idx + 3]?.match(/ADJ\s*:\s*(\d+)/i)?.[1] || "0";

//     const notes = beg && end ? parseInt(beg) - parseInt(end) : 0;
//     const denom = parseInt(cash) || defaultDenom;
//     const amount = notes * denom;

//     return { cash, beg, end, dsp, adj, denom, notes, amount };
//   };

//   result.cassette2 = extractCassette(lines, 2, 100);
//   result.cassette3 = extractCassette(lines, 3, 500);
//   result.cassette4 = extractCassette(lines, 4, 200);

//   result.totalAmount = [
//     result.cassette2.amount || 0,
//     result.cassette3.amount || 0,
//     result.cassette4.amount || 0,
//   ].reduce((a, b) => a + b, 0);

//   return result;
// }

// // ---------- Rejected Slip OCR Parsing ----------
// function parseRejectedSlip(text) {
//   const lines = text
//     .split("\n")
//     .map((line) => line.trim())
//     .filter(Boolean);

//   const result = {
//     type: "rejected",
//     date: "",
//     time: "",
//     lastCleared: "",
//     cassettes: {
//       cassette1: {},
//       cassette2: {},
//       cassette3: {},
//       cassette4: {},
//     },
//   };

//   for (const line of lines) {
//     if (line.includes("DATE-TIME")) {
//       const match = line.match(/(\d{2}\/\d{2}\/\d{2})\s+(\d{2}:\d{2})/);
//       if (match) {
//         result.date = match[1];
//         result.time = match[2];
//       }
//     }

//     if (line.includes("LAST CLEARED")) {
//       const match = line.match(/LAST CLEARED\s+(\d{2}\/\d{2}\/\d{2})\s+(\d{2}:\d{2})/);
//       if (match) {
//         result.lastCleared = `${match[1]} ${match[2]}`;
//       }
//     }
//   }

//   const labels = ["CASSETTE", "+REJECTED", "=REMAINING", "+DISPENSED", "=TOTAL"];

//   const type1Start = lines.findIndex(
//     (l) => l.includes("TYPE 1") && l.includes("TYPE 2")
//   );
//   const type3Start = lines.findIndex(
//     (l) => l.includes("TYPE 3") && l.includes("TYPE 4")
//   );

//   const extractCassetteValues = (startIndex, keys) => {
//     for (let i = 0; i < labels.length; i++) {
//       const rawLine = lines[startIndex + 1 + i] || "";
//       const parts = rawLine.trim().split(/\s+/);
//       const labelKey = labels[i].replace(/[+=]/g, "").toLowerCase();

//       console.log(`Line: "${rawLine}" →`, parts);

//       result.cassettes[keys[0]][labelKey] = parts[1] ? parseInt(parts[1]) : 0;
//       result.cassettes[keys[1]][labelKey] = parts[2] ? parseInt(parts[2]) : 0;
//     }
//   };

//   if (type1Start !== -1)
//     extractCassetteValues(type1Start, ["cassette1", "cassette2"]);
//   if (type3Start !== -1)
//     extractCassetteValues(type3Start, ["cassette3", "cassette4"]);

//   return result;
// }

// // ---------- API Endpoints ----------

// // Indent OCR
// app.post("/api/ocr", upload.single("image"), async (req, res) => {
//   if (!req.file) return res.status(400).json({ error: "No file uploaded" });

//   const imagePath = req.file.path;

//   try {
//     const {
//       data: { text },
//     } = await Tesseract.recognize(imagePath, "eng");
//     fs.unlinkSync(imagePath);

//     const fields = extractFields(text);
//     res.json({ type: "indent", fields, text });
//   } catch (err) {
//     if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
//     res.status(500).json({ error: "OCR failed", details: err.message });
//   }
// });

// // Rejected OCR
// app.post("/api/ocr/rejected", upload.single("image"), async (req, res) => {
//   if (!req.file) return res.status(400).json({ error: "No file uploaded" });

//   const imagePath = req.file.path;

//   try {
//     const {
//       data: { text },
//     } = await Tesseract.recognize(imagePath, "eng");
//     fs.unlinkSync(imagePath);

//     const fields = parseRejectedSlip(text);
//     res.json({ type: "rejected", fields, text });
//   } catch (err) {
//     if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
//     res.status(500).json({ error: "OCR failed", details: err.message });
//   }
// });

// // ---------- Server Startup ----------
// app.listen(5000,  () => {
//   console.log("✅ Server running at http://localhost:5000");
// });
