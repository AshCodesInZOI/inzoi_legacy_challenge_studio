// Header, footer and language for the legal pages (same look as the studio).
(function () {
  const LANGS = [['en', 'English'], ['fr', 'Français'], ['de', 'Deutsch'], ['es', 'Español'], ['it', 'Italiano'], ['pt', 'Português (Brasil)'], ['ru', 'Русский'], ['ja', '日本語'], ['ko', '한국어'], ['zh', '简体中文']];
  const LOC = { en: 'en-US', fr: 'fr-FR', de: 'de-DE', es: 'es-ES', it: 'it-IT', pt: 'pt-BR', ru: 'ru-RU', ja: 'ja-JP', ko: 'ko-KR', zh: 'zh-CN' };
  const BASE = {
    en: { by_ash: 'by AshCodes', f_made: 'Made by AshCodes for the inZOI community.', f_links: 'Links', f_game: 'Official inZOI website', f_code: 'Source code on GitHub', f_discord: 'Join the Discord server', privacy: 'Privacy', terms: 'Terms', f1: 'Fan-made, unofficial website',
      f2: 'inZOI Legacy Challenge Studio is a community fan project. It is not affiliated with, endorsed or sponsored by KRAFTON, Inc. or inZOI Studio.',
      f3: 'inZOI and its content are trademarks and property of KRAFTON, Inc. Game terms use the names from the game (December 2026).' },
    fr: { by_ash: 'par AshCodes', f_made: 'Créé par AshCodes pour la communauté inZOI.', f_links: 'Liens', f_game: 'Site officiel d’inZOI', f_code: 'Code source sur GitHub', f_discord: 'Rejoindre le serveur Discord', privacy: 'Confidentialité', terms: 'Conditions', f1: 'Site fanmade, non officiel',
      f2: "inZOI Legacy Challenge Studio est un projet de fan pour la communauté. Il n'est ni affilié, ni approuvé, ni sponsorisé par KRAFTON, Inc. ou inZOI Studio.",
      f3: 'inZOI et ses contenus sont des marques et propriétés de KRAFTON, Inc. Les termes du jeu reprennent les noms du jeu (décembre 2026).' }
  };
  const BACK = { en: 'Back to the studio', fr: 'Retour au studio', de: 'Zurück zum Studio', es: 'Volver al estudio', it: 'Torna allo studio', pt: 'Voltar ao estúdio', ru: 'Вернуться в студию', ja: 'スタジオに戻る', ko: '스튜디오로 돌아가기', zh: '返回工作室' };
  const has = c => !!document.querySelector(`section[data-lang="${c}"]`);
  let lang = 'en';
  try { lang = localStorage.getItem('zoiLegacy.lang') || (navigator.language || 'en').slice(0, 2).toLowerCase(); } catch (e) { }
  if (!has(lang)) lang = 'en';
  const t = k => (BASE[lang] || window.LEGACY_T?.[lang]?.ui || {})[k] || window.LEGACY_T?.[lang]?.ui?.[k] || BASE.en[k];
  const FL = window.LEGACY_FLAGS || {};
  const $ = id => document.getElementById(id);
  const logo = () => `<a class="logo" href="./"><img src="logo.svg" alt="" width="38" height="38"><span>inZOI <b>Legacy Challenge</b> Studio<small>${t('by_ash')}</small></span></a>`;
  function render() {
    document.documentElement.lang = LOC[lang] || lang;
    document.querySelectorAll('section[data-lang]').forEach(s => s.hidden = s.dataset.lang !== lang);
    $('lh').innerHTML = `<div class="wrap">${logo()}<div class="navr"><a class="btn back" href="./">${BACK[lang] || BACK.en}</a><div class="langdd"><button type="button" class="langb" id="langBtn" aria-haspopup="listbox" aria-expanded="false" title="${(LANGS.find(x => x[0] === lang) || LANGS[0])[1]}">${FL[lang] || ''}<span>${lang.toUpperCase()}</span></button><ul class="langl" id="langList" role="listbox" hidden>${LANGS.filter(([c]) => has(c)).map(([c, n]) => `<li><button type="button" class="${c === lang ? 'on' : ''}" data-v="${c}" role="option" aria-selected="${c === lang}" lang="${LOC[c]}">${FL[c] || ''}<span>${n}</span></button></li>`).join('')}</ul></div></div></div>`;
    $('lf').innerHTML = `<div class="wrap"><div class="fbrand">${logo()}<p>${t('f_made')}</p></div><nav class="fcol"><strong>${t('f_links')}</strong><a href="https://playinzoi.com/" target="_blank" rel="noopener">${t('f_game')}</a><a href="https://discord.gg/ZHGhrWQkhG" target="_blank" rel="noopener">${t('f_discord')}</a><a href="https://github.com/AshCodesInZOI/inzoi_legacy_challenge_studio" target="_blank" rel="noopener">${t('f_code')}</a><a href="privacy.html">${t('privacy')}</a><a href="terms.html">${t('terms')}</a></nav><div class="flegal"><strong>${t('f1')}</strong><p>${t('f2')}</p><p>${t('f3')}</p></div></div>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('#langBtn'), o = e.target.closest('#langList button');
    if (b) { const l = $('langList'); l.hidden = !l.hidden; b.setAttribute('aria-expanded', !l.hidden); return; }
    if (o) { lang = o.dataset.v; try { localStorage.setItem('zoiLegacy.lang', lang); } catch (x) { } render(); $('langBtn').focus(); return; }
    if (!e.target.closest('.langdd') && $('langList')) $('langList').hidden = true;
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('langList') && !$('langList').hidden) { $('langList').hidden = true; $('langBtn').focus(); } });
  render();
})();
