/* ============ এখানে শুধু এই অংশটুকু এডিট করুন ============ */
const CONFIG = {
  githubOwner: "YOUR_GITHUB_USERNAME",     // আপনার GitHub ইউজারনেম
  githubRepo: "YOUR_REPOSITORY_NAME",      // রিপোজিটরির নাম (যেখানে Release আছে)
  apkExtension: ".apk",
  refreshMinutes: 5,                       // কত মিনিট পর পর সংখ্যা আপডেট হবে
  minAndroid: "",                          // যেমন: "Android 8.0 বা তার উপরে" (খালি রাখলে সাধারণ বাক্য দেখাবে)
  privacyUrl: "",                          // Privacy Policy লিংক (খালি থাকলে GitHub repo-তে যাবে)
  contactUrl: "",                          // খালি থাকলে "Contact Developer" ডেভেলপার সেকশনে যাবে
  waMessage: "Hello Imran, I want to know more about OTsheet Pro.",
  developer: {
    name: "Imran Hossain",
    designation: "Android App Developer",
    role: "Founder & Developer of OTsheet Pro",
    image: "assets/developer.png",
    whatsappNumber: "8801306288846",
    whatsappDisplay: "01306288846",
    facebook: "https://www.facebook.com/profile.php?id=61575253654812"
  }
};
/* ======================================================== */

const API = `https://api.github.com/repos/${CONFIG.githubOwner}/${CONFIG.githubRepo}/releases?per_page=100`;
const REPO_URL = `https://github.com/${CONFIG.githubOwner}/${CONFIG.githubRepo}`;
const $ = (s) => document.querySelector(s);
const isApk = (a) => a.name.toLowerCase().endsWith(CONFIG.apkExtension.toLowerCase());
const bn = (n) => new Intl.NumberFormat("bn-BD").format(n);

async function getReleases() {
  const res = await fetch(API, { headers: { Accept: "application/vnd.github+json" } });
  if (res.status === 404) throw new Error("repo_not_found");
  if (res.status === 403) throw new Error("rate_limit");
  if (!res.ok) throw new Error("http_" + res.status);
  const list = await res.json();
  return list
    .filter((r) => !r.draft && !r.prerelease)
    .sort((a, b) => new Date(b.published_at) - new Date(a.published_at));
}

function latestApk(releases) {
  for (const r of releases) {
    const asset = (r.assets || []).find(isApk);
    if (asset) return { release: r, asset };
  }
  return null;
}

async function loadStats() {
  const dl = $("#statDownloads"), ver = $("#statVersion");
  try {
    const releases = await getReleases();
    const found = latestApk(releases);
    if (!found) throw new Error("no_apk");
    const total = releases.reduce(
      (sum, r) => sum + (r.assets || []).filter(isApk).reduce((s, a) => s + a.download_count, 0), 0);
    dl.className = ""; dl.textContent = bn(total);
    ver.className = ""; ver.textContent = found.release.tag_name || found.release.name;
  } catch (e) {
    const msg = e.message === "no_apk" ? "এখনো APK আপলোড হয়নি" : "তথ্য পাওয়া যায়নি";
    [dl, ver].forEach((el) => { el.className = "error"; el.textContent = msg; });
  }
}

function setMsg(text, type) {
  document.querySelectorAll(".dl-msg").forEach((p) => { p.textContent = text; p.className = "dl-msg " + (type || ""); });
}

async function startDownload(btn) {
  if (CONFIG.githubOwner.startsWith("YOUR_")) {
    setMsg("script.js ফাইলে CONFIG-এ আপনার GitHub ইউজারনেম ও রিপোজিটরির নাম দিন।", "err");
    return;
  }
  btn.setAttribute("aria-busy", "true");
  setMsg("সর্বশেষ ভার্সন খোঁজা হচ্ছে…");
  try {
    const found = latestApk(await getReleases());
    if (!found) throw new Error("no_apk");
    setMsg(`ডাউনলোড শুরু হচ্ছে (${found.release.tag_name})…`, "ok");
    const a = document.createElement("a");
    a.href = found.asset.browser_download_url;
    a.download = found.asset.name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(loadStats, 4000);
  } catch (e) {
    const map = {
      no_apk: "এখনো কোনো প্রকাশিত Release-এ APK ফাইল পাওয়া যায়নি।",
      repo_not_found: "রিপোজিটরি পাওয়া যায়নি। CONFIG ঠিক আছে কি না দেখুন (রিপোজিটরি Public হতে হবে)।",
      rate_limit: "GitHub-এর অনুরোধ সীমা শেষ। কিছুক্ষণ পর আবার চেষ্টা করুন।"
    };
    setMsg(map[e.message] || "ইন্টারনেট সংযোগ বা সার্ভারে সমস্যা হয়েছে। আবার চেষ্টা করুন।", "err");
  } finally {
    btn.removeAttribute("aria-busy");
  }
}

document.querySelectorAll(".js-download").forEach((b) =>
  b.addEventListener("click", (e) => { e.preventDefault(); startDownload(b); }));

/* Mobile menu */
const burger = $("#burger"), menu = $("#menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false");
}));

/* Lightbox */
const lb = $("#lightbox"), lbImg = $("#lbImg");
let lastFocus;
document.querySelectorAll(".shot").forEach((b) => b.addEventListener("click", () => {
  lastFocus = b; lbImg.src = b.dataset.full; lbImg.alt = b.dataset.alt;
  lb.hidden = false; $("#lbClose").focus();
}));
const closeLb = () => { lb.hidden = true; lbImg.src = ""; if (lastFocus) lastFocus.focus(); };
$("#lbClose").addEventListener("click", closeLb);
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) closeLb(); });

/* Scroll reveal */
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  items.forEach((el) => io.observe(el));
} else items.forEach((el) => el.classList.add("in"));

/* Footer links, FAQ, year */
$("#year").textContent = new Date().getFullYear();
$("#lnkRepo").href = REPO_URL;
$("#lnkPrivacy").href = CONFIG.privacyUrl || REPO_URL;
$("#lnkContact").href = CONFIG.contactUrl || "#developer";

/* Developer section */
const dev = CONFIG.developer;
const waUrl = "https://wa.me/" + dev.whatsappNumber + "?text=" + encodeURIComponent(CONFIG.waMessage);
$("#devName").textContent = dev.name;
$("#devRole").textContent = dev.designation + " • " + dev.role;
const devImg = $("#devImg");
devImg.alt = dev.name + " – ডেভেলপারের ছবি";
devImg.onerror = () => { devImg.hidden = true; $("#devFallback").hidden = false; };
devImg.src = dev.image;
$("#devWa").href = $("#lnkWa").href = waUrl;
$("#devWa").title = $("#lnkWa").title = "WhatsApp: " + dev.whatsappDisplay;
$("#devFb").href = $("#lnkFb").href = dev.facebook;
if (CONFIG.minAndroid) $("#faqAndroid").textContent = CONFIG.minAndroid + " চালিত ফোনে অ্যাপটি চলবে।";

/* Init */
loadStats();
setInterval(loadStats, CONFIG.refreshMinutes * 60 * 1000);
