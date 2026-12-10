# TubeTranscript

A responsive YouTube transcript generator and subtitle downloader.

## Features
- YouTube video URL validation (watch, youtu.be, Shorts, embed and live links)
- Transcript retrieval through FreeTranscriptAPI
- Optional language selection
- Timestamped transcript display
- Copy transcript
- Download TXT, SRT, VTT and JSON
- Responsive layout and basic SEO metadata

## Deploy to Netlify
1. Create a GitHub repository named `tubetranscript`.
2. Upload all files and folders from this project to the repository. Keep `index.html`, `netlify.toml`, and the `netlify/` folder at the repository root.
3. In Netlify, choose **Add new site → Import an existing project** and connect the GitHub repository.
4. Build command: leave blank. Publish directory: `.`. The included `netlify.toml` also sets these values.
5. Deploy. Netlify automatically detects the function in `netlify/functions`.

## Transcript API
The backend function calls FreeTranscriptAPI:
`https://api.freetranscriptapi.com/v1/transcript`

It currently works without an API key subject to the provider's anonymous rate limits (documented as 20 requests per hour per IP, with a shared daily cap). For a higher allowance:
1. Create an account at https://freetranscriptapi.com/
2. Create an API key in its dashboard.
3. In Netlify: **Site configuration → Environment variables → Add a variable**
4. Name: `FREETRANSCRIPT_API_KEY`
5. Value: your API key
6. Save, then trigger a new deploy.

Never put the API key in `index.html` or any public JavaScript file.

## Custom domain
After deploying, add `tubetranscript.com` in Netlify's **Domain management** and follow Netlify's DNS instructions. You must own the domain before connecting it.

## Notes
- Transcript availability depends on the upstream provider and captions available for the video.
- This site extracts captions; it does not download YouTube video/audio.
- Add your own Privacy Policy, Terms and Contact details before public promotion.
- The name and domain do not imply affiliation with YouTube or Google.


## Verify the backend after deployment
Open this URL on your deployed Netlify site:
`https://YOUR-SITE.netlify.app/.netlify/functions/health`

Expected JSON:
`{"ok":true,"service":"TubeTranscript backend","message":"Netlify Functions are deployed."}`

If you see a Netlify 404 page or HTML instead, the function was not deployed. In Netlify check:
- Site configuration → Build & deploy → Build settings
- Base directory: blank (unless your app is inside a subfolder)
- Publish directory: `.`
- Functions directory: `netlify/functions`
- Confirm `netlify.toml` is at the repository root and `netlify/functions/transcript.js` exists.
Then trigger **Deploys → Trigger deploy → Clear cache and deploy site**.


## SEO and legal starter pages
See `SEO-SETUP-GUIDE.md` before launch. Replace the contact email placeholder, review the policy/terms, and make sure the canonical and sitemap domain is the real primary domain you own and have connected. Google Analytics and Search Console require your own account IDs/verification; none are fabricated or preconfigured.
