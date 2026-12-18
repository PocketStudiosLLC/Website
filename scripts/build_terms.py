#!/usr/bin/env python3
"""Generate terms/<app-id>.html Terms of Service pages from one template.

Edit APPS (or the shared text below) and run:  python3 scripts/build_terms.py
Keep the advertising and data wording in sync with privacy.html.
"""
from html import escape
from pathlib import Path

EFFECTIVE = "December 15, 2026"
ROOT = Path(__file__).resolve().parent.parent

# ads: True if the app includes Google AdMob. kind: "app" or "extension".
# Optional: effective (overrides EFFECTIVE for that app), data_note (extra
# sentences added to that app's "Privacy and Data" section).
APPS = [
    {"id": "test-bed", "name": "Test Bed", "kind": "app", "ads": False,
     "where": "Windows, Linux, and Android"},
    {"id": "dimsplay", "name": "Dimsplay", "kind": "app", "ads": True,
     "where": "Android, including through Google Play", "effective": "December 16, 2026",
     "data_note": "The optional Extra dark feature uses Android's Accessibility Service API only to draw a dark layer over the screen, past the 80% limit that ordinary overlays have. It does not read, collect, store, or share any screen content, text you type, or other personal or sensitive data, and nothing it handles leaves your device. The App explains this and asks for your agreement before you turn it on, and you can turn it off at any time in your device's Accessibility settings."},
    {"id": "gym", "name": "Gym", "kind": "app", "ads": False,
     "where": "Android", "effective": "December 18, 2026"},
    {"id": "3d-stacker", "name": "3D Stacker", "kind": "app", "ads": False,
     "where": "Android"},
    {"id": "custom-display", "name": "Custom Display", "kind": "extension", "ads": False,
     "where": "Firefox", "effective": "December 18, 2026"},
    {"id": "time-manager", "name": "Time Manager", "kind": "extension", "ads": False,
     "where": "Firefox"},
]

CONTACT = (
    'Pocket Studios LLC<br>6260 Wiles Rd, Coral Springs, FL 33076, United States<br>'
    'Email: <a href="mailto:pocketstudiosllc@gmail.com">pocketstudiosllc@gmail.com</a><br>'
    'Phone: <a href="tel:+19546718724">+1 (954) 671-8724</a>'
)


def ads_section(app):
    n = escape(app["name"])
    if app["ads"]:
        return f"""
          <h2>3. Advertising</h2>
          <p>{n} is free to use and shows advertisements provided by Google AdMob, a service of Google LLC. Ads are how the App is funded. Ads are supplied by Google and its advertising partners, not by Pocket Studios LLC, and we do not endorse or take responsibility for the products, services, or websites advertised. If you tap an ad, any dealings with the advertiser are solely between you and that advertiser.</p>
          <p>Where the law requires it (for example, in the European Economic Area, the United Kingdom, and Switzerland, and in certain U.S. states), the App asks for your consent or lets you opt out before ads are personalized. You can change your choice at any time from the App's privacy options or your device's ad settings.</p>"""
    return f"""
          <h2>3. Advertising</h2>
          <p>{n} does not currently show advertisements. If ads are added in a future version, they will be provided by Google AdMob, these Terms and our <a href="../privacy.html">Privacy Policy</a> will be updated before that version is released, and the advertising terms in those updated documents will apply.</p>"""


