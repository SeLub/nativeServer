const fs = require('fs');
const path = require('path');

// Read posts data from JSON file
const postsPath = path.join(__dirname, '../data/posts.json');
const postsData = JSON.parse(fs.readFileSync(postsPath, 'utf8'));

const getBlog = (req, res) => {
  const postData = JSON.stringify(postsData);
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(postData);
};

const getBlogById = (req, res, id) => {
  const postId = parseInt(id, 10);
  const post = postsData.find(p => p.id === postId);
  
  if (post) {
    const postData = JSON.stringify(post);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(postData);
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Post not found' }));
  }
};

const createBlog = (req, res) => {
  // Handle POST for blog creation
  res.writeHead(201, { 'Content-Type': 'application/json' });
 res.end(JSON.stringify({ message: 'Blog created' }));
};

const updateBlog = (req, res) => {
  // Handle PUT for blog update
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Blog updated' }));
};

const deleteBlog = (req, res) => {
  // Handle DELETE for blog deletion
  res.writeHead(200, { 'Content-Type': 'application/json' });
 res.end(JSON.stringify({ message: 'Blog deleted' }));
};

const getBlogHead = (req, res) => {
  // Handle HEAD for blog
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end();
};

const getBlogOptions = (req, res) => {
  // Handle OPTIONS for blog
 res.writeHead(200, { 
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, HEAD, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify({ 
    allowedMethods: ['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'OPTIONS'] 
  }));
};

module.exports = { 
  getBlog, 
  getBlogById,
  createBlog, 
  updateBlog, 
  deleteBlog, 
  getBlogHead, 
  getBlogOptions 
};
