/** Glues short Russian prepositions and conjunctions to the next word, so that no line ends with them. */
export const tidy = (text: string) =>
  text
    .replace(/(?<=^|[\s(«])([а-яё]{1,2}|без|для|или|над|под|при|про)\s+/giu, "$1\u00a0")
    .replace(/(\d)\s+(?=[₽$€%]|\d{3}\b)/g, "$1\u00a0")
    .replace(/\s+([—–])/g, "\u00a0$1");
