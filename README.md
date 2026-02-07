# Naksh Jewels E-Commerce Module

A mini e-commerce application built with React (Vite) and Node.js (Express), demonstrating clean code, component-based architecture, and Docker integration.

## Features

- **Frontend**:
  - React with Vite for fast development.
  - Context API for global state management (Cart).
  - Functional components with Hooks.
  - Custom CSS (no UI libraries).
  - Product Listing and Cart pages.
- **Backend**:
  - Node.js + Express.
  - In-memory data storage.
  - RESTful APIs for Products and Cart.
  - Validation and Error Handling middleware.
- **DevOps**:
  - Dockerized Frontend and Backend.
  - Docker Compose for orchestration.

## Tech Stack

- **Frontend**: React, Vite, plain CSS.
- **Backend**: Node.js, Express, CORS, Dotenv.
- **Containerization**: Docker, Docker Compose.

## Project Structure

```
naksh-jewels-ecommerce/
├── backend/                # Node.js API
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── data/           # In-memory data
│   │   ├── middleware/     # Validation & Error handling
│   │   ├── routes/         # API routes
│   │   └── app.js          # Entry point
│   └── Dockerfile
├── frontend/               # React App
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── context/        # State management
│   │   ├── pages/          # Application views
│   │   └── styles/         # Global styles
│   └── Dockerfile
└── docker-compose.yml      # Container orchestration
```

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- Docker & Docker Compose

### Environment Variables

- **Backend**: copy `backend/.env.example` → `backend/.env`
- **Frontend**: copy `frontend/.env.example` → `frontend/.env`

### Running with Docker (Recommended)

1. Open a terminal in the project root.
2. Run the following command:
   ```bash
   docker compose up --build
   ```
   (Note: If `docker compose` is not available, try `docker-compose` with a hyphen)
3. Access the application:
   - **Frontend**: [http://localhost:3000](http://localhost:3000)
   - **Backend API**: [http://localhost:5000](http://localhost:5000)

### Running Locally (Manual)

#### Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
   Server runs on `http://localhost:5000`.

#### Frontend
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
   App runs on `http://localhost:5173` (by default for Vite dev) or `http://localhost:3000` if configured.

## API Endpoints

### Products
- **GET /api/products**
  - Returns a list of all available products.

### Cart
- **GET /api/cart**
  - Returns current items in the cart.
- **POST /api/cart**
  - Body: `{ "id": 1, "quantity": 2 }`
  - Adds an item or updates quantity. If quantity <= 0, removes the item.
- **DELETE /api/cart/:id**
  - Removes a specific item from the cart.

## Implementation Details

- **State Management**: Uses `CartContext` to provide cart data and manipulation functions (`addToCart`, `removeFromCart`) to any component.
- **Data Persistence**: Data is stored in-memory in the Node.js process. Restarting the backend resets the data.
- **Styling**: Pure CSS is used to maintain a lightweight footprint and demonstrate core CSS skills.
