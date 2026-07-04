# Keshavardhan Personal Brand Website

Premium personal branding website for Keshavardhan, a Senior Looker and BigQuery Trainer, Power BI Developer, Data Analytics Consultant, and Generative AI enthusiast.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn-style reusable UI primitives
- Framer Motion
- Lucide Icons
- React Hook Form
- MDX-ready blog support
- Dark and light mode
- SEO metadata, sitemap, and robots.txt
- Netlify-ready deployment config

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Content Editing

Most visible content is stored in the `data` folder:

- `data/site.ts`
- `data/courses.ts`
- `data/projects.ts`
- `data/blog.ts`
- `data/resources.ts`

Update those files to change courses, projects, testimonials, resources, social links, and homepage profile details without rewriting UI components.

## Project Structure

```text
app/
components/
components/ui/
components/layout/
components/home/
components/projects/
components/blog/
components/courses/
components/contact/
data/
content/
public/
styles/
lib/
hooks/
types/
utils/
```

## Deployment

This project is ready for GitLab and Netlify. On Netlify, use:

- Build command: `npm run build`
- Publish directory: `.next`

The included `netlify.toml` enables the official Next.js runtime.
