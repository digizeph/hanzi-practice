import { pinyin } from "pinyin-pro";

const HANZI = /\p{Script=Han}/u;

export function annotateText(text) {
  const characters = Array.from(text);
  const pronunciations = pinyin(text, {
    toneType: "symbol",
    type: "array",
    nonZh: "consecutive",
  });

  const annotated = [];
  let characterIndex = 0;

  for (const pronunciation of pronunciations) {
    const character = characters[characterIndex];
    if (character && HANZI.test(character)) {
      annotated.push({ character, pinyin: pronunciation || character, chinese: true });
      characterIndex += 1;
      continue;
    }

    // pinyin-pro returns consecutive non-Chinese content as one item. Preserve it
    // as one readable span rather than repeating its trailing characters.
    const plainText = String(pronunciation);
    annotated.push({ character: plainText, pinyin: "", chinese: false });
    characterIndex += Array.from(plainText).length;
  }

  return annotated;
}
