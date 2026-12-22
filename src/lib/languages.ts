/**
 * Language catalogue.
 *
 * Policy (owner decisions, 2026-12-01): every South African official language,
 * South African Sign Language, African languages and Arabic are FREE for
 * everyone, forever. French, Portuguese and other world languages are Pro and up.
 * Tshivenḓa is the CORE language: deepest treatment (respect register,
 * honorifics, greetings), see src/lib/ai/speaking-guide.ts.
 *
 * `ui` = how far the interface itself is translated:
 *   "full"  - every screen string translated
 *   "draft" - some strings translated, needs native-speaker review
 *   "none"  - the companion answers in this language, interface stays English
 */
export type LanguageTier = "free" | "pro";
export type LanguageGroup = "south-africa" | "africa" | "world";

export type Language = {
  code: string; // BCP-47
  name: string; // English name
  native: string; // endonym
  group: LanguageGroup;
  tier: LanguageTier;
  ui: "full" | "draft" | "none";
  rtl?: boolean;
  /** The core language: fullest support (Tshivenḓa). */
  core?: boolean;
};

export const LANGUAGES: Language[] = [
  // South Africa: all 12 official languages (incl. SASL), free
  { code: "en-ZA", name: "English", native: "English", group: "south-africa", tier: "free", ui: "full" },
  { code: "ve", name: "Tshivenda", native: "Tshivenḓa", group: "south-africa", tier: "free", ui: "draft", core: true },
  { code: "zu", name: "isiZulu", native: "isiZulu", group: "south-africa", tier: "free", ui: "none" },
  { code: "xh", name: "isiXhosa", native: "isiXhosa", group: "south-africa", tier: "free", ui: "none" },
  { code: "af", name: "Afrikaans", native: "Afrikaans", group: "south-africa", tier: "free", ui: "none" },
  { code: "nso", name: "Sepedi", native: "Sepedi", group: "south-africa", tier: "free", ui: "none" },
  { code: "tn", name: "Setswana (South Africa)", native: "Setswana", group: "south-africa", tier: "free", ui: "none" },
  { code: "st", name: "Sesotho (South Africa)", native: "Sesotho", group: "south-africa", tier: "free", ui: "none" },
  { code: "ts", name: "Xitsonga", native: "Xitsonga", group: "south-africa", tier: "free", ui: "none" },
  { code: "ss", name: "siSwati (South Africa)", native: "siSwati", group: "south-africa", tier: "free", ui: "none" },
  { code: "nr", name: "isiNdebele", native: "isiNdebele", group: "south-africa", tier: "free", ui: "none" },
  { code: "sfs", name: "South African Sign Language", native: "SASL", group: "south-africa", tier: "free", ui: "none" },

  // Rest of Africa: free
  { code: "ss-SZ", name: "siSwati (Eswatini)", native: "siSwati weEswatini", group: "africa", tier: "free", ui: "none" },
  { code: "st-LS", name: "Sesotho (Lesotho)", native: "Sesotho sa Lesotho", group: "africa", tier: "free", ui: "none" },
  { code: "tn-BW", name: "Setswana (Botswana)", native: "Setswana sa Botswana", group: "africa", tier: "free", ui: "none" },
  { code: "sn-x-karanga", name: "Karanga", native: "chiKaranga", group: "africa", tier: "free", ui: "none" },
  { code: "ar", name: "Arabic", native: "العربية", group: "africa", tier: "free", ui: "none", rtl: true },
  { code: "sw", name: "Kiswahili", native: "Kiswahili", group: "africa", tier: "free", ui: "none" },
  { code: "sn", name: "Shona", native: "chiShona", group: "africa", tier: "free", ui: "none" },
  { code: "ny", name: "Chichewa", native: "Chichewa", group: "africa", tier: "free", ui: "none" },
  { code: "nd", name: "Northern Ndebele", native: "isiNdebele (Zimbabwe)", group: "africa", tier: "free", ui: "none" },
  { code: "yo", name: "Yoruba", native: "Yorùbá", group: "africa", tier: "free", ui: "none" },
  { code: "ig", name: "Igbo", native: "Igbo", group: "africa", tier: "free", ui: "none" },
  { code: "ha", name: "Hausa", native: "Hausa", group: "africa", tier: "free", ui: "none" },
  { code: "am", name: "Amharic", native: "አማርኛ", group: "africa", tier: "free", ui: "none" },
  { code: "om", name: "Oromo", native: "Afaan Oromoo", group: "africa", tier: "free", ui: "none" },
  { code: "so", name: "Somali", native: "Soomaali", group: "africa", tier: "free", ui: "none" },
  { code: "rw", name: "Kinyarwanda", native: "Ikinyarwanda", group: "africa", tier: "free", ui: "none" },
  { code: "lg", name: "Luganda", native: "Luganda", group: "africa", tier: "free", ui: "none" },
  { code: "ln", name: "Lingala", native: "Lingála", group: "africa", tier: "free", ui: "none" },
  { code: "tw", name: "Twi", native: "Twi", group: "africa", tier: "free", ui: "none" },
  { code: "wo", name: "Wolof", native: "Wolof", group: "africa", tier: "free", ui: "none" },
  { code: "mg", name: "Malagasy", native: "Malagasy", group: "africa", tier: "free", ui: "none" },
  { code: "ti", name: "Tigrinya", native: "ትግርኛ", group: "africa", tier: "free", ui: "none" },

  // World languages: Pro
  { code: "fr", name: "French", native: "Français", group: "world", tier: "pro", ui: "none" },
  { code: "pt", name: "Portuguese", native: "Português", group: "world", tier: "pro", ui: "none" },
  { code: "es", name: "Spanish", native: "Español", group: "world", tier: "pro", ui: "none" },
  { code: "de", name: "German", native: "Deutsch", group: "world", tier: "pro", ui: "none" },
  { code: "zh", name: "Chinese (Mandarin)", native: "中文", group: "world", tier: "pro", ui: "none" },
  { code: "hi", name: "Hindi", native: "हिन्दी", group: "world", tier: "pro", ui: "none" },
  { code: "ja", name: "Japanese", native: "日本語", group: "world", tier: "pro", ui: "none" },
];

export const GROUP_LABEL: Record<LanguageGroup, string> = {
  "south-africa": "South Africa · free",
  africa: "Africa + Arabic · free",
  world: "World languages · Pro and up",
};

export function findLanguage(code: string): Language {
  return LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
}
