# Page to PDF

A modern, lightweight, and high-performance browser extension that converts any webpage into a real, authentic PDF document while preserving your exact window size, responsive layout, and live light/dark appearance—featuring dual conversion modes (As on screen vs Custom paper), smart full-page pagination (single continuous strip or multi-page split by viewport height), DevTools-powered native vector printing without rasterization blur, instant keyboard shortcut (`Alt+Shift+P`), pre-conversion lazy loading, and customizable print options with 100% client-side privacy.

<img width="2730" height="1536" alt="Gemini_Generated_Image_l2jianl2jianl2ji" src="https://github.com/user-attachments/assets/c0b41e06-45e8-4d94-a925-7600418ef3a1" />

Compatible with all major browsers: **Chrome, Brave, Edge, Opera, Vivaldi (Chromium-based)** and **Mozilla Firefox (and Zen Browser / LibreWolf)**.



### <a name="Features"></a> ⭐ Features

- **Dual Conversion Modes:**
  - **As on screen:** Retains the exact window width, responsive breakpoint, and live color appearance (dark / light mode) of your active browser window.
  - **Custom Paper:** Full control over standard paper formats (A4, A3, Letter, Legal), custom zoom scaling (30%–150%), orientation (Portrait/Landscape), print backgrounds, print stylesheets, and header/footer metadata.
- **Flexible Screen Capture & Pagination:**
  - **Full Page — Single Continuous Page:** Renders the entire scrollable webpage from top to bottom on a single continuous PDF page, calibrated to 96 DPI CSS pixels.
  - **Full Page — Multiple Pages:** Automatically paginates long webpages into multiple consecutive PDF pages matching your window's exact viewport aspect ratio.
  - **Visible Area:** Converts only the currently visible window viewport into a clean, standalone PDF page.
- **True Native PDF Engine (DevTools Protocol in Chromium):**
  - **Vector Fidelity & Text Selectability:** Uses the Chrome DevTools Protocol (`Page.printToPDF` and `Emulation.setEmulatedMedia`) to generate authentic vector PDFs with searchable text, selectable fonts, crisp typography, and vector SVG clarity—not flattened raster screenshots.
  - **Dark / Light Appearance Synchronization:** Automatically detects the live webpage color scheme (`prefers-color-scheme`) to ensure your PDF matches the exact screen theme.
  - **Firefox Native Pipeline (`tabs.saveAsPDF`):** Leverages Firefox's native browser printing engine without debugger banners.
- **Intelligent Lazy-Content Pre-Loader:**
  - Automatically scrolls through the page prior to conversion to trigger lazy-loaded images, dynamic components, and web fonts, with built-in infinite-scroll loop protection (`maxSteps` cap).
- **Sleek Modern Popup Interface:**
  - Clean segmented control for instant mode switching, live scale percentage output, brand PDF red accents (`#e5252a`), custom logo header, and instant keyboard shortcut (`Alt+Shift+P`).
- **Download Management & "Ask Where to Save":**
  - Instant file download with sanitized page title filenames, plus an optional "Ask where to save" prompt in Chromium.
- **Dual Browser Architecture (MV3):**
  - **Chromium:** Manifest V3 background service worker, `chrome.debugger` API, `activeTab`, `downloads`, and `storage`.
  - **Mozilla Firefox:** Manifest V3 background script, `browser.tabs.saveAsPDF`, `scripting`, `storage`, and Gecko ID (`page-to-pdf@tkno`).
- **100% Local & Zero External Dependencies:**
  - Operates completely client-side in browser memory with zero tracking, telemetry, data collection, analytics, or remote server communications.



### <a name="RepositoryStructure"></a> 📁 Repository Structure

```text
├── chromium/          # Extension build directory for Chrome, Brave, Edge, Opera, Vivaldi, Arc
│   ├── background.js  # Service worker handling DevTools Page.printToPDF, media emulation, and downloads
│   ├── manifest.json  # Chromium Manifest V3 configuration (with debugger, activeTab, downloads & storage)
│   ├── popup.html     # Extension action popup interface
│   ├── popup.css      # Popup styling, segmented controls, dark/light theme support
│   ├── popup.js       # Popup state management, storage sync, and background messaging
│   └── icons/         # Extension toolbar and store icons (16px, 32px, 48px, 128px, 512px)
│       ├── icon16.png
│       ├── icon32.png
│       ├── icon48.png
│       ├── icon128.png
│       ├── icon512.png
│       └── logo.png
│
├── firefox/           # Extension build directory for Mozilla Firefox, Zen Browser, LibreWolf
│   ├── background.js  # Background script handling tabs.saveAsPDF, layout measurement, and scripting
│   ├── manifest.json  # Firefox Manifest V3 configuration (with Gecko ID page-to-pdf@tkno)
│   ├── popup.html     # Extension action popup interface
│   ├── popup.css      # Popup styling, segmented controls, dark/light theme support
│   ├── popup.js       # Popup state management, storage sync, and background messaging
│   └── icons/         # Extension toolbar and store icons (16px, 32px, 48px, 128px, 512px)
│       ├── icon16.png
│       ├── icon32.png
│       ├── icon48.png
│       ├── icon128.png
│       ├── icon512.png
│       └── logo.png
│
├── .gitignore         # Prevents tracking of OS metadata, archives, and temporary files
├── LICENSE            # Apache License 2.0
├── PRIVACY_POLICY.md  # Privacy policy and local data handling guidelines (English & Arabic)
├── README.md          # Project documentation and setup guide
└── SECURITY.md        # Security policy and vulnerability disclosure guide
```



