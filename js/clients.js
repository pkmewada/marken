// Clients page: one section per sector from CLIENT_GROUPS (js/clients-data.js), logos and text
// swapping sides on every other section. Loaded before main.js so its .reveal observer sees them.
(() => {
  const box = document.getElementById("cl-groups");
  if (!box) return;
  box.innerHTML = CLIENT_GROUPS.map((group, i) => `
    <section class="cl-group${i % 2 ? " cl-group--flip" : ""}" id="${group.slug}">
      <div class="container cl-group__inner">
        <ul class="client-logos cl-group__logos reveal">
          ${group.logos.map((logo) => clientLogoHTML(logo, true)).join("")}
          <li class="client-logo client-logo--more">&amp; Many More</li>
        </ul>
        <div class="cl-group__text reveal">
          <span class="cl-eyebrow">${String(i + 1).padStart(2, "0")} &middot; ${group.eyebrow}</span>
          <h2>${group.name}</h2>
          <p>${group.description}</p>
          <span class="cl-group__count">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">${group.icon}</svg>
            ${group.logos.length}+ clients
          </span>
        </div>
      </div>
    </section>`).join("");
})();
