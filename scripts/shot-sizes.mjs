// 상세 페이지 화면의 가로·세로 크기를 미리 재 둔다 (이미지가 늦게 떠도 글이 밀리지 않게)
import { readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const text = readFileSync("src/data/briefs.ts", "utf8");
const files = [...new Set([...text.matchAll(/\["([\w.-]+\.(?:webp|png|jpg))"/g)].map((m) => m[1]))].sort();
const out = {};
for (const f of files) {
  const { width, height } = await sharp(`public/detail__main/page3imgs/${f}`).metadata();
  out[f] = [width, height];
}
writeFileSync("src/data/shot-sizes.json", JSON.stringify(out, null, 2) + "\n");
console.log(`${files.length}장의 크기를 저장했습니다.`);
