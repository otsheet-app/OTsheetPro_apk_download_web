# OTsheet Pro – ওয়েবসাইট

কষ্টের টাকার নির্ভুল হিসাব। HTML + CSS + Vanilla JS, GitHub Pages-এ চলে।

## ছবি কোথায় বসবে
সব ছবি `assets/` ফোল্ডারে। একই নামে ফাইল বদলালেই হবে:
- `assets/developer.png` – আপনার ছবি (বর্গাকার হলে সবচেয়ে ভালো)
- `assets/screenshot-dashboard.png` – আরও অপশন / ড্যাশবোর্ড
- `assets/screenshot-calendar.png` – মাসিক ক্যালেন্ডার
- `assets/screenshot-salary.png` – বেতন ও ওভারটাইম সামারি
- `assets/logo.png`, `assets/favicon.png` – লোগো ও ফেভিকন

## প্রথমে যা এডিট করবেন
`script.js`-এর শুরুর `CONFIG`-এ `githubOwner` (আপনার GitHub ইউজারনেম) ও `githubRepo` (রিপোজিটরির নাম) বসান। Privacy Policy পেজ থাকলে `privacyUrl`-এ লিংক দিন।

## ডিপ্লয়মেন্ট টিউটোরিয়াল (ধাপে ধাপে)

### ১. GitHub রিপোজিটরি তৈরি
1. github.com-এ লগইন করুন → ডানে উপরে **+** → **New repository**।
2. নাম দিন (যেমন `otsheet-pro`), **Public** রাখুন, **Create repository** চাপুন।

### ২. ওয়েবসাইট ফাইল আপলোড
1. রিপোজিটরিতে **Add file → Upload files** চাপুন।
2. `index.html`, `style.css`, `script.js`, `404.html`, `README.md` এবং পুরো `assets` ফোল্ডার টেনে আনুন।
3. **Commit changes** চাপুন।

### ৩. GitHub Releases-এ APK আপলোড
1. রিপোজিটরির ডানে **Releases → Create a new release** চাপুন।
2. **Choose a tag**-এ ভার্সন লিখুন (যেমন `v1.0.0`) → **Create new tag**।
3. Title দিন (যেমন `OTsheet Pro v1.0.0`)।
4. নিচে APK ফাইল টেনে আনুন (ফাইলের নাম `.apk` দিয়ে শেষ হতে হবে)।
5. **Set as a pre-release** টিক দেবেন না, Draft রাখবেন না। তারপর **Publish release** চাপুন।

> ওয়েবসাইট শুধু প্রকাশিত (published), draft/pre-release নয় এমন রিলিজ দেখায়।

### ৪. GitHub Pages চালু
1. **Settings → Pages** যান।
2. Source: **Deploy from a branch**, Branch: **main**, Folder: **/ (root)** → **Save**।
3. ১–২ মিনিট পর `https://ইউজারনেম.github.io/রিপোজিটরি/` লিংকে সাইট খুলবে।

### ৫. কাস্টম ডোমেইন সংযোগ
1. **Settings → Pages → Custom domain**-এ আপনার ডোমেইন লিখুন (যেমন `www.yourdomain.com`) → **Save**।
2. ডোমেইন প্রোভাইডারের DNS সেটিংসে নিচের রেকর্ড দিন (ধাপ ৬)।

### ৬. DNS রেকর্ড
**www সাবডোমেইনের জন্য (সহজ):**
- Type: `CNAME`, Name/Host: `www`, Value: `আপনার-ইউজারনেম.github.io`

**মূল ডোমেইনের (apex) জন্য চারটি `A` রেকর্ড (Name: `@`):**
- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

DNS কার্যকর হতে কয়েক মিনিট থেকে ২৪ ঘণ্টা লাগতে পারে। এই মানগুলো GitHub-এর অফিসিয়াল ডকুমেন্টেশনে একবার মিলিয়ে নিন।

### ৭. HTTPS চালু
DNS ঠিক হলে **Settings → Pages**-এ **Enforce HTTPS** টিক দিন। (না দেখালে কিছুক্ষণ অপেক্ষা করুন।)

### ৮. ভবিষ্যতে নতুন APK আপডেট
1. **Releases → Draft a new release** চাপুন।
2. নতুন tag দিন (যেমন `v1.1.0`) এবং নতুন APK আপলোড করে **Publish** করুন।
3. ওয়েবসাইটে নিজে থেকেই নতুন ভার্সন ও APK লিংক আসবে। ডাউনলোড সংখ্যা সব প্রকাশিত রিলিজের APK ডাউনলোড যোগ করে দেখানো হয়।

### ৯. ওয়েবসাইটের কনটেন্ট আপডেট
1. রিপোজিটরিতে ফাইলটি খুলে ✏️ (Edit) চাপুন, বদলান, **Commit changes** করুন।
2. ১–২ মিনিটে সাইটে পরিবর্তন দেখা যাবে। ছবি বদলাতে `assets`-এ একই নামে নতুন ছবি আপলোড করুন।
3. ডেভেলপারের নাম, WhatsApp, Facebook বদলাতে শুধু `script.js`-এর `CONFIG.developer` এডিট করুন।

## জরুরি তথ্য
- ডাউনলোড সংখ্যা মানে GitHub-এর `download_count`; এটি ইউনিক ইউজার বা ইনস্টল সংখ্যা নয়।
- GitHub-এর API-তে ঘণ্টায় সীমিত অনুরোধ চলে; সীমা পূর্ণ হলে সাইট সুন্দরভাবে ত্রুটির বার্তা দেখায়।
- ফেসবুকে শেয়ারের জন্য `index.html`-এর `og:image` পরে পূর্ণ URL (`https://আপনার-ডোমেইন/assets/...`) করে দিলে ভালো প্রিভিউ আসবে।
