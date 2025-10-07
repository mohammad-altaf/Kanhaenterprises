const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the current directory
app.use(express.static(__dirname));

// Route for home page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'home.html'));
});

// Route for other pages
app.get('/:page', (req, res) => {
    const page = req.params.page;
    const validPages = ['aboutUs', 'serviceo', 'product', 'projects', 'contact', 'client'];
    
    if (validPages.some(p => page.includes(p))) {
        res.sendFile(path.join(__dirname, `${page}.html`));
    } else {
        res.status(404).send('Page not found');
    }
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Access on mobile by connecting to the same network and visiting:`);
    console.log(`http://${getLocalIpAddress()}:${PORT}`);
});

// Function to get local IP address
function getLocalIpAddress() {
    const interfaces = require('os').networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            const { address, family, internal } = iface;
            if (family === 'IPv4' && !internal) {
                return address;
            }
        }
    }
    return 'localhost';
}