# TubeTranscript SEO & launch checklist

## Files added
- `privacy.html`, `terms.html`, `contact.html`
- `robots.txt`, `sitemap.xml`
- Structured data (WebApplication), Open Graph and Twitter metadata in `index.html`
- Footer links to the policy and contact pages

## Before deploying
1. Confirm that you own and have connected `tubetranscript.com`. If not, do not use the custom-domain canonical URLs yet; replace them with your actual primary Netlify URL or wait until the custom domain is connected.
2. In `contact.html`, replace `YOUR-CONTACT-EMAIL@example.com` with an email address you control.
3. Review the Privacy Policy and Terms. The privacy text currently describes the transcript provider and says analytics/ads may not yet be enabled. Update it if you enable analytics, ads, cookies, contact forms, or other third-party services. These are starter templates, not legal advice.
4. Check every page on mobile after deployment.

## Google Search Console
1. Open https://search.google.com/search-console/
2. Add your verified domain or URL-prefix property.
3. Complete Google's ownership verification. If using the HTML meta-tag method, add the exact verification meta tag Google gives you to the `<head>` of `index.html`, then redeploy.
4. Once the custom domain is live, submit `https://tubetranscript.com/sitemap.xml`.
5. Use URL Inspection to request indexing for the home, privacy, terms and contact pages. Indexing is not guaranteed.

## Google Analytics (optional)
1. Create a GA4 property at https://analytics.google.com/.
2. Obtain your Measurement ID (format `G-XXXXXXXXXX`).
3. Add Google's current official tag to the `<head>` of `index.html` using the ID from your account.
4. Update the Privacy Policy and provide any consent choices required for your visitors and applicable laws. Do not paste a made-up ID.

## Important
- SEO metadata does not guarantee rankings or indexing.
- Sitemap and canonical URLs must use the real, preferred live domain.
- Do not claim the site is affiliated with YouTube or Google.
- Review YouTube's terms, the transcript provider's terms, and applicable copyright/privacy requirements before public launch or monetization.
