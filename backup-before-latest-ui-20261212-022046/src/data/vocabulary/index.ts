import type { CefrLevel, VocabularyDomain } from "../../types";
import { A1_VOCABULARY_DOMAINS } from "./a1";
import { A2_VOCABULARY_DOMAINS } from "./a2";
import { B1_VOCABULARY_DOMAINS } from "./b1";
import { B2_VOCABULARY_DOMAINS } from "./b2";

export const VOCABULARY_DOMAINS: VocabularyDomain[] = [
  ...A1_VOCABULARY_DOMAINS,
  ...A2_VOCABULARY_DOMAINS,
  ...B1_VOCABULARY_DOMAINS,
  ...B2_VOCABULARY_DOMAINS,
];

export function getVocabularyDomainsByLevel(level: CefrLevel): VocabularyDomain[] {
  return VOCABULARY_DOMAINS.filter((d) => d.level === level);
}
