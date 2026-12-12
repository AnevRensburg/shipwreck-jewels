// Site settings — edit these, no other code changes needed.
window.SJ_CONFIG = {
  // Social links: leave "" until the accounts exist (links then point to the waitlist).
  instagram: "https://www.instagram.com/shipwreckjewels/",
  tiktok: "",      // e.g. "https://www.tiktok.com/@shipwreckjewels"
  pinterest: "",

  // Waitlist → Google Form "Shipwreck Jewels waitlist" (in Ané's Google Drive).
  // action: the form's .../formResponse URL; the entry.* IDs are the form's question IDs.
  googleForm: {
    action: "https://docs.google.com/forms/d/e/1FAIpQLSebmQBi72-udNsmxkqh6D1CNTI-RgGJlLFh7wC26wWXM6_yRg/formResponse",
    contact: "entry.605016402",   // How can we reach you? (required)
    rings: "entry.1591449041",    // Which rings do you want? (required)
    name: "entry.1731817646",     // First name (optional)
    consent: "entry.1174844319",  // Can we contact you about the launch? (required tick box)
    consentValue: "Yes, contact me about the Shipwreck Jewels launch. I've read the privacy policy."
  },

  // Testing: hovering a ring card shows its hidden filter attributes. Set to false before launch.
  showTagsOnHover: true,

  // Used for the "Edit this brand book" link on brand.html.
  repo: "AnevRensburg/shipwreck-jewels",
  branch: "main"
};
