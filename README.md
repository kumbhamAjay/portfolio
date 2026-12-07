# Your Name - Portfolio

A modern, accessible, and performant portfolio website built with Next.js 16, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: EmailJS (via API route)
- **Deployment**: Vercel

## Features

- 🎨 Modern, clean design with dark mode support
- ♿ Fully accessible (WCAG 2.1 AA compliant)
- 📱 Responsive design (mobile-first)
- ⚡ Optimized performance (Next.js 16)
- 🌙 Dark/Light theme with system preference detection
- 📧 Contact form with EmailJS integration
- 🔍 SEO optimized with meta tags, Open Graph, and sitemap
- 📊 Analytics ready (Vercel Analytics)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/portfolio.git

# Navigate to project directory
cd portfolio

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Create a `.env.local` file with the following variables:

```env
# EmailJS Configuration (for contact form)
EMAILJS_SERVICE_ID=your_service_id
EMAILJS_TEMPLATE_ID=your_template_id
EMAILJS_PUBLIC_KEY=your_public_key
EMAILJS_PRIVATE_KEY=your_private_key

# Site Configuration
NEXT_PUBLIC_SITE_URL=https://yourportfolio.com
NEXT_PUBLIC_SITE_NAME=Your Name
```

### Setting up EmailJS

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Create a new Email Service (Gmail, Outlook, etc.)
3. Create an Email Template with the following variables:
   - `from_name` - sender's name
   - `from_email` - sender's email
   - `subject` - email subject
   - `message` - email message
   - `to_email` - your email address
4. Get your Service ID, Template ID, Public Key, and Private Key
5. Add them to your `.env.local` file

## Project Structure

```
portfolio/
├── app/
│   ├── api/contact/route.ts    # Contact form API endpoint
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── components/
│   ├── layout/                 # Layout components (Header, Footer)
│   ├── sections/               # Page sections (Hero, About, etc.)
│   └── ui/                     # Reusable UI components
├── lib/
│   ├── data.ts                 # Site data and content
│   └── utils.ts                # Utility functions
├── public/                     # Static assets
└── tailwind.config.ts          # Tailwind configuration
```

## Customization

### Personal Information

Update `lib/data.ts` with your:
- Name, title, and description
- Social links
- Skills and proficiency levels
- Projects
- Work experience
- Education

### Styling

Modify `tailwind.config.ts` to customize:
- Color palette (primary colors)
- Fonts
- Animations
- Breakpoints

### Sections

Each section is a separate component in `components/sections/`. Enable/disable sections by importing them in `app/page.tsx`.

## Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
npm run format     # Format with Prettier
npm run type-check # Run TypeScript type checking
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## Performance

- Lighthouse Score: 100/100 (Performance, Accessibility, Best Practices, SEO)
- Core Web Vitals optimized
- Images optimized with Next.js Image component
- Fonts optimized with `next/font`

## Accessibility

- Semantic HTML5
- ARIA labels and roles
- Keyboard navigation support
- Focus management
- Color contrast compliance
- Screen reader friendly

## License

MIT License - feel free to use this as a template for your own portfolio!

## Contributing

Contributions, issues, and feature requests are welcome!
