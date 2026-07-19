import { describe, expect, it } from "vitest";
import { annotateText } from "../src/pinyin.js";

describe("annotateText", () => {
  it("puts tone-mark pinyin above Chinese characters", () => {
    expect(annotateText("你好")).toEqual([
      { character: "你", pinyin: "nǐ", chinese: true },
      { character: "好", pinyin: "hǎo", chinese: true },
    ]);
  });

  it("keeps English words readable without a pinyin label", () => {
    expect(annotateText("Hello!")).toEqual([
      { character: "Hello!", pinyin: "", chinese: false },
    ]);
  });

  it("keeps spaces as visible word breaks", () => {
    expect(annotateText("我 爱 猫").map((item) => item.character)).toEqual([
      "我", " ", "爱", " ", "猫",
    ]);
  });
});
