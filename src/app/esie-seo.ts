import { faqs } from "./esie-content";

// Search titles, descriptions and paths for each page.
export const esieSeo = {
  "home": {
    "path": "/",
    "title": "Buy Property in Cape Town from Abroad | ESIE",
    "description": "Buying property in Cape Town from abroad? ESIE connects international buyers with trusted legal, tax, finance and property specialists, from start to finish."
  },
  "about": {
    "path": "/about",
    "title": "About ESIE | Cape Town Property Help for Buyers Abroad",
    "description": "ESIE Property Solutions is a Cape Town service built for people buying South African property from abroad, bringing together the right specialists for every part of the purchase."
  },
  "services": {
    "path": "/services",
    "title": "Services for Foreign Property Buyers in Cape Town | ESIE",
    "description": "Finding the right home, non-resident finance and repatriation, legal and transfer support, ownership structures, tax and accounting: choose only the support you need."
  },
  "explore": {
    "path": "/explore",
    "title": "Where to Buy Property in Cape Town: 20 Areas | ESIE",
    "description": "From Sea Point and Camps Bay to Stellenbosch and Hermanus: 20 places international buyers look at in Cape Town and the Winelands."
  },
  "faq": {
    "path": "/faq",
    "title": "Buying Property in South Africa as a Foreigner: FAQs",
    "description": "Can foreigners buy in South Africa? Mortgages, buying remotely, costs, moving money and tax: straight answers for international buyers."
  },
  "contact": {
    "path": "/contact",
    "title": "Contact ESIE | Request a Call About Buying in Cape Town",
    "description": "Tell us what you are looking for and we will arrange an introductory call about buying property in Cape Town from abroad."
  },
  "privacy": {
    "path": "/privacy",
    "title": "Privacy Policy | ESIE Property Solutions",
    "description": "How ESIE Property Solutions collects, uses and protects your personal information, under POPIA and the UK and EU GDPR."
  }
};
/** The FAQ's search-engine data, built from the same answers visitors read (esie-content.ts). */
export const esieFaqSchema = faqs.map(([q, a]) => ({
  "@type": "Question",
  name: q,
  acceptedAnswer: { "@type": "Answer", text: a },
}));
