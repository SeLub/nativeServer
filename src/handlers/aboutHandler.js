const getAbout = (req, res) => {
  const aboutData = JSON.stringify({
    title: 'About Us',
    content: 'We are a company dedicated to providing excellent web services.',
    founded: 2025,
    team: ['John Doe', 'Jane Smith', 'Bob Johnson']
  });
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(aboutData);
};

const updateAbout = (req, res) => {
  // Handle PUT for about update
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'About page updated' }));
};

const getAboutHead = (req, res) => {
  // Handle HEAD for about
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end();
};

const getAboutOptions = (req, res) => {
  // Handle OPTIONS for about
  res.writeHead(200, { 
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, PUT, HEAD, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify({ 
    allowedMethods: ['GET', 'PUT', 'HEAD', 'OPTIONS'] 
 }));
};

module.exports = { 
  getAbout, 
  updateAbout,
  getAboutHead, 
  getAboutOptions 
};
