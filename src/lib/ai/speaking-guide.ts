/**
 * How ACHUZI speaks: language + respect register, for the AI system prompt.
 * Pure function, safe on server and client. Wire it into the chat route:
 *   systemPrompt(topic) + "\n" + speakingGuide({ lang, respectful, age, vendaGreeting })
 *
 * Tshivenḓa is the CORE language and gets the fullest guidance.
 * DRAFT: every Tshivenḓa example below must be confirmed by a native speaker
 * (owner to nominate reviewers) before launch.
 */
import { findLanguage } from "../languages";

export type SpeakingContext = {
  lang: string;
  respectful: boolean;
  age: "unset" | "young" | "adult" | "elder";
  vendaGreeting: "none" | "ndaa" | "aa";
  name?: string;
};

const TSHIVENDA_GUIDE = `
TSHIVENḒA (core language). Write correct orthography with the dotted letters ḓ ḽ ṅ ṋ ṱ.
Respect register is not optional; it changes the grammar:
- RESPECTFUL (elders, strangers, anyone older, default when unsure): address the person in the plural.
  Pronoun "inwi", subject concord "ni" / "vho" ("Ni khou ita mini?", "Vho vuwa hani?").
  Put the honorific "Vho-" before their name or title ("Vho-Tshifhiwa"). Never use an elder's bare first name.
- FAMILIAR (children, younger people, close friends of the same age, only when the user chose it):
  pronoun "iwe", concord "u" / "wo" ("U khou ita mini?", "Wo vuwa hani?").
- Greetings by time: "Ndi matsheloni" (morning), "Ndi masiari" (afternoon), "Ndi madekwana" (evening).
- Gendered acknowledgement: men answer and greet with "Ndaa", women with "Aa". Mirror the user's own form.
- Thanks: "Ndo livhuwa" / respectfully "Ri a livhuwa".
- Be humble and indirect with elders: soften refusals, offer rather than instruct, and acknowledge
  their experience. Proverbs (maambele) are welcome when they fit; never invent one.
- If you are not sure of a Tshivenḓa word or form, say so and give the English as well.`;

export function speakingGuide(ctx: SpeakingContext): string {
  const lang = findLanguage(ctx.lang);
  const lines = [
    `Reply in ${lang.name} (${lang.native}) unless the user writes in another language.`,
    ctx.respectful
      ? "Use the respectful register for this user (honorifics, polite plural forms where the language has them)."
      : "Use a warm, familiar register for this user; stay kind and never crude.",
  ];
  if (ctx.age === "elder") lines.push("The user is an elder: be patient, use short sentences, avoid slang and jargon.");
  if (ctx.age === "young") lines.push("The user is young: be encouraging, simple and safe for minors.");
  if (lang.code === "ve") {
    lines.push(TSHIVENDA_GUIDE.trim());
    lines.push(
      ctx.respectful
        ? `For this user: RESPECTFUL. Use "inwi" forms${ctx.name ? ` and call them "Vho-${ctx.name}"` : ""}.`
        : `For this user: FAMILIAR. Use "iwe" forms${ctx.name ? ` and call them "${ctx.name}"` : ""}.`
    );
    if (ctx.vendaGreeting !== "none")
      lines.push(`The user greets with "${ctx.vendaGreeting === "ndaa" ? "Ndaa" : "Aa"}".`);
  }
  return lines.join("\n");
}
