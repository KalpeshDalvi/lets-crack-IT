# Let's Crack IT With KD

A modern, responsive personal brand website focused on Cloud, SRE, DevOps, and Production Engineering.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Content**: Markdown-based blog posts
- **Deployment**: Static export ready (supports Cloud Run, Vercel, Netlify, etc.)

## 🎨 Features

- ✅ Fully responsive design
- ✅ Dark theme (slate/indigo color scheme)
- ✅ SEO-optimized
- ✅ Static site generation
- ✅ Markdown blog support
- ✅ Modular component architecture
- ✅ TypeScript for type safety

## 📁 Project Structure

```
lets-crack-IT/
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Home page
│   ├── about/               # About page
│   ├── blog/                # Blog index and dynamic routes
│   ├── resources/           # Resources page
│   └── contact/             # Contact page
├── components/              # Reusable components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── Container.tsx
├── content/                 # Blog content
│   └── blog/               # Markdown blog posts
├── lib/                    # Utility functions
│   ├── blog.ts            # Blog post utilities
│   └── markdown.ts        # Markdown processing
├── types/                  # TypeScript types
│   └── blog.ts
├── public/                 # Static assets
└── ...config files
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd lets-crack-IT
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Adding Blog Posts

Create a new markdown file in `content/blog/`:

```markdown
---
title: "Your Post Title"
date: "2025-01-08"
category: "Category Name"
excerpt: "A brief description of your post"
---

# Your Post Title

Your content here...
```

The file name (without `.md`) becomes the URL slug.

## 🏗️ Building for Production

### Static Export

```bash
npm run build
```

This generates a static site in the `out/` directory, ready for deployment to:
- Google Cloud Run
- Vercel
- Netlify
- AWS S3 + CloudFront
- Any static hosting provider

### Environment Variables

No environment variables needed for the basic setup. Add them as needed for:
- Contact form backend integration
- Analytics
- CMS integration

## 🎨 Customization

### Colors

Edit [tailwind.config.ts](tailwind.config.ts) to change the color scheme:

```typescript
colors: {
  background: 'var(--background)',
  foreground: 'var(--foreground)',
}
```

### Metadata

Update SEO metadata in [app/layout.tsx](app/layout.tsx):

```typescript
export const metadata: Metadata = {
  title: "Your Site Title",
  description: "Your description",
  // ...
}
```

## 📄 Pages

- **Home** (`/`): Hero section, featured topics, latest blog posts
- **About** (`/about`): Biography and timeline
- **Blog** (`/blog`): Blog post listing
- **Blog Post** (`/blog/[slug]`): Individual blog post pages
- **Resources** (`/resources`): Tools and book recommendations
- **Contact** (`/contact`): Contact form (client-side UI)

## 🤝 Contributing

This is a personal website, but suggestions and improvements are welcome!

## 📜 License

MIT License - feel free to use this as a template for your own site.

## 🔗 Connect

- YouTube: [@letscrackitwithkd](https://youtube.com/@letscrackitwithkd)
- LinkedIn: [Your LinkedIn]
- GitHub: [Your GitHub]

---

Built with ❤️ using Next.js and Tailwind CSS
