# Paradise Nursery Shopping Application

## Project Overview
Paradise Nursery is a fully functional e-commerce shopping application for purchasing houseplants. Built with React and Redux, it provides a seamless shopping experience with a beautiful user interface.

## Features
- **Landing Page**: Welcome page with company information and call-to-action button
- **Product Listing**: Browse 18+ different houseplants across 3 categories
  - Air Purifying Plants
  - Aromatic Fragrant Plants
  - Medicinal Plants
- **Shopping Cart**: Full cart management with:
  - Add/Remove items
  - Adjust quantities
  - Real-time price calculations
  - Dynamic cart icon with item count
- **Responsive Design**: Works on desktop and mobile devices

## Technologies Used
- React 18
- Redux Toolkit for state management
- React Router for navigation
- CSS3 for styling
- GitHub Pages for deployment

## Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/e-plantShopping.git
```

2. Navigate to project directory:
```bash
cd e-plantShopping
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

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner

## Project Structure
```
e-plantshopping/
├── public/
├── src/
│   ├── components/
│   │   ├── AboutUs.jsx
│   │   ├── CartItem.jsx
│   │   ├── CartItem.css
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── LandingPage.jsx
│   │   ├── LandingPage.css
│   │   ├── ProductList.jsx
│   │   └── ProductList.css
│   ├── store/
│   │   ├── CartSlice.jsx
│   │   └── store.js
│   ├── App.js
│   ├── App.css
│   └── index.js
└── package.json
```

## Deployment
This application is deployed on GitHub Pages.

Live URL: [Your deployment URL will go here]

## Author
[Your Name]

## License
This project was created as part of the IBM Full Stack Developer course.