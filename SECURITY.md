# Security Policy

## Supported Versions

The following versions of **Page to PDF** are currently supported with security and stability updates.

| Version | Supported |
| -------- | --------- |
| 1.0.x (latest release) | ✅ |
| < 1.0.0 | ❌ |

---

## Reporting a Vulnerability

If you discover a security vulnerability, privacy issue, or behavior that could negatively impact users or the extension, please report it responsibly.

### Before Reporting

Please ensure that:

- The issue is reproducible.
- You are using the latest supported version of **Page to PDF**.
- The issue is not caused by modified builds, unsupported browser forks, or conflicting third-party extensions.

### How to Report

You can report vulnerabilities through:

- **GitHub Issues:** [hamzabellouch/page-to-pdf-ex/issues](https://github.com/hamzabellouch/page-to-pdf-ex/issues) (for general non-sensitive bugs or security queries)
- **Email Contact:** `hamzabellouchcontact@gmail.com` (for sensitive vulnerabilities, security disclosures, or exploit details)

When submitting a report, please include:

- Browser name and version (e.g., Chrome 130, Firefox 132, Edge 130)
- Operating system and version (e.g., Windows 11, macOS Sequoia, Ubuntu 24.04)
- **Page to PDF** version (e.g., v1.0.0)
- Steps to reproduce the issue
- Target webpage URL where the issue occurred (if applicable)
- Screenshots, logs, or console error messages (if available)
- A clear description of the potential security impact

### Response Policy

Security reports are reviewed as quickly as possible.

If a report is confirmed:

- The vulnerability will be investigated and patched promptly.
- A fix will be included in the next update release.
- Credit may be given to the reporter upon request.

If a report cannot be reproduced, lacks sufficient information, or is determined not to be a security issue, it will be closed with a clear explanation.

---

## Security & Architecture Notes

**Page to PDF** runs locally within your browser and is designed with strict security principles:

- **Zero Remote Dependencies:** All extension code executes entirely on your device with no external CDNs, remote scripts, or tracking libraries.
- **Strict Least Privilege:** The extension only requests the permissions strictly necessary for capturing layout geometry and saving PDFs (`activeTab`, `debugger`, `downloads`, `storage`).
- **Immediate Debugger Detachment:** In Chromium, the DevTools Protocol session is explicitly detached in a `finally` block immediately after `Page.printToPDF` completes, ensuring the browser is never left in a debugging state.
- **Client-Side Generation:** PDF generation and downloads occur purely in local browser memory without uploading any content to third-party services.
