// ===== LANGUAGES: English source, Chinese and Malay tables filled in at build =====
const I18N = window.I18N_DATA || { zh: {}, ms: {} };
let LANG = 'en';
try { LANG = localStorage.getItem('afterclass_lang') || 'en'; } catch (e) {}
function T(s, p) {
  if (s == null) return s;
  let r = (LANG !== 'en' && I18N[LANG] && I18N[LANG][s]) || s;
  if (p) for (const k in p) r = r.split('{' + k + '}').join(p[k]);
  return r;
}
function setLang(l) {
  LANG = l;
  try { localStorage.setItem('afterclass_lang', l); } catch (e) {}
  document.documentElement.lang = l === 'zh' ? 'zh-Hans' : l;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = T(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = T(el.dataset.i18nPh); });
  document.querySelectorAll('.langs button').forEach(b => b.classList.toggle('sel', b.dataset.lang === l));
}

