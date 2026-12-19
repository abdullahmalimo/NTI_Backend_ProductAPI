# Product and Category API (Express + Mongoose)

## Setup

1. Make sure MongoDB is running locally or prepare an Atlas URI.
2. Run `npm install` in this folder.
3. Copy `.env.example` to `.env`.
4. Set `MONGO_URI` in `.env`.
5. Run `npm run dev`.

## Project structure

```text
config/db.js
models/product.model.js
models/category.model.js
controllers/product.controller.js
controllers/category.controller.js
routes/product.routes.js
routes/category.routes.js
middlewares/validateId.js
server.js
```

## Endpoints

| Method | URL | Purpose |
|---|---|---|
| GET | `/api/categories` | Get all categories |
| POST | `/api/categories` | Create category |
| GET | `/api/products` | Get products; supports query strings |
| GET | `/api/products/:id` | Get one product |
| POST | `/api/products` | Create product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

### Create a category

POST `http://localhost:3000/api/categories`

```json
{
  "name": "Phones",
  "description": "Mobile phones and accessories"
}
```

Copy the returned category `_id`.

### Create a product

POST `http://localhost:3000/api/products`

```json
{
  "name": "Smartphone",
  "description": "128GB smartphone",
  "price": 12000,
  "stock": 10,
  "status": "available",
  "category": "PASTE_CATEGORY_ID_HERE"
}
```

Allowed statuses: `available`, `out-of-stock`, `discontinued`.

## Bonus: Filtering, sorting, and limiting

Base URL: `http://localhost:3000/api/products`

- Filter by status: `?status=available`
- Filter by price: `?price=12000`
- Filter by category ID: `?category=CATEGORY_ID_HERE`
- Sort ascending: `?sort=price`
- Sort descending: `?sort=-price`
- Limit results: `?limit=5`
- Combine: `?status=available&sort=price&limit=5`

If no query string is provided, all products are returned.

Allowed filter fields: `name`, `price`, `stock`, `status`, `category`.
Allowed sort fields: `name`, `price`, `stock`, `status`, `createdAt`.

## Suggested Postman test order

1. POST `/api/categories` to create a category.
2. GET `/api/categories`.
3. POST `/api/products` using the category `_id`.
4. GET `/api/products`.
5. GET `/api/products/:id`.
6. PUT `/api/products/:id`.
7. Test filtering, sorting, limiting, and combinations.
8. DELETE `/api/products/:id`.

## Error cases to test

- Malformed ID: 400
- Valid ID that does not exist: 404
- Missing required product fields: 400
- Invalid product status enum: 400
- Invalid limit or sort field: 400

## Assignment checklist

- [x] Express and Mongoose
- [x] Required folder structure
- [x] MongoDB connection before server startup
- [x] Product and Category models
- [x] Required fields, enum, timestamps
- [x] Full Product CRUD
- [x] validateId on every `:id` route
- [x] Status codes 200, 201, 400, 404
- [x] Async controllers and async/await
- [x] Postman instructions
- [x] Bonus query-string filtering, sorting, and limiting
