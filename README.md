# 📖 Universal Readability Tool

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
![Version](https://img.shields.io/badge/version-2.0-blue)

**Universal Readability Tool** is a lightweight, high-performance Chrome/Brave extension designed to combat eye fatigue during long reading sessions. It allows users to transform any webpage—from technical documentation like _LearnCpp.com_ to news articles—into a beautifully formatted, "prose-style" reading experience.

## 🚀 The Problem

Modern web design often utilizes full-width layouts. For deep reading, wide line lengths (exceeding 80–90 characters) make it difficult for the human eye to track from the end of one line to the start of the next, leading to increased cognitive load and eye strain.

## ✨ Key Features

- **Targeted Customization:** Use standard CSS selectors (e.g., `#main`, `.content`, `article`) to apply styles only to specific blocks of text.
- **Typography Control:**
  - **Max-Width Adjustment:** Set the optimal character width (using `ch` units) for your reading preference.
  - **Font Scaling:** Dynamically adjust font size in pixels.
  - **Font Family Switching:** Toggle between Serif (for deep reading), Sans-Serif (for modern UI), and Monospace (for code).
- **Real-Time Updates:** No page refreshes required. Changes applied via the popup are injected into the DOM instantly using `chrome.storage` observers.
- **Zero Intrusion:** The extension does not track user data or communicate with any external servers.

## 🛠️ Installation (Developer Mode)

Since this extension is currently in active development, it is not available on the Chrome Web Store. To install it locally:

1.  **Clone or Download** this repository to your local machine.
2.  Open **Brave** or **Chrome** and navigate to `chrome://extensions`.
3.  Enable **"Developer mode"** using the toggle in the top-right corner.
4.  Click **"Load unpacked"**.
5.  Select the folder containing this project.
6.  **Pin** the extension to your toolbar for quick access!

## 📖 How to Use

1.  Click the **Universal Readability Tool** icon in your browser toolbar.
2.  In the **Target CSS Selector** field, enter the element you wish to style (e.g., `body` for the whole page, or `#main-content` for a specific div).
3.  Adjust the **Max Width** slider to find your "sweet spot" (70ch–80ch is recommended).
4.  Adjust the **Font Size** and **Font Family** to suit your visual preference.
5.  Watch the webpage transform instantly!

## 🧪 Technical Stack

- **Manifest V3:** Utilizing the latest Google Chrome extension standards for security and performance.
- **JavaScript (ES6+):** For DOM manipulation and asynchronous storage handling.
- **CSS3:** For advanced styling injection.
- **Chrome Storage API:** For persistent, per-domain configuration saving.

## ⚖️ License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

_Developed with passion for better reading experiences._
