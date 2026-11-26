# Personal Portfolio Website

Next.js (App Router) + React + CSS + Lucide React.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build check
```

## Edit your content

Everything (name, bio, projects, experience, skills, achievements, links) is in
`data/portfolio.js`. Entries marked `SAMPLE` are placeholders — replace them.

## Structure

```
app/            routes: / /about /projects /experience /skills /achievements /contact
components/     Navbar, Footer, Button, ProjectCard, PageHeader, ThemeToggle, ContactForm
data/           portfolio.js (all content)
```

## Contact form

Validates client-side but has no backend. In `components/ContactForm.js`
(`handleSubmit`), POST the values to Formspree or Web3Forms to receive real messages.

## Deploy (Vercel)

1. Push to GitHub: `git init && git add . && git commit -m "init"` then push to a new repo.
2. Go to vercel.com → New Project → import the repo → Deploy (defaults work for Next.js).
