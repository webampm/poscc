# Promotional Products POS Web App

A high-performance Point of Sale web application for promotional products with integrated Fabric.js product design capabilities. This app handles 2000+ products efficiently with instant loading and smooth interactions.

## Features

- **2000+ Products**: Efficiently handles large product catalogs with virtual scrolling
- **Product Customization**: Fabric.js-powered design interface for adding client logos
- **Logo Management**: Upload and manage client logos for product customization
- **Real-time Design**: Interactive canvas-based product designer
- **Shopping Cart**: Full cart functionality with custom design preservation
- **Category Filtering**: Quick product filtering by category
- **Search**: Real-time product search
- **Performance Optimized**:
  - Virtual scrolling for product lists
  - Lazy loading
  - Efficient state management with Zustand
  - Pagination support
  - SQLite with WAL mode for fast database operations

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for ultra-fast development
- **Tailwind CSS** for styling
- **Fabric.js** for canvas-based product design
- **Zustand** for lightweight state management
- **@tanstack/react-virtual** for virtual scrolling
- **Axios** for API calls
- **React Hot Toast** for notifications

### Backend
- **Express** with TypeScript
- **Better-SQLite3** for fast database operations
- **Multer** for file uploads
- **Compression** for response compression
- **Helmet** for security
- **CORS** enabled

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd poscc
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Create necessary directories**
   ```bash
   mkdir -p server/data
   mkdir -p server/uploads/logos
   ```

4. **Seed the database with sample products**
   ```bash
   npm run seed
   ```
   This will create 2000+ promotional products in various categories.

5. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Usage

### Managing Logos

1. Click "Manage Logos" in the header
2. Upload client logos using the file picker
3. Uploaded logos are immediately available for use in product designs

### Designing Products

1. Browse products using the sidebar categories or search
2. Click on any product to open the design interface
3. Add logos by clicking on them in the right panel
4. Add text using the "Add Text" button
5. Resize, rotate, and position elements on the canvas
6. Click "Add to Cart" to save the design and add to cart

### Shopping Cart

1. Click the cart icon in the bottom-right corner
2. View all items with custom designs
3. Adjust quantities
4. Proceed to checkout

## Performance Features

### Virtual Scrolling
- Only renders visible products in the viewport
- Handles 2000+ products smoothly
- Configurable overscan for smooth scrolling

### Database Optimization
- SQLite with WAL mode for concurrent reads
- Indexed columns for fast queries
- Efficient pagination support

### Frontend Optimization
- Code splitting for faster initial load
- Lazy loading of images
- Optimized re-renders with Zustand
- Compressed assets

## API Endpoints

### Products
- `GET /api/products` - Get products with pagination, search, and filtering
- `GET /api/products/:id` - Get single product
- `GET /api/products/meta/categories` - Get all categories

### Logos
- `GET /api/logos` - Get all logos
- `POST /api/logos/upload` - Upload new logo
- `DELETE /api/logos/:id` - Delete logo

### Cart
- `GET /api/cart/:sessionId` - Get cart items
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:id` - Update cart item
- `DELETE /api/cart/:id` - Remove cart item
- `DELETE /api/cart/session/:sessionId` - Clear cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get all orders
- `GET /api/orders/:orderNumber` - Get order by number

## Project Structure

```
poscc/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── store/         # Zustand state management
│   │   ├── api/           # API client
│   │   ├── App.tsx        # Main app component
│   │   └── main.tsx       # Entry point
│   └── package.json
├── server/                # Express backend
│   ├── src/
│   │   ├── db/            # Database schema
│   │   ├── routes/        # API routes
│   │   ├── scripts/       # Utility scripts
│   │   └── index.ts       # Server entry point
│   ├── data/              # SQLite database
│   └── uploads/           # Uploaded files
└── package.json           # Root package.json
```

## Development

### Running Individual Services

**Frontend only:**
```bash
cd client && npm run dev
```

**Backend only:**
```bash
cd server && npm run dev
```

### Building for Production

```bash
npm run build
```

This builds both frontend and backend for production deployment.

### Re-seeding Database

To regenerate products:
```bash
npm run seed
```

## Customization

### Adding More Products

Edit `server/src/scripts/seed.ts` to add more base products or modify existing ones.

### Modifying Design Templates

Each product category has a default Fabric.js template in the seed script. Customize these templates to change design areas.

### Styling

The app uses Tailwind CSS. Modify `client/tailwind.config.js` to customize colors, fonts, and other design tokens.

## Performance Tips

1. **Virtual Scrolling**: The product list uses virtual scrolling to handle thousands of products efficiently
2. **Pagination**: API supports pagination to reduce data transfer
3. **Caching**: Consider adding Redis for production caching
4. **Image Optimization**: Use a CDN and optimized images for production
5. **Database**: For production with heavy traffic, consider PostgreSQL instead of SQLite

## Future Enhancements

- [ ] User authentication and authorization
- [ ] Order management dashboard
- [ ] Product inventory tracking
- [ ] Email notifications for orders
- [ ] Payment gateway integration
- [ ] Product templates library
- [ ] Design history and saved designs
- [ ] Bulk upload of products
- [ ] Advanced filtering (price range, stock status)
- [ ] Product reviews and ratings
- [ ] Multi-language support
- [ ] Dark mode

## License

MIT

## Support

For issues and questions, please open an issue in the repository.
