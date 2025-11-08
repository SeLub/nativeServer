const blogHandler = require('./handlers/blogHandler');
const servicesHandler = require('./handlers/servicesHandler');
const aboutHandler = require('./handlers/aboutHandler');

function handleRequest(req, res) {
  const url = req.url;
  const method = req.method;
  
  // Handle dynamic routes for blog posts by ID (e.g., /blog/1, /blog/2)
  if (url.startsWith('/blog/') && method === 'GET') {
    const id = url.split('/')[2]; // Extract ID from /blog/:id
    if (id && !isNaN(id)) {
      blogHandler.getBlogById(req, res, id);
      return;
    }
  }
  
 // Handle dynamic routes for services by ID (e.g., /services/1, /services/2)
  if (url.startsWith('/services/') && method === 'GET') {
    const id = url.split('/')[2]; // Extract ID from /services/:id
    if (id && !isNaN(id)) {
      servicesHandler.getServiceById(req, res, id);
      return;
    }
  }
  
  // Define route handlers for static routes
  const routes = {
    '/blog': {
      GET: blogHandler.getBlog,
      POST: blogHandler.createBlog,
      PUT: blogHandler.updateBlog,
      DELETE: blogHandler.deleteBlog,
      HEAD: blogHandler.getBlogHead,
      OPTIONS: blogHandler.getBlogOptions
    },
    '/services': {
      GET: servicesHandler.getServices,
      POST: servicesHandler.createService,
      PUT: servicesHandler.updateService,
      DELETE: servicesHandler.deleteService,
      HEAD: servicesHandler.getServicesHead,
      OPTIONS: servicesHandler.getServicesOptions
    },
    '/about': {
      GET: aboutHandler.getAbout,
      PUT: aboutHandler.updateAbout,
      HEAD: aboutHandler.getAboutHead,
      OPTIONS: aboutHandler.getAboutOptions
    }
  };

  const routeHandler = routes[url] && routes[url][method];
  
  if (routeHandler) {
    routeHandler(req, res);
  } else {
    // Default route for undefined paths
    if (url === '/') {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/plain');
      res.end('Hello World');
    } else {
      // 404 for undefined routes
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain');
      res.end('Not Found');
    }
 }
}

module.exports = { handleRequest };
