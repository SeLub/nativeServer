const fs = require('fs');
const path = require('path');

// Read services data from JSON file
const servicesPath = path.join(__dirname, '../data/services.json');
const servicesData = JSON.parse(fs.readFileSync(servicesPath, 'utf8'));

const getServices = (req, res) => {
  const servicesDataStr = JSON.stringify(servicesData);
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(servicesDataStr);
};

const getServiceById = (req, res, id) => {
  const serviceId = parseInt(id, 10);
  const service = servicesData.find(s => s.id === serviceId);
  
  if (service) {
    const serviceData = JSON.stringify(service);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(serviceData);
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Service not found' }));
 }
};

const createService = (req, res) => {
  // Handle POST for service creation
  res.writeHead(201, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Service created' }));
};

const updateService = (req, res) => {
  // Handle PUT for service update
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Service updated' }));
};

const deleteService = (req, res) => {
  // Handle DELETE for service deletion
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Service deleted' }));
};

const getServicesHead = (req, res) => {
  // Handle HEAD for services
 res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end();
};

const getServicesOptions = (req, res) => {
  // Handle OPTIONS for services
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
  getServices, 
  getServiceById,
  createService, 
  updateService, 
  deleteService, 
 getServicesHead, 
  getServicesOptions 
};
