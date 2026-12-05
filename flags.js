// Small flags for the language menu (original drawings, 30 x 20). Emoji flags do not show on Windows.
(function () {
  const f = (inner) => `<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><clipPath id="fc"><rect width="30" height="20" rx="3"/></clipPath><g clip-path="url(#fc)">${inner}</g><rect width="30" height="20" rx="3" fill="none" stroke="#0002"/></svg>`;
  const tri = (a, b, c, v) => v
    ? `<rect width="10" height="20" fill="${a}"/><rect x="10" width="10" height="20" fill="${b}"/><rect x="20" width="10" height="20" fill="${c}"/>`
    : `<rect width="30" height="7" fill="${a}"/><rect y="6.67" width="30" height="7" fill="${b}"/><rect y="13.33" width="30" height="6.67" fill="${c}"/>`;
  const star = (cx, cy, r, rot) => {
    let p = '';
    for (let i = 0; i < 10; i++) {
      const a = (rot || 0) + Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.4 : r;
      p += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(2) + ' ' + (cy - rr * Math.sin(a)).toFixed(2);
    }
    return `<path d="${p}Z" fill="#ffde00"/>`;
  };
  const bars = (x, y, rot, pat) => `<g transform="translate(${x} ${y}) rotate(${rot})">${pat.map((broken, i) => broken
    ? `<rect x="-2.6" y="${-1.9 + i * 1.3}" width="2.2" height=".8" fill="#000"/><rect x=".4" y="${-1.9 + i * 1.3}" width="2.2" height=".8" fill="#000"/>`
    : `<rect x="-2.6" y="${-1.9 + i * 1.3}" width="5.2" height=".8" fill="#000"/>`).join('')}</g>`;
  window.LEGACY_FLAGS = {
    en: f('<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.6"/><path d="M15 0V20M0 10H30" stroke="#fff" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#c8102e" stroke-width="3.4"/>'),
    fr: f(tri('#0055a4', '#fff', '#ef4135', 1)),
    de: f(tri('#000', '#dd0000', '#ffce00')),
    es: f('<rect width="30" height="20" fill="#c60b1e"/><rect y="5" width="30" height="10" fill="#ffc400"/>'),
    it: f(tri('#009246', '#fff', '#ce2b37', 1)),
    pt: f('<rect width="30" height="20" fill="#009c3b"/><path d="M15 2.2L27.5 10L15 17.8L2.5 10Z" fill="#ffdf00"/><circle cx="15" cy="10" r="4.6" fill="#002776"/><path d="M10.6 9.2Q15 7.8 19.4 10.4" stroke="#fff" stroke-width=".9" fill="none"/>'),
    ru: f(tri('#fff', '#0039a6', '#d52b1e')),
    ja: f('<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/>'),
    ko: f('<rect width="30" height="20" fill="#fff"/><g transform="rotate(33.7 15 10)"><path d="M10 10A5 5 0 0 1 20 10Z" fill="#cd2e3a"/><path d="M10 10A5 5 0 0 0 20 10Z" fill="#0047a0"/><circle cx="12.5" cy="10" r="2.5" fill="#cd2e3a"/><circle cx="17.5" cy="10" r="2.5" fill="#0047a0"/></g>' +
      bars(5.4, 4.4, -56.3, [0, 0, 0]) + bars(24.6, 15.6, -56.3, [1, 1, 1]) + bars(24.6, 4.4, 56.3, [0, 1, 0]) + bars(5.4, 15.6, 56.3, [1, 0, 1])),
    zh: f('<rect width="30" height="20" fill="#de2910"/>' + star(5, 5, 3) + star(10, 2, 1, 0.9) + star(12, 4, 1, 0.5) + star(12, 7, 1, 0) + star(10, 9, 1, -0.4))
  };
})();
