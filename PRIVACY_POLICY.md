# Privacy Policy - Page to PDF

Last Updated: November 04, 2026


### 0. Rule 0: Disclaimer on Modified Builds, External Packages & Unofficial Forks:

- **Original Source Integrity:** This privacy policy, safety guarantees, and security features apply strictly and exclusively to the official, unmodified extension binaries and source code distributed directly through this official repository ([hamzabellouch/page-to-pdf-ex](https://github.com/hamzabellouch/page-to-pdf-ex)) and its verified official releases.
- **Zero Liability for Modified / External Builds:** We (the publisher and maintainer) assume **no responsibility or liability whatsoever** for any modified extensions, third-party forks, repackaged `.crx` / `.xpi` / `.zip` archives, unofficial distribution channels, or altered projects not originating directly from this official repository. Any installation or use of modified, tampered, or third-party builds is entirely at your own risk, and the publisher assumes no responsibility for any consequences, damages, security compromises, or data breaches that may occur.


### 1. Executive Summary & Overview:

Page to PDF is a modern, lightweight, and high-performance browser extension designed to convert any webpage into an authentic, searchable, and pixel-accurate PDF document while preserving your exact window size, responsive layout, and live light/dark appearance—featuring dual conversion modes (As on screen vs Custom paper), smart full-page pagination (single continuous strip or multi-page split by viewport height), DevTools-powered native vector printing, instant keyboard shortcut (`Alt+Shift+P`), pre-conversion lazy loading, and customizable print options with 100% client-side execution.

#### Core Privacy Commitment:
Page to PDF operates **100% locally on your device**. We do **not** collect, store, transmit, share, or sell any personal data, converted document contents, URLs, webpage texts, browsing history, device identifiers, or IP addresses to external servers, analytics providers, or third parties.


### 2. Information Processed On-Device:

To deliver its core webpage-to-PDF conversion, vector rendering, and download capabilities, Page to PDF processes operations **strictly locally within your browser**:

- **On-Demand Webpage Conversion:** When you initiate a conversion (via the popup interface or keyboard shortcut), the extension processes the active tab's layout and content strictly in local browser memory. Generated PDF documents are downloaded directly to your local file system and are never uploaded, logged, or exposed to external services.
- **DevTools Protocol & True Vector Printing (Chromium):** In Chromium-based browsers, the extension communicates locally with the Chrome DevTools Protocol (`Page.printToPDF` and `Emulation.setEmulatedMedia`) to generate authentic vector PDFs with selectable text, scalable typography, and vector SVG clarity. The debugging session is immediately detached once the PDF data is acquired.
- **Color Scheme & Appearance Matching:** The extension evaluates your page's live color theme (`prefers-color-scheme`) locally to ensure the resulting PDF respects your active dark or light viewing mode.
- **Pre-Conversion Lazy Loading:** When enabled, the extension scrolls the webpage locally to trigger image loading and dynamic components before measuring and converting, equipped with safety caps to prevent infinite-scroll loops.
- **Local Preferences Storage:** User choices (such as conversion mode, paper size, orientation, scale, and pagination preference) are saved strictly on your device via `chrome.storage.local` (or `browser.storage.local`). No settings or history are synced to remote databases or cloud servers.
- **Immediate In-Memory Cleanup:** Temporary style overrides, debugger sessions, and PDF binary data are automatically released from memory immediately after generation.
- **No Browsing Tracking:** The extension never monitors, records, logs, or profiles your browsing activity, visited URLs, or interaction habits.


### 3. Permissions Used & Their Purposes:

Page to PDF adheres to the principle of least privilege and requests only the minimal permissions required for operation:

**A. Active Tab (`activeTab`)**
- **Purpose:** Grants temporary permission to access the current active tab when you explicitly activate the extension (via clicking the action icon or pressing `Alt+Shift+P`) to measure layout geometry and initiate PDF generation.

**B. Storage (`storage`)**
- **Purpose:** Saves your preferred conversion settings (mode, paper size, scale, orientation, pagination choice, and lazy-loading toggle) locally on your device so you don't need to reconfigure them each time.

**C. Debugger (`debugger` - Chromium only)**
- **Purpose:** Connects to the local Chrome DevTools Protocol to enable authentic vector PDF generation (`Page.printToPDF`) and media emulation. It is strictly scoped to the active tab during the conversion operation and is detached immediately afterward. It is never used to inspect credentials or monitor network requests.

**D. Downloads (`downloads` - Chromium only)**
- **Purpose:** Allows the extension to trigger the local file download of the generated PDF document to your device's download folder.

**E. Scripting (`scripting` - Firefox only)**
- **Purpose:** Executes lightweight measurement routines (`measurePage`) and scroll coordination inside the page strictly upon user invocation.

**F. Browser Specific Settings (Firefox Gecko ID: `page-to-pdf@tkno`)**
- **Purpose:** Required by Mozilla Firefox for extension identification, Manifest V3 compliance, and temporary/signed add-on installation.


### 4. Safety & Content Handling Policy:

Page to PDF complies strictly with modern browser extension security standards:

- **Strict Local Isolation:** The extension executes exclusively within the local browser runtime. No remote scripts (`eval`, remote script injection, or external CDN dependencies) are ever loaded or executed.
- **Zero Data Exfiltration:** The extension possesses no background API endpoints, telemetry servers, or outbound network channels.
- **Resilient Protocol Filtering:** The extension explicitly restricts execution on internal browser pages (`chrome:`, `about:`, `edge:`, `view-source:`, etc.) to prevent security boundary violations.


### 5. Data Sharing, Analytics & Advertising:

- **No Data Sharing:** Zero user data, PDF documents, or browsing information leaves your browser.
- **No Third-Party Analytics / Telemetry:** Page to PDF contains no tracking SDKs, Google Analytics, telemetry beacons, or behavioral monitoring tools.
- **No Advertisements:** Page to PDF does not inject, display, or monetize advertisements of any kind.


### 6. Data Retention & Lifecycle:

- **Zero Data Retention:** Because Page to PDF does not collect or log personal data or browsing activity, there is no user data retained on any external server or database.
- **Immediate In-Memory Cleanup:** In-memory PDF byte buffers and temporary DOM elements are immediately destroyed and garbage collected once the download is triggered.
- **Complete Removal:** Uninstalling or disabling Page to PDF instantly ceases all script execution and removes all extension files and local settings.


### 7. Managing Permissions & User Rights:

You maintain full control over Page to PDF. You may clear local data, disable, or remove the extension at any time via your browser settings:

- **Chromium Browsers (Chrome, Edge, Brave, Opera, Vivaldi):** Navigate to `chrome://extensions/` (or `edge://extensions/`), locate **Page to PDF**, and toggle it off or click **Remove**.
- **Mozilla Firefox:** Navigate to `about:addons` > **Extensions**, locate **Page to PDF**, and choose **Disable** or **Remove**.


### 8. Contact & Support:

If you have any questions, suggestions, or concerns regarding this Privacy Policy or the security of Page to PDF, please contact:  
**Email:** hamzabellouchcontact@gmail.com  
**GitHub:** [https://github.com/hamzabellouch/page-to-pdf-ex](https://github.com/hamzabellouch/page-to-pdf-ex)


-------------------------------------------



# سياسة الخصوصية - Page to PDF

آخر تحديث: ٠٤ نوفمبر ٢٠٢٦


### ٠. القاعدة رقم ٠: إخلاء المسؤولية عن الإضافات المعدلة والحزم الخارجية والمشاريع المشتقة:

* **سلامة المصدر الأصلي:** تنطبق سياسة الخصوصية، وضمانات الأمان، والميزات المذكورة في هذه الوثيقة حصرياً وصراحةً على الإصدارات الرسمية غير المعدلة من الإضافة والشفرة المصدرية المنشورة مباشرة عبر هذا المستودع الأصلي المعتمد ([hamzabellouch/page-to-pdf-ex](https://github.com/hamzabellouch/page-to-pdf-ex)) وصفحة إصداراته الرسمية فقط.
* **عدم تحمل المسؤولية عن النسخ المعدلة أو الخارجية:** نحن (الناشر والمطور) **لا نتحمل أي مسؤولية قانونية أو أمنية أو تقنية** عن تثبيت أو استخدام أي إضافات معدلة، أو حزم خارجية (`.crx` / `.xpi` / `.zip`)، أو نسخ مُعاد تجميعها، أو مشاريع مشتقة ومعدلة لا تنتمي لهذا المستودع الأصلي. كل ما ينتج عن استخدام أو تثبيت نسخ خارجية أو معدلة (من فقدان بيانات، أو ثغرات أمنية، أو برمجيات خبيثة، أو أي أضرار ناجمة) يقع بالكامل على عاتق المستخدم وحده دون أدنى مسؤولية على الناشر.


### ١. الملخص التنفيذي والنظرة العامة:

إضافة Page to PDF هي إضافة متصفح حديثة وعالية الأداء، صُممت لتحويل أي صفحة ويب إلى مستند PDF حقيقي وقابل للبحث والتحديد، مع الحفاظ الدقيق على مقاسات نافذة المتصفح ونقاط التجاوب والمظهر الحي الداكن أو الفاتح—مع نمطين للتحويل (كما تظهر على الشاشة مقابل ورق مخصص)، وخيارات تقسيم الصفحة الكاملة (صفحة واحدة طويلة أو تقسيم لعدة صفحات بحسب ارتفاع الشاشة)، وتصيير فيكتور حقيقي عبر بروتوكول DevTools دون أي تشويش، واختصار سريع للوحة المفاتيح (`Alt+Shift+P`)، وتحميل المحتوى الكسول مسبقاً، وتنفيذ محلي بالكامل بنسبة ١٠٠٪.

#### الالتزام الأساسي بالخصوصية:
تعمل إضافة Page to PDF **بنسبة ١٠٠٪ محلياً داخل متصفحك**. نحن **لا نجمع**، ولا نخزن، ولا ننقل، ولا نشارك، ولا نبيع أي بيانات شخصية، أو محتويات المستندات، أو روابط صفحات، أو سجل تصفح، أو معرفات أجهزة، أو عناوين IP إلى أي خوادم تحليلات خارجية أو أطراف ثالثة.


### ٢. المعلومات والعمليات التي تتم معالجتها محلياً:

لأداء وظائفها الأساسية في تحويل صفحات الويب إلى مستندات PDF بدقة متناهية، تقوم إضافة Page to PDF بالعمليات التالية **محلياً وحصرياً داخل متصفحك**:

* **تحويل صفحات الويب عند الطلب:** عند بدء التحويل عبر واجهة الإضافة أو اختصار لوحة المفاتيح، تتم معالجة الصفحة وتوليد الـ PDF داخل الذاكرة المحلية للجهاز فقط، ويتم تنزيل المستند مباشرة إلى جهازك دون رفع أو إرسال أي ملف إلى خوادم خارجية.
* **طباعة متجهات حقيقية عبر DevTools (كروميوم):** في المتصفحات المبنية على Chromium، تتواصل الإضافة محلياً مع بروتوكول Chrome DevTools (`Page.printToPDF` و `Emulation.setEmulatedMedia`) لإنشاء ملفات PDF فيكتور أصلية قابلة لتحديد النصوص والبحث فيها وبخطوط حادة، ثم يتم فصل جلسة الفحص فوراً.
* **مطابقة مظهر الصفحة الحي:** تقرأ الإضافة نمط الألوان المفضل للصفحة (`prefers-color-scheme`) لضمان خروج ملف الـ PDF متطابقاً مع الوضع الداكن أو الفاتح المعروض.
* **التحميل المسبق للمحتوى الكسول (Lazy Loading):** عند تفعيله، تقوم الإضافة بتمرير الصفحة محلياً لتحفيز تحميل الصور والمكونات الديناميكية قبل القياس والتحويل، مع وجود سقف أمان يمنع التعليق في الصفحات اللانهائية.
* **تخزين التفضيلات محلياً فقط:** يتم حفظ خيارات المستخدم (نمط التحويل، حجم الورق، الاتجاه، الدقة، ونمط التقسيم) محلياً في `chrome.storage.local` أو `browser.storage.local`. لا يتم إرسال أي إعدادات لخوادم سحابية.
* **تفريغ الذاكرة فورياً:** يتم إفراغ وتدمير التنسيقات المؤقتة وبيانات الـ PDF الثنائية من الذاكرة فور إتمام التنزيل.
* **عدم تتبع نشاط التصفح:** الإضافة لا ترصد، ولا تسجل، ولا تحلل المواقع التي تزورها أو سلوك تصفحك.


### ٣. الأذونات المستخدمة وأغراضها:

تلتزم Page to PDF بمبدأ الحد الأدنى من الصلاحيات ولا تطلب إلا الأذونات الضرورية لعملها:

**أ. التبويب النشط (`activeTab`)**
* **الغرض:** الحصول على إذن مؤقت للوصول إلى التبويب الحالي النشط عند تفعيل الإضافة صراحةً (بالنقر أو بالاختصار `Alt+Shift+P`) لقياس أبعاد الصفحة وتوليد الـ PDF.

**ب. التخزين المحلي (`storage`)**
* **الغرض:** حفظ تفضيلات التحويل (النمط، مقاس الورق، المقياس، الاتجاه، وخيار التقسيم) محلياً على جهازك لتجنب إعادة ضبطها كل مرة.

**ج. مصحح الأخطاء (`debugger` - كروميوم فقط)**
* **الغرض:** الاتصال ببروتوكول Chrome DevTools المحلي لتوليد مستند الـ PDF الفيكتور الحقيقي ومحاكاة وسائط الشاشة. يتم فصله فور انتهاء التحويل ولا يُستخدم لمراقبة الشبكة أو فحص بيانات المستخدم.

**د. التنزيلات (`downloads` - كروميوم فقط)**
* **الغرض:** تمكين الإضافة من بدء تنزيل ملف الـ PDF الناتج وحفظه في مجلد التنزيلات على جهازك.

**هـ. السكربتات البرمجية (`scripting` - فايرفوكس فقط)**
* **الغرض:** تنفيذ عمليات القياس الخفيفة وتنسيق التمرير داخل الصفحة عند طلب المستخدم فقط.

**و. إعدادات فايرفوكس الخاصة (Gecko ID: `page-to-pdf@tkno`)**
* **الغرض:** مطلوب من قبل متصفح Mozilla Firefox لتعريف الإضافة وضمان توافقيتها مع مواصفات Manifest V3.


### ٤. سياسة الأمان والتعامل مع المحتوى:

تلتزم إضافة Page to PDF بالمعايير الصارمة لأمان المتصفحات:

* **العزل المحلي التام:** تعمل الإضافة حصرياً داخل بيئة المتصفح المحلية. لا يتم تنزيل أو تنفيذ أي سكربتات أو أكواد برمجية خارجية (`eval` أو روابط CDN خارجية).
* **انعدام تسريب البيانات:** لا تحتوي الإضافة على أي خوادم أو قنوات اتصال خارجية، ولا تقوم بأي طلبات HTTP/HTTPS لخوادم طرف ثالث.
* **فلترة البروتوكولات غير المدعومة:** تمنع الإضافة محاولة التحويل على صفحات المتصفح الداخلية (`chrome:`, `about:`, `edge:`, `view-source:`, إلخ) لحماية حدود الأمان.


### ٥. مشاركة البيانات والتحليلات والإعلانات:

* **عدم مشاركة البيانات:** لا تغادر أي مستندات PDF، أو صفحات ويب، أو بيانات تصفح جهازك على الإطلاق.
* **عدم وجود تحليلات أو تتبع من جهات خارجية:** لا تحتوي إضافة Page to PDF على أي مكتبات تتبع، أو Google Analytics، أو خدمات Telemetry، أو أدوات تقارير خارجية.
* **خالية تماماً من الإعلانات:** لا تعرض الإضافة أو تحقن أو تروّج لأي نوع من الإعلانات التجارية أو السلوكية.


### ٦. الاحتفاظ بالبيانات ودورة حياتها:

* **عدم الاحتفاظ بالبيانات:** نظراً لأن إضافة Page to PDF لا تجمع ولا تسجل أي بيانات شخصية أو سجلات تصفح، فإنه لا توجد أي بيانات للمستخدم يتم الاحتفاظ بها على أي خوادم أو مساحات تخزين دائمة.
* **مسح فوري من الذاكرة:** يتم إفراغ وتدمير ملفات الـ PDF وبيانات التحويل من الذاكرة المؤقتة (RAM) فور حفظ الملف.
* **الحذف الكامل:** يؤدي تعطيل أو إلغاء تثبيت إضافة Page to PDF إلى إزالة كافة ملفات الإضافة وتفضيلاتها فوراً وبشكل دائم.


### ٧. إدارة الأذونات وحقوق المستخدم:

تحتفظ بالتحكم الكامل في إضافة Page to PDF، ويمكنك تعطيلها أو إزالتها في أي وقت من خلال إعدادات المتصفح:

* **متصفحات كروميوم (Chrome، Edge، Brave، Opera، Vivaldi):** توجه إلى `chrome://extensions/` (أو `edge://extensions/`)، ثم ابحث عن **Page to PDF** وقم بإيقاف تفعيلها أو الضغط على **إزالة (Remove)**.
* **متصفح موزيلا فايرفوكس (Firefox):** توجه إلى `about:addons` ثم قسم **الملحقات (Extensions)**، وابحث عن **Page to PDF** واختر **تعطيل (Disable)** أو **إزالة (Remove)**.


### ٨. التواصل والدعم:

إذا كانت لديك أي أسئلة أو استفسارات أو ملاحظات بخصوص سياسة الخصوصية هذه أو أمان إضافة Page to PDF، يُرجى التواصل معنا عبر:  
**البريد الإلكتروني:** hamzabellouchcontact@gmail.com  
**مستودع GitHub:** [https://github.com/hamzabellouch/page-to-pdf-ex](https://github.com/hamzabellouch/page-to-pdf-ex)
