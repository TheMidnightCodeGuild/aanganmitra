# Aanganmitra - Real Estate Website

A modern, responsive website for Aanganmitra, a real estate brokerage firm. Built with Next.js, React, and Tailwind CSS.

## Features

- **Responsive Design**: Mobile-first approach with beautiful UI/UX
- **Component-Based Architecture**: Modular components for easy maintenance
- **Routing**: Separate pages for Home, About, Services, and Contact
- **Contact Form**: Functional contact form with validation
- **Animations**: Smooth animations and transitions
- **SEO Optimized**: Meta tags and proper page structure

## Project Structure

```
aanganmitra/
├── components/           # Reusable React components
│   ├── Layout.js        # Main layout wrapper
│   ├── Navbar.js        # Navigation component
│   ├── Hero.js          # Hero section component
│   ├── About.js         # About section component
│   ├── Services.js      # Services section component
│   ├── Contact.js       # Contact form component
│   └── Footer.js        # Footer component
├── pages/               # Next.js pages
│   ├── index.js         # Home page
│   ├── about.js         # About page
│   ├── services.js      # Services page
│   ├── contact.js       # Contact page
│   ├── _app.js          # App wrapper
│   └── _document.js     # Document wrapper
├── styles/              # Global styles
│   └── globals.css      # Global CSS with Tailwind
├── public/              # Static assets
└── package.json         # Dependencies and scripts
```

## Components

### Layout.js

- Wraps all pages with consistent header and footer
- Handles SEO meta tags
- Provides consistent styling

### Navbar.js

- Fixed navigation bar
- Responsive design
- Smooth scrolling navigation links

### Hero.js

- Main landing section
- Call-to-action buttons
- Feature highlights

### About.js

- Company information
- Key features and benefits
- Animated content cards

### Services.js

- Comprehensive service offerings
- Detailed service descriptions
- Interactive service cards

### Contact.js

- Contact form with validation
- Contact information display
- Form submission handling

### Footer.js

- Social media links
- Quick navigation links
- Company information

## Pages

### Home Page (/)

- Hero section
- About section
- Services overview
- Contact form

### About Page (/about)

- Detailed company information
- Team highlights
- Company values

### Services Page (/services)

- Complete service catalog
- Service details
- Pricing information

### Contact Page (/contact)

- Contact form
- Office locations
- Business hours

## Technologies Used

- **Next.js 15.4.6**: React framework for production
- **React 19.1.0**: UI library
- **Tailwind CSS 4**: Utility-first CSS framework
- **ESLint**: Code linting
- **PostCSS**: CSS processing

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd aanganmitra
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

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Customization

### Styling

- Modify `styles/globals.css` for global styles
- Update Tailwind classes in components for component-specific styling
- Add custom animations in the CSS file

### Content

- Update text content in respective component files
- Modify contact information in `Contact.js`
- Update service details in `Services.js`

### Images

- Add images to the `public/` directory
- Update image paths in components

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

- Build the project: `npm run build`
- Deploy the `out/` directory to your hosting platform

## Features to Add

- [ ] Property listing functionality
- [ ] User authentication
- [ ] Admin dashboard
- [ ] Blog section
- [ ] Property search filters
- [ ] Image gallery
- [ ] Testimonials section
- [ ] Newsletter subscription
- [ ] Multi-language support
- [ ] Dark mode toggle

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Contact

For any questions or support, please contact:

- Email: info@aanganmitra.com
- Phone: +91 98765 43210

---

**Aanganmitra** - Your Trusted Real Estate Partner
