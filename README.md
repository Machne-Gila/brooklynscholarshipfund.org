# brooklynscholarshipfund.org

Website for Brooklyn Scholarship Fund Inc., served by GitHub Pages at https://brooklynscholarshipfund.org.

- Each page is a plain HTML file (`index.html`, `about/index.html` and so on). There is no build step.
- `assets/` holds the shared styles, script and street drawing. The header and footer are repeated in every page, so change them in all seven.
- `assets/site.js` can count gifts that come from Google ads. It stays off while `GOOGLE_ADS_ID` is empty. The give app has the matching setting.
- `CNAME` holds the custom domain.
- `fonts/` holds the self-hosted fonts, each under the SIL Open Font License. The pages use Libre Franklin.
