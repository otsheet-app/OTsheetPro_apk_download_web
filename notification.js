// OTsheet Pro Notice Page — Firebase Realtime Database (modular SDK)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js";

// একই Firebase project-এর config admin.js-এও বসাতে হবে।
const firebaseConfig = {
  apiKey: "AIzaSyCghYwa6t1ZtMsmqbsidG8_ujwOVLsuDMo",
  authDomain: "otsheet-app.firebaseapp.com",
  databaseURL: "https://otsheet-app-default-rtdb.firebaseio.com",
  projectId: "otsheet-app",
  storageBucket: "otsheet-app.firebasestorage.app",
  messagingSenderId: "826942604523",
  appId: "1:826942604523:web:3b75d0112d37e84dcb6aae",
  measurementId: "G-RJQ42DDMQT"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const noticeList = document.getElementById("noticeList");
const noticeCount = document.getElementById("noticeCount");
const emptyMessage = document.getElementById("emptyMessage");
const noticeStatus = document.getElementById("noticeStatus");
const modal = document.getElementById("noticeModal");
const modalContent = document.getElementById("modalContent");
let notices = [];
let currentCategory = "all";

const categoryLabels = {
  important: "গুরুত্বপূর্ণ",
  update: "আপডেট",
  greeting: "শুভেচ্ছা",
  offer: "অফার"
};

function formatDate(value) {
  if (!value) return "তারিখ নেই";
  const date = new Date(Number(value));
  if (Number.isNaN(date.getTime())) return "তারিখ নেই";
  return date.toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric" });
}
function makeElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}
function renderNotices() {
  const filtered = notices.filter(n => currentCategory === "all" || n.category === currentCategory);
  noticeList.replaceChildren();
  noticeCount.textContent = `${filtered.length.toLocaleString("bn-BD")} টি`;
  emptyMessage.hidden = filtered.length !== 0;

  filtered.forEach(notice => {
    const card = makeElement("article", "notice-card");
    const visual = makeElement("div", `notice-color ${notice.color || "purple"}`, notice.icon || "📢");
    const body = makeElement("div", "notice-body");
    const label = makeElement("span", "notice-label", notice.label || categoryLabels[notice.category] || "নোটিশ");
    const title = makeElement("h3", "", notice.title || "শিরোনাম নেই");
    const description = makeElement("p", "", notice.description || "");
    const footer = makeElement("div", "notice-footer");
    const date = makeElement("span", "notice-date", `📅 ${formatDate(notice.createdAt)}`);
    const button = makeElement("button", "read-btn", "বিস্তারিত দেখুন →");
    button.type = "button";
    button.addEventListener("click", () => openNotice(notice));
    footer.append(date, button);
    body.append(label, title, description, footer);
    card.append(visual, body);
    noticeList.append(card);
  });
}
function openNotice(notice) {
  modalContent.replaceChildren();
  modalContent.append(
    makeElement("div", "modal-icon", notice.icon || "📢"),
    makeElement("span", "notice-label", notice.label || categoryLabels[notice.category] || "নোটিশ"),
    makeElement("h2", "", notice.title || "শিরোনাম নেই"),
    makeElement("p", "modal-date", `📅 ${formatDate(notice.createdAt)}`),
    makeElement("p", "modal-details", notice.full || notice.description || "")
  );
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}
function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}
document.querySelectorAll(".category-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category-btn").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    currentCategory = button.dataset.category;
    renderNotices();
  });
});
document.getElementById("closeModal").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });
document.getElementById("year").textContent = new Date().getFullYear();

onValue(ref(db, "notices"), snapshot => {
  notices = [];
  snapshot.forEach(child => {
    const value = child.val();
    if (value && value.active !== false) notices.push({ id: child.key, ...value });
  });
  notices.sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
  noticeStatus.hidden = true;
  renderNotices();
}, error => {
  console.error("Notice load error:", error);
  noticeStatus.hidden = false;
  noticeStatus.textContent = "নোটিশ লোড করা যায়নি। ইন্টারনেট ও Firebase Database Rules পরীক্ষা করুন।";
  emptyMessage.hidden = true;
});
