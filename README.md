
# ShopEase – E-Commerce Storefront

ShopEase is a responsive e-commerce storefront built with React. It uses the Fake Store API to display products and provides a simple shopping experience with product details, search, category filtering, sorting, cart management, and a wishlist.

## Screenshots

### Home page
<img width="1881" height="880" alt="Screenshot 2026-12-13 174901" src="https://github.com/user-attachments/assets/96ff5d3f-dbbd-4343-8b49-825fb9e74619" />

### Product listing, search, filters, and sorting
<img width="1876" height="1026" alt="Screenshot 2026-12-13 175849" src="https://github.com/user-attachments/assets/c111a5ac-8514-4fcb-bf90-ffd185efa026" />


### Shopping cart
<img width="1885" height="935" alt="Screenshot 2026-12-13 175932" src="https://github.com/user-attachments/assets/6fd7bbc0-905e-4204-b101-d9ab3c573205" />


### Wishlist
<img width="1888" height="985" alt="Screenshot 2026-12-13 175913" src="https://github.com/user-attachments/assets/e4bba727-ac8e-4e90-b53e-7b6254566928" />


## Features

- Fetches product data from the [Fake Store API](https://fakestoreapi.com/).
- Responsive product listing layout.
- Product details page for individual products.
- Search products by title.
- Filter products by category.
- Sort products by price (low to high and high to low) and rating.
- Add products to the shopping cart.
- Increase or decrease item quantities and remove items.
- Automatically calculates the subtotal and total.
- Saves cart contents in browser `localStorage`.
- Wishlist with browser `localStorage` persistence.
- Pagination for the product listing.
- Loading, error, empty-cart, and not-found states.
- Client-side navigation with React Router.

## Tech Stack

- React
- JavaScript (ES6+)
- Vite
- React Router DOM
- Context API
- HTML5
- CSS3
- Fake Store API
- Browser `localStorage`

## Getting Started

### Prerequisites

- Node.js and npm installed.
- Git installed (optional, for version control).

### Installation

1. Clone this repository:

   ```bash
   git clone <YOUR_GITHUB_REPOSITORY_URL>
   ```

2. Move into the project directory:

   ```bash
   cd ecommerce-store
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Creates the production build. |
| `npm run preview` | Previews the production build locally. |

## Project Structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   └── ProductCard.jsx
├── context/
│   └── CartContext.jsx
├── pages/
│   ├── Home.jsx
│   ├── ProductDetails.jsx
│   ├── Cart.jsx
│   ├── Wishlist.jsx
│   └── NotFound.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## API

Product information is retrieved from:

- `https://fakestoreapi.com/products`
- `https://fakestoreapi.com/products/:id`

The application requires an internet connection to retrieve product data from the API.

## Deployment

The application can be deployed using Vercel or Netlify.

After deployment, add your live deployment URL here:

**Live Demo:** `<ADD_YOUR_DEPLOYED_URL>`

## Screenshots

The screenshots in the `assets` folder show the home page, product listing, cart, and wishlist views.

## AI Usage

AI tools were used as development assistance for planning, code guidance, debugging, and README preparation. The project was reviewed and tested locally by the developer.

## Notes

- This is an academic/demo storefront.
- The checkout button is a demonstration only. It does not process real payments.
- Product data and product images are provided by the Fake Store API.

---

**Project:** ShopEase – E-Commerce Storefront  
**Built with:** React + Vite
