// Preguntas frecuentes de una página. El mismo arreglo arma lo que se ve y el
// FAQPage del JSON-LD, así el texto de los dos no se separa nunca.
export interface FaqItem {
  question: string;
  answer: string;
}

export function faqJsonLd(items: FaqItem[], pageUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    inLanguage: "es-AR",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
