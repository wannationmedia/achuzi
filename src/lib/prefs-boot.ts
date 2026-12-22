export const PREFS_KEY = "achuzi.prefs.v1";

/** Inline, dependency-free version for <head> (runs before React). */
export const PREFS_BOOT_SCRIPT = `(function(){try{var p=JSON.parse(localStorage.getItem(${JSON.stringify(
  PREFS_KEY
)})||"{}");var e=document.documentElement;if(p.lang)e.lang=p.lang;if(p.lang==="ar")e.dir="rtl";e.dataset.textsize=p.textSize||"md";e.dataset.contrast=p.contrast||"normal";e.dataset.motion=p.motion||"auto";e.dataset.readable=p.readableFont?"on":"off";e.dataset.bigtargets=p.bigTargets?"on":"off";}catch(_){}})();`;

