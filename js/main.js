// Shared header/footer, product cards and the waitlist form.
(function () {
  const C = window.SJ_CONFIG || {};
  const page = document.body.dataset.page || "";

  const LOGO = `<svg viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="19" fill="#1f6f8b"/>
    <path d="M3 24c4 0 5-3 8.5-3S16 24 20 24s5-3 8.5-3S33 24 37 24v4a17 17 0 0 1-34 0z" fill="#22b3b0"/>
    <g transform="translate(20 15)"><g fill="#f07f92">
      <circle cx="0" cy="-5" r="3.6"/><circle cx="4.8" cy="-1.5" r="3.6"/><circle cx="3" cy="4" r="3.6"/>
      <circle cx="-3" cy="4" r="3.6"/><circle cx="-4.8" cy="-1.5" r="3.6"/></g>
      <circle r="2.6" fill="#fff6c8"/></g></svg>`;

  const ICONS = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM21.9 7c-.1-1.6-.4-3-1.6-4.2S17.6 1.2 16 1.1C14.4 1 9.6 1 8 1.1 6.4 1.2 5 1.5 3.8 2.7S2.2 5.4 2.1 7C2 8.6 2 13.4 2.1 15c.1 1.6.4 3 1.6 4.2s2.6 1.5 4.3 1.6c1.6.1 6.4.1 8 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.6.1-6.4.1-8zm-2.1 9.8a3.3 3.3 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.7.4s-4.4.1-5.7-.4a3.3 3.3 0 0 1-1.8-1.8C4.3 15.5 4.4 12.5 4.4 11s-.1-4.4.4-5.7A3.3 3.3 0 0 1 6.6 3.5C7.9 3 10.9 3.1 12.3 3.1s4.4-.1 5.7.4a3.3 3.3 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.7s.1 4.4-.4 5.8z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16.6 1h-3.7v15a3.2 3.2 0 1 1-2.3-3.1V9.1a7 7 0 1 0 6 6.9V8.4a8.6 8.6 0 0 0 5 1.6V6.3a5 5 0 0 1-5-5.3z"/></svg>',
    pinterest: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 1a11 11 0 0 0-4 21.2c-.1-.9-.2-2.2 0-3.2l1.3-5.5s-.3-.7-.3-1.7c0-1.6.9-2.8 2.1-2.8 1 0 1.5.7 1.5 1.6 0 1-.6 2.5-1 3.9-.3 1.2.6 2.2 1.8 2.2 2.1 0 3.8-2.2 3.8-5.5 0-2.9-2.1-4.9-5-4.9-3.4 0-5.4 2.6-5.4 5.2 0 1 .4 2.1.9 2.7l.1.4-.3 1.4c-.1.2-.2.3-.4.2-1.5-.7-2.4-2.9-2.4-4.6 0-3.8 2.7-7.2 7.9-7.2 4.1 0 7.3 2.9 7.3 6.9 0 4.1-2.6 7.4-6.2 7.4-1.2 0-2.4-.6-2.7-1.4l-.8 2.8c-.3 1.1-1 2.4-1.5 3.2A11 11 0 1 0 12 1z"/></svg>'
  };
  const social = (k) => C[k] || "index.html#waitlist";

  // Header
  const nav = [
    ["index.html", "Home", "home"], ["rings.html", "Rings", "rings"],
    ["shipping.html", "Shipping & FAQ", "shipping"]
    // ["brand.html", "Our Brand", "brand"]  // hidden for now: brand book is private to Ané
  ];
  const header = document.getElementById("site-header");
  if (header) {
    header.outerHTML = `
      <div class="announce">Pre-launch: <a href="index.html#waitlist">join the waitlist</a> for first dibs on the launch drop 🌊</div>
      <header class="site-header"><div class="wrap">
        <a class="logo" href="index.html" aria-label="Shipwreck Jewels home">${LOGO}<span>Shipwreck <em>Jewels</em></span></a>
        <button class="nav-toggle" aria-expanded="false" aria-controls="nav" aria-label="Menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 7h18M3 12h18M3 17h18"/></svg>
        </button>
        <nav class="nav" id="nav">
          ${nav.map(([h, t, id]) => `<a href="${h}"${id === page ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
          <a class="btn btn--small" href="index.html#waitlist">Join the waitlist</a>
        </nav>
      </div></header>`;
    const btn = document.querySelector(".nav-toggle");
    const menu = document.getElementById("nav");
    btn.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
    menu.addEventListener("click", (e) => { if (e.target.tagName === "A") menu.classList.remove("open"); });
  }

  // Footer
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.outerHTML = `
      <footer class="site-footer"><div class="wrap">
        <div class="footer-grid">
          <div>
            <a class="logo" href="index.html" style="color:#fff">${LOGO}<span>Shipwreck <em>Jewels</em></span></a>
            <p style="margin-top:14px;max-width:36ch">Waterproof, tarnish-resistant rings for sunsets, salt water and jumping off boats with your favourite people. Made for South Africa.</p>
            <div class="socials">
              <a href="${social("instagram")}" aria-label="Instagram">${ICONS.instagram}</a>
              <a href="${social("tiktok")}" aria-label="TikTok">${ICONS.tiktok}</a>
              <a href="${social("pinterest")}" aria-label="Pinterest">${ICONS.pinterest}</a>
            </div>
          </div>
          <div><h3>Shop</h3><ul>
            <li><a href="rings.html">All rings</a></li>
            <li><a href="index.html#waitlist">Waitlist</a></li>
          </ul></div>
          <div><h3>Help</h3><ul>
            <li><a href="shipping.html">Shipping</a></li>
            <li><a href="shipping.html#care">Ring care</a></li>
            <li><a href="shipping.html#faq">FAQ</a></li>
            <li><a href="returns.html">Returns &amp; refunds</a></li>
            <li><a href="contact.html">Contact us</a></li>
          </ul></div>
          <div><h3>Legal</h3><ul>
            <li><a href="terms.html">Terms &amp; conditions</a></li>
            <li><a href="privacy.html">Privacy policy</a></li>
            <li><a href="cookies.html">Cookie policy</a></li>
            <li><a href="accessibility.html">Accessibility</a></li>
          </ul></div>
        </div>
        <p class="copyright">© ${new Date().getFullYear()} Shipwreck Jewels · Ané Janse van Rensburg (sole proprietor) · Durbanville, South Africa</p>
      </div></footer>`;
  }

  // Rings (data in js/products.js)
  const rings = window.SJ_RINGS || [];
  const label = (r) => r.name || "Style " + r.n;

  // Hidden ring attributes (tags in js/products.js) and how the filters name them.
  const FILTERS = [
    ["Shape", { flower: "Flowers", butterfly: "Butterflies", leaves: "Leaves & vines", heart: "Hearts", bow: "Bows",
      moon: "Moons", star: "Stars", crown: "Crowns" }],
    ["Style", { dangle: "Dangling charm", double: "Two bands", open: "Open wrap" }],
    ["Colour", { pink: "Pink", purple: "Purple & lilac", blue: "Blue", green: "Green", clear: "Clear & white",
      rainbow: "Rainbow", red: "Red", yellow: "Yellow" }]
  ];
  const tagLabel = (t) => { for (const [, opts] of FILTERS) if (opts[t]) return opts[t]; return t; };

  function card(r) {
    const tags = r.tags || [];
    const debug = C.showTagsOnHover && tags.length
      ? `<div class="card__tags" aria-hidden="true">${tags.map((t) => `<span>${tagLabel(t)}</span>`).join("")}</div>` : "";
    return `<article class="card" data-n="${r.n}">
      <div class="card__img"><img src="images/rings/ring-${r.n}.webp" alt="${label(r)} ring" loading="lazy" width="640" height="640">${debug}</div>
      <div class="card__body">
        <h3 class="card__name">${label(r)}</h3>
        ${r.price ? `<p class="card__price">R${r.price.toLocaleString("en-ZA")}</p>` : ""}
        <a class="btn btn--small btn--outline" href="index.html?ring=${encodeURIComponent(label(r))}#waitlist">I want this one</a>
      </div>
    </article>`;
  }

  document.querySelectorAll("[data-rings]").forEach((el) => {
    const list = el.dataset.rings === "featured" ? rings.filter((r) => r.featured) : rings;
    el.innerHTML = list.map(card).join("");
  });

  // Rings page: search + filters (OR within a group, AND across groups)
  const filterBox = document.getElementById("filters");
  if (filterBox) {
    const grid = document.querySelector("[data-rings]");
    const cards = [...grid.querySelectorAll(".card")];
    const byN = Object.fromEntries(rings.map((r) => [r.n, r]));
    const search = document.getElementById("ring-search");
    const count = document.querySelector(".shop__count");
    const clear = document.querySelector(".shop__clear");
    const empty = document.querySelector(".shop__empty");
    const toggle = document.querySelector(".filters-toggle");

    filterBox.innerHTML = FILTERS.map(([title, opts]) => {
      const items = Object.entries(opts)
        .map(([key, name]) => [key, name, rings.filter((r) => (r.tags || []).includes(key)).length])
        .filter(([, , n]) => n > 0)
        .map(([key, name, n]) => `<label class="filters__opt"><input type="checkbox" value="${key}" data-group="${title}"> ${name} <span>${n}</span></label>`)
        .join("");
      return `<fieldset class="filters__group"><legend>${title}</legend>${items}</fieldset>`;
    }).join("");

    const haystack = (r) => [label(r), ...(r.tags || []), ...(r.tags || []).map(tagLabel)].join(" ").toLowerCase();

    function apply() {
      const chosen = {};
      filterBox.querySelectorAll("input:checked").forEach((i) => (chosen[i.dataset.group] ||= []).push(i.value));
      const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      cards.forEach((c) => {
        const r = byN[c.dataset.n], tags = r.tags || [], hay = haystack(r);
        const ok = Object.values(chosen).every((keys) => keys.some((k) => tags.includes(k))) &&
          words.every((w) => hay.includes(w));
        c.hidden = !ok; if (ok) shown++;
      });
      const active = Object.keys(chosen).length > 0 || words.length > 0;
      count.textContent = `${shown} ${shown === 1 ? "ring" : "rings"}`;
      clear.hidden = !active;
      empty.hidden = shown > 0;
    }

    filterBox.addEventListener("change", apply);
    search.addEventListener("input", apply);
    clear.addEventListener("click", () => {
      filterBox.querySelectorAll("input:checked").forEach((i) => (i.checked = false));
      search.value = ""; apply();
    });
    toggle.addEventListener("click", () => {
      const open = filterBox.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
    // Phones have no hover: tap the photo to see the test attributes.
    grid.addEventListener("click", (e) => {
      const img = e.target.closest(".card__img");
      if (img && img.querySelector(".card__tags")) img.classList.toggle("show-tags");
    });
    apply();
  }

  document.querySelectorAll("[data-strip]").forEach((el) => {
    el.innerHTML = rings.filter((r) => r.featured).map((r) =>
      `<a href="rings.html"><img src="images/rings/ring-${r.n}.webp" alt="${label(r)} ring" loading="lazy" width="640" height="640"></a>`).join("");
  });

  // Waitlist form
  const form = document.getElementById("waitlist-form");
  if (form) {
    const select = form.querySelector("[name=ring]");
    select.innerHTML = `<option value="">Not sure yet, surprise me</option>` +
      rings.map((r) => `<option>${label(r)}</option>`).join("");
    const wanted = new URLSearchParams(location.search).get("ring");
    if (wanted) {
      if (![...select.options].some((o) => o.value === wanted)) select.add(new Option(wanted, wanted));
      select.value = wanted;
    }

    const status = form.querySelector(".form__status");
    const gf = C.googleForm || {};
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      if (!gf.action || !gf.email) {
        status.textContent = "Almost there! Our sign-up list opens very soon. Follow along on Instagram and TikTok in the meantime.";
        console.warn("Waitlist: set googleForm in js/config.js (see README).");
        return;
      }
      const body = new FormData();
      body.append(gf.email, data.contact);
      if (gf.name) body.append(gf.name, data.name || "");
      if (gf.ring) body.append(gf.ring, data.ring || "");
      if (gf.area) body.append(gf.area, data.area || "");
      status.textContent = "Sending…";
      try {
        // Google Forms doesn't allow reading the reply (no-cors), so success is assumed.
        await fetch(gf.action, { method: "POST", mode: "no-cors", body });
        form.reset();
        status.textContent = "You're on the list! 🌊 We'll be in touch before the launch drop goes live.";
      } catch {
        status.textContent = "Hmm, that didn't send. Please check your connection and try again.";
      }
    });
  }
})();