### <a name="InstallationUsage"></a> ⚙️ Installation & Usage

### <a name="ForChromiumBasedBrowsers"></a> 🌐 For Chromium-Based Browsers (Chrome, Brave, Edge, Opera, Vivaldi)

1. Open your Chromium-based browser and navigate to:
   - **Google Chrome / Brave / Opera:** `chrome://extensions/`
   - **Microsoft Edge:** `edge://extensions/`

2. Enable **Developer mode** (toggle located in the top-right corner).

3. Click **Load unpacked**.

4. Select the `chromium` directory:

```text
chromium/
├── background.js
├── manifest.json
├── popup.html
├── popup.css
├── popup.js
└── icons/
```

5. The extension will be installed and ready to use in your browser.

### <a name="ForMozillaFirefox"></a> 🦊 For Mozilla Firefox (and Zen Browser / LibreWolf)

1. Open **Mozilla Firefox** and navigate to `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on...**.
3. Select the `manifest.json` file inside the `firefox` folder:

```text
firefox/
└── manifest.json
```

4. The extension is now loaded as a temporary add-on.

> [!NOTE]
> For permanent installation in Firefox, the extension can be packaged and signed through [addons.mozilla.org](https://addons.mozilla.org) (e.g. submitted as a self-distributed/unlisted add-on to generate a signed `.xpi`).



### <a name="HowToUse"></a> 🖱️ How to Use

1. **Opening the Popup:**
   - Press **`Alt+Shift+P`** on your keyboard on any webpage to immediately open the popup.
   - Or click the **Page to PDF** icon in your browser toolbar or extension action menu.
2. **Selecting a Mode:**
   - **As on screen:** Retains your current window width and responsive layout.
     - **Full page:** Convert the whole page from top to bottom. Choose **Single page** for one continuous tall PDF page, or **Multiple pages** to split into multiple pages by screen height.
     - **Visible area:** Convert only the section currently visible in your window.
   - **Custom paper:** Choose standard paper sizes (A4, Letter, A3, Legal), adjust scale (30%–150%), toggle Landscape/Portrait, background graphics, header/footers, or the site's print stylesheet.
3. **Lazy Content Loading:**
   - Keep "Load lazy content before converting" checked to ensure dynamic images and off-screen components are loaded prior to conversion.
4. **Converting to PDF:**
   - Click **Convert to PDF** (or check "Ask where to save" if you prefer a file dialog prompt).
   - Your authentic PDF document will be generated and saved to your computer immediately.



### <a name="Privacy & Safety"></a> 🛡️ Privacy & Safety

- **Strict Local Processing:** All layout calculations, media emulation, and PDF rendering occur strictly within your browser's local memory. No webpage contents, URLs, or browsing histories are ever captured, logged, or sent to external servers.
- **True Vector Output:** Unlike screenshot-based PDF exporters that embed compressed raster pictures, Page to PDF generates authentic PDF documents with searchable text, scalable fonts, and crisp vectors.
- **Controlled Debugger Usage:** In Chromium browsers, Chrome briefly attaches the DevTools protocol solely to execute `Page.printToPDF` and `Emulation.setEmulatedMedia`, and detaches immediately in a guaranteed `finally` block.

> [!NOTE]
> When converting in Chromium browsers, Chrome temporarily attaches the DevTools protocol to perform vector printing, which briefly displays a standard browser notice ("Page to PDF started debugging this browser"). The session is detached automatically the moment the PDF is generated.



### <a name="Copyright©2026"></a> Copyright © 2026

Thank you for engaging with us. For inquiries or collaboration, please contact:  
hamzabellouchcontact@gmail.com

Stay connected and follow us on:  
[WhatsApp](https://whatsapp.com/channel/0029Vb7MArw0LKZMpjjqOk2P) | [Facebook](https://facebook.com/hamzabellouch1) | [Instagram](https://instagram.com/hamzabellouch0) | [Twitter](https://twitter.com/hamzabellouch0) | [Telegram](https://t.me/hammzabellouch) | [LinkedIn](https://www.linkedin.com/in/hamzabellouch)
