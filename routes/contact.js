module.exports = async function contacth(req, res) {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Contact - Laundry Services</title>
      <script src="https://cdn.tailwindcss.com"></script>
    </head>
    <body class="bg-gray-50 text-gray-800">
      <main class="container mx-auto px-6 py-12">
        <h2 class="text-3xl font-bold text-center mb-6">Contact Us</h2>
        <form class="bg-white shadow-lg p-6 rounded-2xl max-w-md mx-auto">
          <input class="w-full p-2 mb-4 border rounded" type="text" placeholder="Name" required>
          <input class="w-full p-2 mb-4 border rounded" type="email" placeholder="Email" required>
          <textarea class="w-full p-2 mb-4 border rounded" placeholder="Message" required></textarea>
          <button type="submit" class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">Send</button>
        </form>
      </main>
    </body>
    </html>
  `);
};
