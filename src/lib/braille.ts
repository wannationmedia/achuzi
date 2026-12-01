/**
 * Uncontracted (Grade 1) Unicode Braille for Latin text.
 * Used for the on-screen Braille view (helpers, learners, embosser export).
 * Blind users on a refreshable Braille display get Braille through their
 * screen reader (TalkBack / VoiceOver / NVDA), which this app fully labels.
 */
const LETTERS: Record<string, string> = {
  a: "⠁", b: "⠃", c: "⠉", d: "⠙", e: "⠑", f: "⠋", g: "⠛", h: "⠓", i: "⠊", j: "⠚",
  k: "⠅", l: "⠇", m: "⠍", n: "⠝", o: "⠕", p: "⠏", q: "⠟", r: "⠗", s: "⠎", t: "⠞",
  u: "⠥", v: "⠧", w: "⠺", x: "⠭", y: "⠽", z: "⠵",
};
const PUNCT: Record<string, string> = {
  ",": "⠂", ";": "⠆", ":": "⠒", ".": "⠲", "!": "⠖", "?": "⠦", "'": "⠄", "-": "⠤",
  "(": "⠐⠣", ")": "⠐⠜", '"': "⠦",
};
const DIGITS = "jabcdefghi"; // 0-9 map onto a-j after the number sign
const NUMBER_SIGN = "⠼";
const CAPITAL = "⠠";

export function toBraille(text: string): string {
  let out = "";
  let inNumber = false;
  for (const raw of text.normalize("NFD").replace(/[̀-ͯ]/g, "")) {
    if (/[0-9]/.test(raw)) {
      if (!inNumber) out += NUMBER_SIGN;
      inNumber = true;
      out += LETTERS[DIGITS[Number(raw)]];
      continue;
    }
    inNumber = false;
    const lower = raw.toLowerCase();
    if (LETTERS[lower]) {
      out += (raw !== lower ? CAPITAL : "") + LETTERS[lower];
    } else if (PUNCT[raw]) {
      out += PUNCT[raw];
    } else if (/\s/.test(raw)) {
      out += raw === "\n" ? "\n" : "⠀";
    }
  }
  return out;
}
