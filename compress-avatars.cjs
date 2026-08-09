#!/usr/bin/env node
/**
 * compress-avatars.cjs
 * ---------------------------------------------------------
 * يصغّر أبعاد صور الأفاتار (اللي بتتعرض في دايرة صغيرة زي صور العملاء
 * والقادة) لحجم فعلي مناسب (200x200) بدل ما تفضل بأبعاد ضخمة وهي
 * بتتعرض في مكان صغير جدًا في الموقع.
 *
 * طريقة الاستخدام:
 *   node compress-avatars.cjs
 *
 * (لازم تكون عامل npm install sharp --save-dev قبل كده)
 * ---------------------------------------------------------
 */

const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const AVATAR_SIZE = 200; // كافي جدًا لأي أفاتار دائري في الموقع

// الصور اللي محتاجة تصغير أبعاد فعلي (مش بس ضغط)
const AVATAR_FILES = [
  "src/assets/images/Home/client_1.png",
  "src/assets/images/Home/client_2.png",
  "src/assets/images/Home/client_3.png",
  "src/assets/images/Home/client_4.png",
  "src/assets/images/Home/client_5.png",
  "src/assets/images/Home/client_6.png",
  "src/assets/images/About us/Leaders Mr. David L. Zhang.jpg",
  "src/assets/images/About us/Leaders Mr. Yanguo Chen.jpg",
];

async function resizeAvatar(relativePath) {
  const filePath = path.resolve(relativePath);
  if (!fs.existsSync(filePath)) {
    console.warn(`⚠ Not found, skipping: ${relativePath}`);
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const before = fs.statSync(filePath).size;
  const buffer = fs.readFileSync(filePath);

  let image = sharp(buffer).resize({
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    fit: "cover",
  });

  let outputBuffer;
  if (ext === ".png") {
    outputBuffer = await image.png({ quality: 80, compressionLevel: 9 }).toBuffer();
  } else {
    outputBuffer = await image.jpeg({ quality: 80, mozjpeg: true }).toBuffer();
  }

  fs.writeFileSync(filePath, outputBuffer);
  const after = outputBuffer.length;
  console.log(
    `✔ ${relativePath}  ${(before / 1024).toFixed(1)}KB -> ${(after / 1024).toFixed(1)}KB`
  );
}

async function main() {
  console.log(`Resizing ${AVATAR_FILES.length} avatar image(s) to ${AVATAR_SIZE}x${AVATAR_SIZE}...\n`);
  for (const file of AVATAR_FILES) {
    await resizeAvatar(file);
  }
  console.log("\n✅ Done.");
}

main();
