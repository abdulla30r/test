import { createRequire } from "module";
import { Router } from "express";

const require = createRequire(import.meta.url);
const chaptersIndex = require("quran-json/dist/chapters/en/index.json");

const router = Router();

router.get("/chapters", (req, res) => {
  res.json(chaptersIndex);
});

router.get("/chapters/:number", (req, res) => {
  try {
    const chapter = require(`quran-json/dist/chapters/en/${req.params.number}.json`);
    res.json(chapter);
  } catch {
    res.status(404).json({ error: "not found" });
  }
});

router.get("/search", (req, res) => {
  const q = (req.query.q || "").trim();
  if (!q) return res.json([]);
  const results = [];
  for (const idx of chaptersIndex) {
    const chapter = require(`quran-json/dist/chapters/en/${idx.id}.json`);
    for (const v of chapter.verses) {
      if (v.translation.includes(q) || v.text.includes(q)) {
        results.push({
          surahNumber: idx.id,
          ayahNumber: v.id,
          arabic: v.text,
          translation: v.translation,
          surahName: idx.transliteration,
        });
      }
    }
  }
  res.json(results);
});

export default router;
