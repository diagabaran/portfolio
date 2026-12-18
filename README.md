# Diana Rose C. Gabaran — Portfolio

A fast, accessible personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React** and **React Icons**.

The site is statically exported to `out/`, so it can be hosted on Vercel, GitHub Pages, Netlify or any static host.

---

## 1. Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server with hot reload |
| `npm run build` | Production build + static export to `out/` |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript checks |
| `npm run preview` | Serves the exported `out/` folder |

---

## 2. Edit your content

**Everything personal lives in [`data/portfolio.ts`](data/portfolio.ts).**

- `profile`: name, title, tagline, bio, location, email, GitHub/LinkedIn, photo, CV.
- `skillGroups`, `education`, `projects`, `certificates`.
- `contact.mapEmbedUrl`: the Impasug-ong map.
- `site.url`: your deployed URL (used for SEO tags).

Empty fields (`""`) and empty arrays (`[]`) are hidden automatically. Sections with no content disappear, including their nav link. That is why there is **no Experience section** yet: `experience` is empty until you have an OJT or job to add.

### Assets to add

| File | Used for |
| --- | --- |
| `public/profile.jpg` | Hero portrait (initials are shown until it exists) |
| `public/cv.pdf` | **Download CV** button (hidden until it exists) |
| `public/certificates/cpp.jpg` | C++ Programming Part 2 certificate |
| `public/certificates/api.jpg` | API certificate |
| `public/certificates/codelab.jpg` | Code-Lab certificate |

Certificate images can be clicked to open a full-screen preview. If an image is missing, the card still shows its details without a broken "Enlarge" button.

---

## 3. Contact form (Web3Forms)

1. Get a free key at <https://web3forms.com> (it is tied to your email inbox).
2. Copy `.env.example` to `.env.local`:
   ```bash
   copy .env.example .env.local     # PowerShell / CMD
   ```
3. Paste your key:
   ```
   NEXT_PUBLIC_WEB3FORMS_KEY=your-key-here
   ```
4. Restart `npm run dev`.

Without a key the form is hidden (no dead button). `NEXT_PUBLIC_` variables are baked in at build time, so after changing the key you must rebuild or redeploy.

The key is safe in the browser: Web3Forms keys are designed for client-side HTML forms.

---

## 4. Design & SEO

- **Theme:** violet `#7C3AED` with lavender-tinted neutrals, defined as CSS variables in `app/globals.css`. Change `--accent`, `--bg`, `--ink`, ... there to re-theme the whole site.
- **Dark/light mode:** follows the system by default, remembers your choice, no flash on load.
- **SEO:** title, description and Open Graph tags come from your data in `app/layout.tsx`. Set `site.url` after deployment. Favicon: `app/icon.svg`.
- Optional social preview: add `public/og.png` (1200×630) and set `site.ogImage = "/og.png"`.

---

## 5. Folder structure

```
├─ app/
│  ├─ layout.tsx          # html shell, fonts, theme script, metadata
│  ├─ page.tsx            # decides which sections render
│  ├─ globals.css         # color tokens, base styles, utilities
│  ├─ icon.svg            # favicon
│  └─ not-found.tsx       # 404 page
├─ components/
│  ├─ navbar.tsx          # sticky nav, active section, mobile menu
│  ├─ hero.tsx            # name, title, tagline, photo, buttons
│  ├─ about.tsx
│  ├─ skills.tsx          # grouped skills with brand logos
│  ├─ education.tsx
│  ├─ timeline.tsx        # shared timeline (education/experience)
│  ├─ projects.tsx        # project cards
│  ├─ project-modal.tsx   # accessible details dialog
│  ├─ project-thumb.tsx   # screenshot with fallback
│  ├─ certificates.tsx    # certificate cards
│  ├─ lightbox.tsx        # click-to-enlarge preview
│  ├─ contact.tsx
│  ├─ contact-form.tsx    # Web3Forms + validation + states
│  ├─ section.tsx         # numbered section shell
│  ├─ reveal.tsx          # scroll animation (reduced-motion aware)
│  ├─ theme-toggle.tsx
│  ├─ scroll-progress.tsx
│  ├─ social-links.tsx
│  ├─ back-to-top.tsx
│  └─ footer.tsx
├─ data/portfolio.ts      # ★ all content
├─ lib/
│  ├─ sections.ts         # which sections exist + numbering
│  ├─ tech-icons.tsx      # skill name → brand logo
│  └─ utils.ts
├─ public/                # profile.jpg, cv.pdf, certificates/, projects/
├─ next.config.mjs        # output: "export"
└─ tailwind.config.ts
```

---

## 6. Push to GitHub

1. Create an empty repo at <https://github.com/new> (no README).
2. In this folder:
   ```bash
   git init
   git add .
   git commit -m "Personal portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```

`.env.local`, `node_modules`, `.next` and `out` are ignored by `.gitignore`.

---

## 7. Deploy on Vercel

1. Push the project to GitHub (section 6).
2. Go to <https://vercel.com>, sign in with GitHub.
3. **Add New → Project** → import your repository.
4. Vercel detects Next.js automatically; keep the default settings.
5. Add an environment variable:
   - **Key:** `NEXT_PUBLIC_WEB3FORMS_KEY`
   - **Value:** your Web3Forms key
6. Click **Deploy**.
7. Copy the live URL into `site.url` in `data/portfolio.ts` and push again.

Every push to `main` redeploys automatically. Any static host works too: upload the `out/` folder from `npm run build`.

---

## 8. Accessibility & performance

- Semantic landmarks, skip-to-content link, labelled sections.
- Keyboard support: visible focus rings, focus trap + `Escape` in dialogs, `Escape` closes the mobile menu.
- Alt text on images; decorative elements are `aria-hidden`.
- `prefers-reduced-motion` disables animations and smooth scrolling.
- Only interactive pieces are client components, keeping the JS bundle small.
