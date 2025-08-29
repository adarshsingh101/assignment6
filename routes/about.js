module.exports = async function abouth(req, res) {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>About - Laundry Services</title>
      <script src="https://cdn.tailwindcss.com"></script>
    </head>
    <body class="bg-gray-50 text-gray-800">
      <main class="container mx-auto px-6 py-12">
        <div class="bg-white rounded-2xl shadow-lg p-8">
          <h1 class="text-4xl font-extrabold text-center text-gray-900 mb-6">
            About <span class="text-blue-600">LaundryPro</span>
          </h1>
          <p>We provide premium laundry services. Managed by Mr. Adarsh Singh.</p>
        </div>
      </main>
    </body>
    </html>
  `);
};