def page(app):
    n = escape(app["name"])
    if app["kind"] == "extension":
        store = "the browser add-on store you obtained it from"
    elif "Google Play" in app["where"]:
        store = "Google Play or the store or website you obtained it from"
    else:
        store = "the store or website you obtained it from"
    data_ads = (
        "When ads are shown, Google AdMob independently collects certain device information "
        "(such as the advertising ID, approximate location derived from IP address, app interactions, "
        "diagnostics, and device details) to deliver, measure, and personalize ads and to prevent fraud. "
        "That collection is performed by Google, under Google's own policies, and is outside the control of "
        "Pocket Studios LLC. Pocket Studios LLC does not receive, access, sell, or use that data."
        if app["ads"] else
        "The App does not include advertising or analytics services, so no third party collects data through it."
    )
    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{n} Terms of Service | Pocket Studios LLC</title>
  <meta name="description" content="Terms of Service for {n}, published by Pocket Studios LLC.">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../styles.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="../index.html#/about" aria-label="Pocket Studios LLC home">
        <svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="7" fill="currentColor"/>
          <path d="M9 12h14v5a7 7 0 0 1-14 0z" fill="none" stroke="var(--bg)" stroke-width="2.2" stroke-linejoin="round"/>
        </svg>
        <span class="brand-name">Pocket Studios</span>
      </a>
      <nav id="site-nav" class="site-nav site-nav-static" aria-label="Primary">
        <a href="../privacy.html">Privacy Policy</a>
        <a href="../index.html#/contact">Contact</a>
      </nav>
    </div>
  </header>

  <main id="main" tabindex="-1">
    <section class="view" aria-labelledby="terms-title">
      <div class="container">
        <div class="hero hero-compact terms-hero">
          <img class="terms-icon" src="../images/{app['id']}.svg" alt="" width="64" height="64">
          <div>
            <h1 id="terms-title">{n} Terms of Service</h1>
            <p class="lede">Effective {app.get("effective", EFFECTIVE)}</p>
          </div>
        </div>
        <div class="prose legal">
          <p>These Terms of Service ("Terms") govern your use of {n} (the "App"), available on {escape(app['where'])}, published by Pocket Studios LLC ("Pocket Studios," "we," "us," or "our"). By downloading, installing, or using the App, you agree to these Terms. If you do not agree, do not use the App.</p>

          <h2>1. License</h2>
          <p>We grant you a personal, non-exclusive, non-transferable, revocable license to install and use the App on devices you own or control, for personal and non-commercial purposes, subject to these Terms and the terms of {store}. Where the App's source code is published under an open-source license, that license also applies to the source code and takes precedence over this section for the code it covers.</p>

          <h2>2. Acceptable Use</h2>
          <p>You agree not to use the App in violation of any law, to access devices or data you are not authorized to access, to interfere with the App's advertising or security features, or to resell or redistribute the App except as allowed by its license.</p>
{ads_section(app)}

          <h2>4. Privacy and Data</h2>
          <p>Pocket Studios LLC does not collect, store, sell, or share personal information about you. Settings and other App data are stored only on your device. {data_ads} {(escape(app["data_note"], quote=False) + " ") if app.get("data_note") else ""}Full details are in our <a href="../privacy.html">Privacy Policy</a>, which forms part of these Terms.</p>

          <h2>5. App Provided "As Is"</h2>
          <p>The App is provided "AS IS" and "AS AVAILABLE," without warranties of any kind, whether express or implied, including implied warranties of merchantability, fitness for a particular purpose, and non-infringement, to the fullest extent permitted by law. We do not warrant that the App will be uninterrupted, error-free, secure, compatible with every device, or that defects will be corrected. You use the App at your own risk.</p>

          <h2>6. Limitation of Liability</h2>
          <p>To the fullest extent permitted by law, Pocket Studios LLC and its owners, employees, and contractors will not be liable for any indirect, incidental, special, consequential, or punitive damages, or for any loss of data, profits, or device functionality, arising from or related to your use of, or inability to use, the App. Our total liability for any claim relating to the App will not exceed the greater of the amount you paid for the App (if any) or US $10.</p>
          <p>Because Pocket Studios LLC does not collect your personal data, it is not responsible for data that it does not collect or control. {"In particular, data collected by Google AdMob in connection with ads is collected and processed by Google LLC under Google's own terms and privacy policy, and Pocket Studios LLC is not liable for Google's collection, use, or handling of that data. " if app["ads"] else ""}Pocket Studios LLC is likewise not responsible for third-party services, app stores, operating systems, or websites that the App interacts with. Our handling of data is limited to what is described in our <a href="../privacy.html">Privacy Policy</a>, and we comply with applicable data protection laws, including the GDPR, UK GDPR, and U.S. state privacy laws, in the countries where they apply.</p>
          <p>Some jurisdictions do not allow the exclusion of certain warranties or the limitation of certain liability, including for death or personal injury caused by negligence, or for fraud. In those jurisdictions, the exclusions and limits above apply only to the extent permitted by law.</p>

          <h2>7. Trader Status and Consumer Rights</h2>
          <p>Pocket Studios LLC is a trader: it publishes and provides the App in the course of its business, not as a private individual. This trader status applies to the App, and it means that consumer protection laws that apply to traders, such as those in the European Union (including under the Digital Services Act and consumer protection directives), the United Kingdom, and other countries, apply to the App and to your relationship with us.</p>
          <p>Nothing in these Terms limits or excludes any rights you have as a consumer under the mandatory laws of the country where you live. If any part of these Terms conflicts with those rights, your statutory consumer rights prevail. Our trader contact details are listed in section 12 and on our store listings.</p>

          <h2>8. Updates and Availability</h2>
          <p>We may update, change, suspend, or discontinue the App or any feature at any time. Some updates may be required to keep using the App.</p>

          <h2>9. Termination</h2>
          <p>You may stop using the App at any time by uninstalling it. Your license ends automatically if you breach these Terms. Sections 4 through 7 and 10 survive termination.</p>

          <h2>10. Governing Law</h2>
          <p>These Terms are governed by the laws of the State of Florida, United States, without regard to conflict-of-law rules. This does not deprive you of the protection of mandatory consumer laws of your country of residence, and you may bring claims in the courts of your country of residence where the law allows.</p>

          <h2>11. Changes to These Terms</h2>
          <p>We may update these Terms from time to time. Changes will be posted on this page with an updated effective date. Continuing to use the App after changes take effect means you accept the updated Terms.</p>

          <h2>12. Contact</h2>
          <p>{CONTACT}</p>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <p>&copy; 2026 Pocket Studios LLC. All rights reserved.</p>
      <nav aria-label="Footer">
        <a href="../index.html#/about">About</a>
        <a href="../index.html#/contact">Contact</a>
        <a href="../privacy.html">Privacy Policy</a>
        <a href="../accessibility.html">Accessibility</a>
      </nav>
    </div>
  </footer>
</body>
</html>
"""


def main():
    out = ROOT / "terms"
    out.mkdir(exist_ok=True)
    for app in APPS:
        (out / f"{app['id']}.html").write_text(page(app))
        print(f"wrote terms/{app['id']}.html")


if __name__ == "__main__":
    main()
