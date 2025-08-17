# Single Product Shop

A modern, responsive single-page e-commerce website built with React and Tailwind CSS. This application is designed to showcase and sell a single product with a clean, minimalistic design.

## Features

- **Modern Design**: Clean, minimalistic UI with white background, rounded corners, and soft shadows
- **Responsive Layout**: Mobile-first design that works perfectly on all devices
- **Interactive Checkout**: Modal-based checkout form with form validation
- **Payment Options**: Support for Bank Transfer and Cash on Delivery
- **Contact Information**: Easy-to-find contact details and social media links
- **Smooth Animations**: Hover effects and transitions for better user experience
- **Multi-language Support**: Available in English, Spanish, French, Chinese, and Turkish
- **Language Detection**: Automatically detects browser language on first visit
- **Language Persistence**: Remembers user's language preference

## Tech Stack

- **React 18**: Modern React with functional components and hooks
- **Tailwind CSS**: Utility-first CSS framework for styling
- **PostCSS**: CSS processing
- **Create React App**: Development environment

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository or download the files
2. Navigate to the project directory:
   ```bash
   cd singleproductshop
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

To create a production build:

```bash
npm run build
```

This will create an optimized build in the `build` folder.

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation and logo
│   ├── Hero.js            # Product showcase section
│   ├── CheckoutModal.js   # Checkout form modal
│   ├── Footer.js          # Contact and social links
│   └── LanguageSelector.js # Language selection component
├── contexts/
│   └── LanguageContext.js # Language management context
├── locales/
│   ├── en.js             # English translations
│   ├── es.js             # Spanish translations
│   ├── fr.js             # French translations
│   ├── zh.js             # Chinese translations
│   └── tr.js             # Turkish translations
├── App.js                 # Main application component
├── index.js              # React entry point
└── index.css             # Global styles and Tailwind imports
```

## Customization

### Product Information

Edit the product details in `src/components/Hero.js`:

```javascript
const product = {
  name: "Your Product Name",
  description: "Your product description",
  price: "$Your Price",
  image: "Your product image URL"
};
```

### Contact Information

Update contact details in `src/components/Footer.js`:

```javascript
const contactInfo = {
  email: "your-email@domain.com",
  phone: "+1 (555) 123-4567",
  instagram: "https://instagram.com/yourhandle",
  whatsapp: "https://wa.me/yournumber"
};
```

### Styling

The project uses Tailwind CSS with custom configuration in `tailwind.config.js`. You can:

- Modify the color scheme by updating the `primary` colors
- Add custom components in `src/index.css`
- Adjust spacing, typography, and other design tokens

### Adding New Languages

To add a new language:

1. Create a new translation file in `src/locales/` (e.g., `de.js` for German)
2. Follow the same structure as existing translation files
3. Add the language to the `translations` object in `src/contexts/LanguageContext.js`
4. Add the language name and flag to the `languageNames` and `languageFlags` objects in `src/components/LanguageSelector.js`

## Features in Detail

### Header Section
- Responsive navigation with mobile hamburger menu
- Sticky positioning for better UX
- Smooth hover effects

### Hero/Product Section
- Large product image with hover effects
- Product name, description, and pricing
- Feature highlights with icons
- Two CTA buttons for different payment methods
- Trust indicators

### Checkout Modal
- Form validation for all fields
- Payment method display
- Responsive design
- Success confirmation message
- Backdrop click to close

### Footer
- Contact information with clickable links
- Social media icons (Instagram, WhatsApp)
- Business hours
- Legal links

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support or questions, please contact:
- Email: hello@singleproductshop.com
- Phone: +1 (555) 123-4567

---

Built with ❤️ using React and Tailwind CSS
