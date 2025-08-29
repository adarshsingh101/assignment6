module.exports = async function homeh(req, res) {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Laundry Services</title>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.0/css/all.min.css"/>
      <script src="https://cdn.tailwindcss.com"></script>
    </head>
    <body class="bg-gray-50 text-gray-800">
      <header class="bg-blue-600 text-white shadow-md">
        <nav class="container mx-auto flex items-center justify-between p-4">
          <div class="flex items-center space-x-2">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWF3Xw5ChwBbA1aNbu8vNatOwd9ghGiuhIvg&s"
              alt="My Logo" class="w-10 h-10 rounded-full">
            <span class="font-bold text-xl">LaundryPro</span>
          </div>
          <ul class="flex space-x-6">
            <li><a href="/home" class="hover:text-yellow-300">Home</a></li>
            <li><a href="/about" class="hover:text-yellow-300">About Us</a></li>
            <li><a href="/contact" class="hover:text-yellow-300">Contact Us</a></li>
          </ul>
          <div><h2 class="font-semibold">Adarsh</h2></div>
        </nav>
      </header>
      <main class="container mx-auto px-6 py-12 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 class="text-4xl md:text-5xl font-extrabold leading-tight text-gray-900">
            Revitalize Your <span class="text-blue-600">Laundry!</span>
          </h1>
          <p class="mt-6 text-lg text-gray-600">
            From premium dry cleaning to wash & fold — we deliver freshness.
          </p>
          <button class="mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition">
            Book a Pickup
          </button>
        </div>
        <div class="flex justify-center">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmwudeYxQVwkyHbjAvhOqMhsmrzWcnA0-kYw&s"
            alt="washing machine" class="rounded-2xl shadow-lg">
        </div>
      </main>
    </body>
    </html>
  `);
};
