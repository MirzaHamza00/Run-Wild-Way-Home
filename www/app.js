// only in the Android app: studio splash, back button, number panel for testing
(() => {
  const d = (i) => document.getElementById(i), c = document.body.classList;
  const sp = d("splash");
  const off = () => { if (!sp.classList.contains("off")) { sp.classList.add("off"); setTimeout(() => sp.remove(), 600); } };
  sp.onclick = off;
  setTimeout(off, 2300);
  const key = (k) => dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true }));
  const shown = (e) => e && e.offsetParent !== null && getComputedStyle(e).visibility !== "hidden" && +getComputedStyle(e).opacity > 0;
  // returns 1 when the back button did something in the game
  window.BACK = () => {
    if (sp.isConnected && !sp.classList.contains("off")) return off(), 1;
    if (d("cfg").classList.contains("s") || d("day").classList.contains("s") || c.contains("shop")) return key("Escape"), 1;
    if (c.contains("ldg")) return 1;
    if (c.contains("home")) return 0;
    if (c.contains("tale")) return d("tlx").click(), 1;
    if (c.contains("over")) return d("tohome").click(), 1;
    if (c.contains("pz")) return d("pzw").click(), 1;
    if (!c.contains("cd")) key("Escape");
    return 1;
  };
  // tap the word "Graphics" in the settings three times: speed and picture size on the screen
  let n = 0, t = 0;
  d("cg").addEventListener("click", (e) => { n = e.timeStamp - t < 700 ? n + 1 : 1; t = e.timeStamp; if (n === 3) { n = 0; key("Escape"); setTimeout(() => key("i"), 80); } });
  const A = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
  if (A) A.addListener("backButton", () => window.BACK() || A.minimizeApp());
})();
