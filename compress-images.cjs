#!/usr/bin/env node
/**
 * compress-images.js
 * ---------------------------------------------------------
 * يضغط كل صور PNG/JPG داخل مجلد معيّن (وكل المجلدات الفرعية بتاعته)
 * تلقائيًا، ويستبدل الصورة الأصلية بنسخة مضغوطة بنفس الاسم ونفس الامتداد
 * (يعني مش هتحتاج تعدل أي import في الكود بتاعك).
 *
 * بيتجاهل تمامًا: .gif  .mp4  .svg  .webp  (بيسيبهم زي ما هم)
 *
 * طريقة الاستخدام:
 *   1) npm install sharp --save-dev
 *   2) node compress-images.js "src/assets/images"
 *
 * ملاحظة: شغّل الأمر من داخل مجلد الفرونت إند (frontend)
 * ---------------------------------------------------------
 */

const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const TARGET_DIR = process.argv[2] || "./src/assets/images";
const MAX_WIDTH = 1920; // لو الصورة أعرض من كده، هيتم تصغيرها
const JPEG_QUALITY = 78;
const PNG_QUALITY = 78;

const SUPPORTED_EXT = [".png", ".jpg", ".jpeg"];

let totalBefore = 0;
let totalAfter = 0;
let processed = 0;
let skipped = 0;
let failed = 0;

/** يجمع كل مسارات الصور المؤهلة للضغط بشكل متكرر (recursive) */
function collectImageFiles(dir) {
  let results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(collectImageFiles(fullPath));
    } else {
      const ext = path.extname(entry.name).toLowerCase();
      if (SUPPORTED_EXT.includes(ext)) {
        results.push(fullPath);
      }
    }
  }
  return results;
}

/** يضغط صورة واحدة ويستبدلها في نفس المكان لو النسخة المضغوطة أصغر */
async function compressImage(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  try {
    const before = fs.statSync(filePath).size;
    const buffer = fs.readFileSync(filePath);
    let image = sharp(buffer);
    const metadata = await image.metadata();

    if (metadata.width && metadata.width > MAX_WIDTH) {
      image = image.resize({ width: MAX_WIDTH });
    }

    let outputBuffer;
    if (ext === ".png") {
      outputBuffer = await image
        .png({ quality: PNG_QUALITY, compressionLevel: 9 })
        .toBuffer();
    } else {
      outputBuffer = await image
        .jpeg({ quality: JPEG_QUALITY, mozjpeg: true })
        .toBuffer();
    }

    totalBefore += before;

    if (outputBuffer.length < before) {
      fs.writeFileSync(filePath, outputBuffer);
      totalAfter += outputBuffer.length;
      processed++;
      console.log(
        `✔ ${filePath}  ${(before / 1024).toFixed(1)}KB -> ${(
          outputBuffer.length / 1024
        ).toFixed(1)}KB`
      );
    } else {
      totalAfter += before;
      skipped++;
      console.log(`— ${filePath}  (already optimized, skipped)`);
    }
  } catch (err) {
    failed++;
    console.error(`✘ Failed: ${filePath} — ${err.message}`);
  }
}

async function main() {
  if (!fs.existsSync(TARGET_DIR)) {
    console.error(`❌ Directory not found: ${TARGET_DIR}`);
    process.exit(1);
  }

  console.log(`📂 Scanning: ${path.resolve(TARGET_DIR)}\n`);

  const files = collectImageFiles(TARGET_DIR);
  console.log(`Found ${files.length} image(s) to process (png/jpg/jpeg)\n`);

  for (const file of files) {
    await compressImage(file);
  }

  const savedKB = (totalBefore - totalAfter) / 1024;
  const savedMB = savedKB / 1024;
  const savedPct =
    totalBefore > 0 ? ((totalBefore - totalAfter) / totalBefore) * 100 : 0;

  console.log("\n---------------------------------------------");
  console.log(`✅ Done.`);
  console.log(`   Processed (compressed): ${processed}`);
  console.log(`   Skipped (already small): ${skipped}`);
  console.log(`   Failed: ${failed}`);
  console.log(
    `   Total size before: ${(totalBefore / 1024 / 1024).toFixed(2)} MB`
  );
  console.log(
    `   Total size after:  ${(totalAfter / 1024 / 1024).toFixed(2)} MB`
  );
  console.log(
    `   Saved: ${savedMB.toFixed(2)} MB (${savedPct.toFixed(1)}%)`
  );
  console.log("---------------------------------------------\n");
}

main();
