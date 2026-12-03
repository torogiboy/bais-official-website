# BAIHS Official School Website

A responsive, multi-page static website starter for **Balbalan Agro-Industrial High School (BAIHS)**, Balantoy, Balbalan, Kalinga, Philippines.

## Technology
- HTML5, CSS3, vanilla JavaScript
- No backend, database, build tools, or paid dependencies required
- Designed for GitHub Pages project-site deployment
- Uses local SVG placeholders so the site works immediately without external image dependencies

## Pages
- `index.html` — Home
- `about.html` — About the school
- `academics.html` — Academic programs
- `tve.html` — Technical-Vocational Education
- `rural-farm-school.html` — Rural Farm School initiatives
- `news.html` — Announcements and news
- `personnel.html` — Personnel directory template
- `gallery.html` — School gallery
- `resources.html` — Public downloads and digital learning links
- `contact.html` — Contact details and location

## 1. Preview locally
1. Extract the ZIP file.
2. Open the extracted `BAIHS-Official-Website` folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code **Live Server** extension.
4. Check all pages and links before publishing.

No compilation or installation is needed.

## 2. Replace placeholders before publication
Search the project for `EDIT THIS`, `PLACEHOLDER`, and `example.com`.

Update:
- School logo: replace `images/logo-placeholder.svg` with an authorized school logo (keep the filename `logo-placeholder.svg`, or update references in all HTML pages).
- School history, vision, mission, core values, and program details: verify against official school/DepEd documents.
- Personnel names and photographs: add only approved public-facing information.
- Contact details and social media links: use verified official accounts.
- Moodle/BAIHS Depot, Khan Academy, and FrontLearners URLs: replace sample links in `js/data.js`.
- Gallery: replace local SVG sample images with school photographs approved for publication.
- Downloads: place only public documents in `documents/` and update links in `resources.html`.

**Privacy:** Do not publish learner records, SF10, grades, personal contact details, confidential school documents, passwords, or API keys. Obtain appropriate authorization for photographs and personal information. Follow the Data Privacy Act of 2012 and applicable DepEd policies.

## 3. GitHub Pages deployment
1. Sign in at https://github.com/.
2. Create a **Public** repository named `baihs-official-website` (or another suitable name).
3. Open the repository and choose **Add file → Upload files**.
4. Upload the *contents* of this folder, not the outer folder itself. `index.html` must be in the repository root.
5. Commit the files to the `main` branch.
6. Open **Settings → Pages**.
7. Under **Build and deployment**, choose **Deploy from a branch**.
8. Select branch `main` and folder `/(root)`, then click **Save**.
9. Wait for deployment. GitHub will show the published URL, usually:
   `https://YOUR-USERNAME.github.io/baihs-official-website/`

If you instead name the repository `YOUR-USERNAME.github.io`, the site is published at the root URL `https://YOUR-USERNAME.github.io/`.

Official guide: https://docs.github.com/en/pages/quickstart

## 4. Updating the site
- Edit HTML pages for page content.
- Edit `css/style.css` for colors, layout, and typography.
- Edit `js/data.js` for announcements and quick links.
- Add approved images to `images/`.
- Add public documents to `documents/`.
- Upload/commit changes to GitHub. GitHub Pages automatically redeploys.

## 5. Add a custom domain later
After the site works on its GitHub Pages URL:
1. Register an eligible domain through an appropriate registrar. Verify availability, eligibility, fees, and documentary requirements directly with the registrar.
2. In the repository, open **Settings → Pages → Custom domain** and enter the chosen hostname.
3. Configure DNS at the registrar according to GitHub's current instructions. For a root/apex domain, GitHub documents four A records:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
4. For `www`, create a CNAME pointing to `YOUR-USERNAME.github.io` (replace with your GitHub username).
5. Verify domain ownership in GitHub account settings when available, wait for DNS propagation, then enable **Enforce HTTPS** when offered.

Do not delete unrelated DNS records such as MX records used for email. Follow the current official guide:
https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

## Important limitations
GitHub Pages hosts static files. It does not run PHP, MySQL, server-side login, or a secure enrollment/student information system. For forms, databases, authentication, and private records, use a properly secured backend service. Do not simulate a login system in client-side JavaScript.

## Content accuracy note
This project contains editable sample copy and clearly marked placeholders. It is not an official statement of school policy, school statistics, awards, staff assignments, contact information, or DepEd endorsement. Have the school administration verify content before public release.
