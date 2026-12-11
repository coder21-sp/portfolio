# Subham Panigrahi — Portfolio

Static, CV-based portfolio with home, contact, and thank-you pages. No build or package installation is required.

## Local development

Run `python3 -m http.server 5501` from this directory. Run `node --check app.js` for JavaScript syntax validation.

The site includes a downloadable résumé, a self-hosted typeface, light and dark themes, and responsive navigation. It remains readable with JavaScript disabled.

## Hosting

GitHub Pages is configured to publish the `master` branch from the repository root. Pushes request a Pages rebuild; confirm completion in GitHub Actions. The `CNAME` file configures `subhampanigrahi.is-a.dev` as the temporary custom domain. DNS A records point to GitHub Pages. The contact form posts to `https://formspree.io/f/xoedvddk`; no server or secret is required in the website. JavaScript redirects to the relative `thank-you.html` page only after Formspree accepts a submission. Errors keep entered values and allow retrying. Without JavaScript, the native form submits to Formspree and uses its response page.

Verify the recipient email and form activation in the Formspree dashboard, and test email delivery after deployment. Formspree plan limits apply.

## Validation

Browser checks covered all three pages at 320, 390, 720, 768, 1024 and 1440 pixels in light and dark modes. Checks included theme persistence, keyboard and mobile navigation, horizontal overflow, résumé access and required form fields. Simulated Formspree responses exercised a failed submission, retry and successful redirect. Live email delivery was not tested.

## Visual identity

A text-only name anchors the navigation. Instrument Sans is hosted locally with its SIL Open Font License in `assets/fonts/OFL.txt`. The homepage opens with a single-column name and links to the project list and résumé. The toolkit scrolls continuously, pauses on hover or by button, and displays as a static list for reduced-motion users.

## Search Console and indexing

Add `https://subhampanigrahi.is-a.dev/` as a **URL-prefix** property in Google Search Console. Use a URL-prefix property for the active custom domain. Use the HTML tag verification method and keep the exact issued tag in the homepage head after verification.

After the Pages build completes, verify ownership in Search Console, submit `https://subhampanigrahi.is-a.dev/sitemap.xml`, and inspect/request indexing for the homepage. Ownership verification and sitemap submission are account actions; adding metadata alone does not complete them or guarantee indexing.

The sitemap contains only the homepage and contact page. The thank-you page uses `noindex, follow`. Canonical URLs consistently use the published HTTPS project path. The custom domain serves `robots.txt` from the repository root.
