// Social type quiz: checkout settings.
// Paste your store's checkout links here (Lemon Squeezy, Gumroad, Stripe Payment Links...).
// Leave a link empty and the page shows "Full reports coming soon" instead of a buy button.
// Lookup order: checkout[lang][type] → checkout[lang].default → checkout[type] → checkout.default
window.TYPE_REPORT = {
  price: { en: "$9", fr: "9 $" },
  priceNote: { en: "one-time · USD", fr: "paiement unique · USD" },
  checkout: {
    default: "",          // one link for every type, if you sell a single product
    // spark: "", connector: "", explorer: "", easygoer: "", anchor: "", observer: "",
    // curator: "", grounding: "", wildcard: "", storyteller: "", navigator: "", wavelength: ""
  }
};
