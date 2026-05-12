const http = require('http');
const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(`
    <html>
    <body style="background:#0a1628;color:white;font-family:Georgia;margin:0;padding:0">
    <nav style="background:#00bcd4;padding:15px 30px;display:flex;justify-content:space-between">
      <span style="font-size:24px;font-weight:bold;color:#0a1628">Iqra Node App</span>
      <span style="color:#0a1628">Home | About | Skills</span>
    </nav>
    <div style="text-align:center;margin-top:60px">
      <h1 style="color:#00bcd4;font-size:50px">Iqra Node Server 🟢</h1>
      <p style="font-size:20px">Built with NodeJS | Running in Docker Container</p>
      <hr style="border:1px solid #00bcd4;width:50%">
    </div>
    <div style="display:flex;justify-content:center;gap:20px;margin-top:40px;flex-wrap:wrap">
      <div style="background:#0d2137;padding:25px;border-radius:10px;width:180px;border:1px solid #00bcd4;text-align:center">
        <h2 style="color:#00bcd4">🟢</h2>
        <h3 style="color:#00bcd4">NodeJS</h3><p>Runtime</p>
      </div>
      <div style="background:#0d2137;padding:25px;border-radius:10px;width:180px;border:1px solid #00bcd4;text-align:center">
        <h2 style="color:#00bcd4">🐳</h2>
        <h3 style="color:#00bcd4">Docker</h3><p>Containerized</p>
      </div>
    </div>
    <footer style="text-align:center;margin-top:60px;padding:20px;background:#00bcd4">
      <p style="color:#0a1628;margin:0">© 2024 Iqra Islam — All Rights Reserved</p>
    </footer>
    </body></html>`);
});
server.listen(3000);
console.log('Iqra Node Server running on port 3000');
