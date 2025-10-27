# API Integration Guide

This project uses **JSON Server** as a mock REST API for development. This provides a complete backend simulation with full CRUD operations.

## Quick Start

### 1. Start the JSON Server

In a separate terminal, run:

```bash
npm run server
```

This will start the API server at `http://localhost:3000`

### 2. Start the Development Server

In another terminal, run:

```bash
npm run dev
```

Now your app can communicate with the API!

## API Endpoints

### Products

- **GET** `/products` - Get all products
- **GET** `/products/:id` - Get product by ID
- **GET** `/products?category=Vegetarian` - Filter by category
- **GET** `/products?popular=true` - Get popular products
- **GET** `/products?q=burger` - Search products

### Cart

- **GET** `/cart` - Get all cart items
- **POST** `/cart` - Add item to cart
- **PATCH** `/cart/:id` - Update cart item
- **DELETE** `/cart/:id` - Remove from cart

### Wishlist

- **GET** `/wishlist` - Get all wishlist items
- **POST** `/wishlist` - Add to wishlist
- **DELETE** `/wishlist/:id` - Remove from wishlist

### Orders

- **GET** `/orders` - Get all orders
- **POST** `/orders` - Create new order
- **GET** `/orders/:id` - Get order by ID
- **PATCH** `/orders/:id` - Update order

### Categories

- **GET** `/categories` - Get all categories

## Usage Examples

### Import API Functions

```javascript
import { getAllProducts, getProductById } from '@/api/products';
import { addToCart, getCartItems } from '@/api/cart';
import { addToWishlist } from '@/api/wishlist';
```

### Fetch All Products

```javascript
import { useEffect, useState } from 'react';
import { getAllProducts } from '@/api/products';

function MyComponent() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch (error) {
        console.error('Error:', error);
      }
    };
    fetchProducts();
  }, []);

  return <div>{/* Render products */}</div>;
}
```

### Add to Cart

```javascript
import { addToCart } from '@/api/cart';

const handleAddToCart = async (product) => {
  try {
    await addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
    alert('Added to cart!');
  } catch (error) {
    console.error('Error:', error);
  }
};
```

### Search Products

```javascript
import { searchProducts } from '@/api/products';

const handleSearch = async (query) => {
  const results = await searchProducts(query);
  setProducts(results);
};
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3000
```

## Sample Data

The `db.json` file contains 16 sample products across 4 categories:
- Vegetarian (5 items)
- Meal (5 items)
- Chicken (2 items)
- Double (3 items)

Each product includes:
- Name, category, price, images
- Rating, description
- Spicy level, prep time
- Popular flag

## Customization

### Adding More Products

Edit `db.json` and add to the `products` array:

```json
{
  "id": 17,
  "name": "Your Product Name",
  "category": "Meal",
  "price": 150,
  "oldPrice": 180,
  "image": "your-image-url",
  "rating": 4.5,
  "description": "Product description",
  "spicyLevel": "Medium",
  "prepTime": "15 min",
  "pieces": "1 Piece",
  "popular": true
}
```

Then restart the server:

```bash
npm run server
```

### Changing Port

Edit `package.json`:

```json
"server": "json-server --watch db.json --port 4000"
```

## Production Setup

For production, replace json-server with a real API:

1. Update `src/axios/axiosConfig.js`:
```javascript
baseURL: process.env.VITE_API_URL || 'https://your-api.com'
```

2. Implement proper authentication
3. Add error handling
4. Set up CORS if needed

## Testing API

You can test API endpoints using:

- **Browser**: Visit `http://localhost:3000/products`
- **Postman**: Import the endpoints
- **curl**:
```bash
curl http://localhost:3000/products
```

## Notes

- JSON Server automatically creates IDs
- Data is stored in `db.json`
- All data is persisted between server restarts
- You can filter, sort, and paginate using query parameters

## Troubleshooting

**Port already in use:**
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or change port in package.json
```

**CORS Issues:**
- Already handled by axios configuration
- No additional setup needed

**Database reset:**
- Delete `db.json` and restart server to regenerate

