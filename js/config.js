// Site settings — edit these, no other code changes needed.
window.SJ_CONFIG = {
  // Social links: leave "" until the accounts exist (links then point to the waitlist).
  instagram: "",   // e.g. "https://www.instagram.com/shipwreckjewels"
  tiktok: "",      // e.g. "https://www.tiktok.com/@shipwreckjewels"
  pinterest: "",

  // Waitlist → Google Form (see README "Connect the waitlist").
  // action: the form's .../formResponse URL; the entry.* IDs come from a pre-filled link.
  googleForm: {
    action: "",       // "https://docs.google.com/forms/d/e/XXXX/formResponse"
    email: "",        // "entry.111111111"
    name: "",         // "entry.222222222"
    ring: "",         // "entry.333333333"
    area: ""          // "entry.444444444"
  },

  // Testing: hovering a ring card shows its hidden filter attributes. Set to false before launch.
  showTagsOnHover: true,

  // Used for the "Edit this brand book" link on brand.html.
  repo: "AnevRensburg/shipwreck-jewels",
  branch: "main"
};
