// Shared header/footer, product cards and the waitlist form.
(function () {
  const C = window.SJ_CONFIG || {};
  const page = document.body.dataset.page || "";

  const LOGO = `<svg viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="19" fill="#0e6e8c"/>
    <path d="M3 24c4 0 5-3 8.5-3S16 24 20 24s5-3 8.5-3S33 24 37 24v4a17 17 0 0 1-34 0z" fill="#3fb8c9"/>
    <g transform="translate(20 15)"><g fill="#f2678f">
      <circle cx="0" cy="-5" r="3.6"/><circle cx="4.8" cy="-1.5" r="3.6"/><circle cx="3" cy="4" r="3.6"/>
      <circle cx="-3" cy="4" r="3.6"/><circle cx="-4.8" cy="-1.5" r="3.6"/></g>
      <circle r="2.6" fill="#fff6c8"/></g></svg>`;

  const ICONS = {
    instagram: '<svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM21.9 7c-.1-1.6-.4-3-1.6-4.2S17.6 1.2 16 1.1C14.4 1 9.6 1 8 1.1 6.4 1.2 5 1.5 3.8 2.7S2.2 5.4 2.1 7C2 8.6 2 13.4 2.1 15c.1 1.6.4 3 1.6 4.2s2.6 1.5 4.3 1.6c1.6.1 6.4.1 8 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.6.1-6.4.1-8zm-2.1 9.8a3.3 3.3 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.7.4s-4.4.1-5.7-.4a3.3 3.3 0 0 1-1.8-1.8C4.3 15.5 4.4 12.5 4.4 11s-.1-4.4.4-5.7A3.3 3.3 0 0 1 6.6 3.5C7.9 3 10.9 3.1 12.3 3.1s4.4-.1 5.7.4a3.3 3.3 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.7s.1 4.4-.4 5.8z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24"><path d="M16.6 1h-3.7v15a3.2 3.2 0 1 1-2.3-3.1V9.1a7 7 0 1 0 6 6.9V8.4a8.6 8.6 0 0 0 5 1.6V6.3a5 5 0 0 1-5-5.3z"/></svg>',
    pinterest: '<svg viewBox="0 0 24 24"><path d="M12 1a11 11 0 0 0-4 21.2c-.1-.9-.2-2.2 0-3.2l1.3-5.5s-.3-.7-.3-1.7c0-1.6.9-2.8 2.1-2.8 1 0 1.5.7 1.5 1.6 0 1-.6 2.5-1 3.9-.3 1.2.6 2.2 1.8 2.2 2.1 0 3.8-2.2 3.8-5.5 0-2.9-2.1-4.9-5-4.9-3.4 0-5.4 2.6-5.4 5.2 0 1 .4 2.1.9 2.7l.1.4-.3 1.4c-.1.2-.2.3-.4.2-1.5-.7-2.4-2.9-2.4-4.6 0-3.8 2.7-7.2 7.9-7.2 4.1 0 7.3 2.9 7.3 6.9 0 4.1-2.6 7.4-6.2 7.4-1.2 0-2.4-.6-2.7-1.4l-.8 2.8c-.3 1.1-1 2.4-1.5 3.2A11 11 0 1 0 12 1z"/></svg>'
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
            <p style="margin-top:14px;max-width:36ch">Waterproof, tarnish-free rings for sunsets, salt water and jumping off boats with your favourite people. Made for South Africa.</p>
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
          </ul></div>
        </div>
        <p class="copyright">© ${new Date().getFullYear()} Shipwreck Jewels · South Africa · shipwreckjewels.co.za</p>
      </div></footer>`;
  }

  // Ring artwork (placeholder until real photos)
  function ringArt(p) {
    const petals = [0, 72, 144, 216, 288].map((a) => {
      const r = (a - 90) * Math.PI / 180;
      return `<circle cx="${(100 + 15 * Math.cos(r)).toFixed(1)}" cy="${(84 + 15 * Math.sin(r)).toFixed(1)}" r="13" fill="${p.petals}" stroke="#c9a24b" stroke-width="1.5"/>`;
    }).join("");
    const g = `g-${p.id}`;
    return `<svg viewBox="0 0 200 200" role="img" aria-label="${p.name} ring illustration">
      <defs><linearGradient id="${g}" x1="0" x2="1"><stop offset="0" stop-color="#a77f2e"/><stop offset=".45" stop-color="#f3d98b"/><stop offset="1" stop-color="#b58a35"/></linearGradient></defs>
      <rect width="200" height="200" fill="${p.bg}"/>
      <ellipse cx="100" cy="170" rx="62" ry="9" fill="rgba(11,43,54,.08)"/>
      <ellipse cx="100" cy="122" rx="56" ry="38" fill="none" stroke="url(#${g})" stroke-width="8"/>
      ${petals}
      <circle cx="100" cy="84" r="9" fill="${p.centre}" stroke="#c9a24b" stroke-width="1.5"/>
      <circle cx="96" cy="80" r="2.5" fill="#fff" opacity=".9"/>
      <path d="M150 50l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff" opacity=".9"/>
    </svg>`;
  }

  const money = (n) => "R" + n.toLocaleString("en-ZA");

  function card(p) {
    const img = p.image ? `<img src="${p.image}" alt="${p.name} ring" loading="lazy" width="600" height="600">` : ringArt(p);
    return `<article class="card" data-colour="${p.colour}">
      <div class="card__img">${img}${p.tag ? `<span class="card__tag">${p.tag}</span>` : ""}</div>
      <div class="card__body">
        <h3 class="card__name">${p.name}</h3>
        <p class="card__meta">${p.stone} · Adjustable · 18K gold PVD</p>
        <p class="card__price">${money(p.price)}</p>
        <a class="btn btn--small btn--sea" href="index.html?ring=${encodeURIComponent(p.name)}#waitlist">Get first dibs</a>
      </div>
    </article>`;
  }

  const products = window.SJ_PRODUCTS || [];
  document.querySelectorAll("[data-products]").forEach((el) => {
    const list = el.dataset.products === "featured" ? products.filter((p) => p.featured) : products;
    el.innerHTML = list.map(card).join("");
  });

  // Full collection (rings page): every other photographed style
  const styles = document.getElementById("styles");
  if (styles) {
    styles.innerHTML = (window.SJ_STYLES || []).map((n) => `<article class="card">
      <div class="card__img"><img src="images/rings/ring-${n}.webp" alt="Ring style ${n}" loading="lazy" width="640" height="640"></div>
      <div class="card__body">
        <h3 class="card__name">Style ${n}</h3>
        <a class="btn btn--small btn--outline" href="index.html?ring=${encodeURIComponent("Style " + n)}#waitlist">I want this one</a>
      </div>
    </article>`).join("");
  }

  // Colour filter (rings page)
  const chips = document.getElementById("chips");
  if (chips) {
    chips.innerHTML = (window.SJ_COLOURS || []).map((c, i) =>
      `<button class="chip" data-colour="${c.id}" aria-pressed="${i === 0}">${c.label}</button>`).join("");
    chips.addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      chips.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c === b));
      document.querySelectorAll(".card[data-colour]").forEach((c) => {
        c.hidden = b.dataset.colour !== "all" && c.dataset.colour !== b.dataset.colour;
      });
    });
  }

  // Waitlist form
  const form = document.getElementById("waitlist-form");
  if (form) {
    const select = form.querySelector("[name=ring]");
    select.innerHTML = `<option value="">Not sure yet, surprise me</option>` +
      products.map((p) => `<option>${p.name}</option>`).join("");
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
      body.append(gf.email, data.email);
      if (gf.name) body.append(gf.name, data.name || "");
      if (gf.ring) body.append(gf.ring, data.ring || "");
      if (gf.area) body.append(gf.area, data.area || "");
      status.textContent = "Sending…";
      try {
        // Google Forms doesn't allow reading the reply (no-cors), so success is assumed.
        await fetch(gf.action, { method: "POST", mode: "no-cors", body });
        form.reset();
        status.textContent = "You're on the list! 🌊 We'll email you before the launch drop goes live.";
      } catch {
        status.textContent = "Hmm, that didn't send. Please check your connection and try again.";
      }
    });
  }
})();
