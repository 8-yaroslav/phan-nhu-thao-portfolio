# Thảo — Hybrid Portfolio

## What's included
- `index.html`: public portfolio (HTML/CSS/JS).
- `admin/index.html`: Decap CMS editor.
- `admin/config.yml`: CMS configuration.
- `admin/guide.html`: setup notes.
- `data/`: content data edited by CMS.
- `uploads/`: media uploaded through CMS.

## Setup
1. Create a GitHub repository for this folder and push all files to the `main` branch.
2. In `admin/config.yml`, replace `YOUR_GITHUB_USERNAME/YOUR_REPOSITORY` with your actual GitHub repo, e.g. `username/portfolio`.
3. Deploy the repository to Netlify. For Decap CMS GitHub authentication, configure a supported OAuth flow for the site (Netlify Identity/Git Gateway is an alternative if enabled and configured; otherwise use a GitHub OAuth provider). The CMS will not authenticate until this is configured.
4. Visit `/admin/` on the deployed site and sign in.
5. Use the CMS to edit homepage text, create coursework entries, and update projects. Commits to GitHub trigger redeployment if automatic deploy is enabled.

## Important
- Do not publish personal phone numbers, home address, student ID, passwords, or private documents.
- The sample coursework and profile text are placeholders; replace them.
- This starter uses JSON content files so the public page can render them without a build step.
- `content` in coursework supports Markdown/HTML through the CMS widget; the front-end currently renders the stored content as HTML. Only add content you trust.
