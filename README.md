# Node.js HTTP Server with Modular Routing

This is a Node.js HTTP server built with native Node.js HTTP module (no Express.js) featuring a modular routing system with dedicated handler files and external data storage.

## Features

- Native Node.js HTTP server (no external dependencies)
- Modular routing system with separate handler files
- Dynamic route handling (e.g., `/blog/1`, `/services/2`)
- External JSON data storage for posts and services
- Full REST API support (GET, POST, PUT, DELETE, HEAD, OPTIONS)
- CORS headers for cross-origin requests
- Error handling for invalid routes and missing resources

## Project Structure

```
src/
├── server.js              # Main server file
├── router.js              # Routing logic
├── data/                  # External JSON data files
│   ├── posts.json         # Blog post data
│   └── services.json      # Services data
└── handlers/              # Request handler functions
    ├── blogHandler.js     # Blog-related handlers
    ├── servicesHandler.js # Services-related handlers
    └── aboutHandler.js    # About page handlers
```

## API Endpoints

### Blog Routes
- `GET /blog` - Get all blog posts
- `GET /blog/:id` - Get a specific blog post by ID
- `POST /blog` - Create a new blog post
- `PUT /blog` - Update a blog post
- `DELETE /blog` - Delete a blog post
- `HEAD /blog` - Get headers for blog endpoint
- `OPTIONS /blog` - Get allowed methods for blog endpoint

### Services Routes
- `GET /services` - Get all services
- `GET /services/:id` - Get a specific service by ID
- `POST /services` - Create a new service
- `PUT /services` - Update a service
- `DELETE /services` - Delete a service
- `HEAD /services` - Get headers for services endpoint
- `OPTIONS /services` - Get allowed methods for services endpoint

### Other Routes
- `GET /about` - Get about page information
- `PUT /about` - Update about page information
- `HEAD /about` - Get headers for about endpoint
- `OPTIONS /about` - Get allowed methods for about endpoint
- `GET /` - Root endpoint (returns "Hello World")

## Setup and Installation

1. Clone or download this repository
2. Make sure you have Node.js installed on your system
3. Navigate to the project directory

## Usage

To start the server, run:

```bash
npm start
```

The server will start on `http://127.0.0.1:3008` and will automatically restart on file changes.

## Example Requests

### Get all blog posts:
```bash
curl http://127.0.0.1:3008/blog
```

### Get a specific blog post:
```bash
curl http://127.0.0.1:3008/blog/1
```

### Get all services:
```bash
curl http://127.0.0.1:3008/services
```

### Get a specific service:
```bash
curl http://127.0.1:3008/services/2
```

### Get allowed methods for a resource:
```bash
curl -X OPTIONS http://127.0.1:3008/blog
```

## Data Management

The application uses external JSON files for data storage:
- `src/data/posts.json` - Contains blog post data with ID, title, content, author, date, and tags
- `src/data/services.json` - Contains service data with ID, name, description, price, duration, and features

To add new data, simply edit these JSON files following the existing structure.

## Extending the Application

To add new routes:
1. Create a new handler file in `src/handlers/` following the existing pattern
2. Add route definitions in `src/router.js`
3. Import the handler in `src/router.js` and add it to the routes mapping

## Error Handling

The application returns appropriate HTTP status codes:
- `200` - Success
- `201` - Resource created
- `404` - Resource not found
- `405` - Method not allowed

## Development

The application uses `node --watch` to automatically restart the server when files are changed, making development easier.

## Technologies Used

- Node.js (native HTTP module)
- JavaScript
- JSON for data storage
