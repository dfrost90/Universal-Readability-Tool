# 📖 YouRead

**YouRead** is a lightweight, high-performance browser extension designed to transform any webpage into an optimized reading experience. By allowing users to inject custom typography and constrained-width layouts, **YouRead** eliminates eye fatigue caused by wide, unreadable text blocks.

## ✨ Features

- **Site-Specific Configuration:** Save different settings for different domains. Use "Modern Sans" for news sites and "Classic Serif" for technical documentation.
- **Precision Targeting:** Use CSS selectors to target exactly which part of the page should be transformed (e.s., `#main` or `.article-body`).
- **Instant Feedback:** Real-time style injection using `chrome.storage`—no page refreshes required.
- **Zero Privacy Intrusion:** No tracking, no data collection. Everything stays local to your browser.

## 🚀 Installation (Developer Mode)

1. Clone this repository.
2. Open **Brave/Chrome** and navigate to `chrome://extensions`.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the project folder.

## 🛠️ Tech Stack

- **JavaScript (ES6)**
- **Chrome Extension API (Manifest V3)**
- **CSS3 Injection Engine**

---

_Made for readers, by a developer._
