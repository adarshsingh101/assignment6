module.exports = async function notfoundh(req, res) {
  res.writeHead(404, { "Content-Type": "text/html" });
  res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>404 - Not Found</title>
      <script src="https://cdn.tailwindcss.com"></script>
    </head>
    <body class="bg-gray-100 flex items-center justify-center min-h-screen">
      <div class="text-center">
        <h1 class="text-6xl font-bold text-blue-600">404</h1>
        <p class="text-xl text-gray-700 mt-4">Oops! Page not found.</p>
        <a href="/home" class="mt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700">
          Go Home
        </a>
      </div>
    </body>
    </html>
  `);
};
