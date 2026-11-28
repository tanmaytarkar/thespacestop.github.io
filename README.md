# The Space Stop: setup guide

A free static site for GitHub Pages. You pay only for the domain.

## What lives where
| To change | Edit |
|---|---|
| Site title, links, form ID | `_config.yml` |
| Menu | `_data/nav.yml` |
| Home-page solar system (planets, speeds, colours) | `_data/planets.yml` |
| Starfield, motion/contrast buttons | `assets/js/site.js` |
| Gallery photos | add a file to `assets/images/`, then 4 lines in `_data/gallery.yml` |
| New blog post | new file in `_posts/` named `YYYY-MM-DD-title.md` (copy an existing one for the top block) |
| Home, Learn, Gear, News, Resources | `index.html`, `learn.md`, `gear.md`, `news.md`, `resources.md` |
| Colors and fonts | `assets/css/style.css` (top `:root` block) |

You can edit any file directly on github.com (pencil icon, then Commit). The site rebuilds in about a minute.

## 1. Put it on GitHub
1. Create a free account and a **public** repository named `thespacestop` (or `YOURUSERNAME.github.io`).
2. Upload everything in this folder (Add file > Upload files), then commit.
3. Repo **Settings > Pages**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`.

## 2. Add your photos
Replace the four placeholder images in `assets/images/` (same file names) with your originals. Download them from your Wix media manager. Resize to about 1600 px wide to keep the site fast.

## 3. Point your Wix domain at GitHub
1. Edit the `CNAME` file so it contains only your domain, e.g. `thespacestop.com`.
2. In Wix: **Domains > (your domain) > Manage DNS Records**. Remove the existing A and `www` CNAME records that point to Wix, then add:
   - Four **A** records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - One **CNAME** for `www` pointing to `YOURUSERNAME.github.io`
3. Back in repo **Settings > Pages**, enter your custom domain, wait for the DNS check, then tick **Enforce HTTPS**.
4. Set `url:` in `_config.yml` to `https://yourdomain.com`.

DNS can take from minutes to a few hours. Check GitHub's current IP list at docs.github.com ("Managing a custom domain for your GitHub Pages site") before entering them.

## 4. Make the form work
Sign up free at formspree.io, create a form, and paste its ID (the part after `/f/`) into `formspree_id` in `_config.yml`.

## The solar system on the home page
Each planet in `_data/planets.yml` is a link. Change `name`, `url` and `desc` to point it at any page. To add a planet, copy a block and give it its own `r` (orbit radius, keep between 20 and 48), `seconds` (time for one lap, bigger is slower), `angle` (start position) and `look` (earth, jupiter, saturn, mars or ice). The list of cards under the diagram is generated from the same file, so the two always match.

Visitors can pause motion and switch to high contrast from the footer. Their system settings (reduced motion, more contrast) are respected automatically.
