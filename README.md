☕ Breath Coffee Shop

A responsive full-stack coffee shop website built with React.js, Node.js, Express, and TiDB Cloud. The project provides an interactive experience for browsing products, customizing selected items, and submitting reservations and contact messages.

🌐 Live Demo

* Live Website: https://breath-coffee-final.netlify.app/
* Backend API: https://breath-coffee-final-1.onrender.com
* GitHub Repository: https://github.com/dana-ib/breath-coffee-final

📌 Project Description

Breath Coffee Shop is a full-stack web application designed to provide customers with a smooth and enjoyable online café experience.

Users can explore menu categories, view product details and prices, customize selected products, manage their orders, and submit reservation and contact forms.

The application uses a Node.js and Express backend connected to a TiDB Cloud database to retrieve product information and store reservation and contact form submissions.

✨ Main Features

* Browse different menu categories.
* View products, descriptions, and prices.
* Filter menu items.
* Select different product flavors.
* Customize flower bouquets.
* Add products to the order.
* Increase or decrease product quantities.
* Calculate the total order price.
* Submit reservation requests.
* Send contact messages.
* Store reservation and contact information in TiDB Cloud.
* Load product information dynamically from the database.
* Responsive design for desktop and mobile devices.

📄 Website Pages

* Home: Introduces the coffee shop.
* Menu: Displays available products and categories.
* Order: Allows customers to manage their selected items.
* Reservations: Provides a reservation submission form.
* About: Introduces the coffee shop.
* Contact: Allows customers to send messages.

🛠️ Technologies Used

Frontend

* React.js
* JavaScript
* HTML5
* CSS3
* Vite

Backend

* Node.js
* Express.js
* REST API
* CORS
* dotenv

Database

* TiDB Cloud (MySQL-compatible database)

Tools & Deployment

* Git and GitHub
* Netlify (Frontend Hosting)
* Render (Backend Hosting)

🗄️ Database

The application uses TiDB Cloud to store and manage its data.

Main database tables include:

* products
* categories
* reservations
* contact_messages
* bouquet_sizes
* flower_colors
* flower_types
* product_flavors

Product information is retrieved dynamically through backend API endpoints.

Reservation requests and contact messages are submitted through the backend and stored in the database.

⚙️ Installation and Setup

1. Clone the Repository

git clone https://github.com/dana-ib/breath-coffee-final.git
cd breath-coffee-final

2. Frontend Setup

Install the dependencies:

npm install

Create a .env file in the project root and configure:

VITE_API_URL=http://localhost:5000

Start the frontend development server:

npm run dev

3. Backend Setup

Open another terminal:

cd backend

Install backend dependencies:

npm install

Create a .env file inside the backend folder with the required database configuration:

DB_HOST=your_database_host
DB_PORT=4000
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=breath_coffee

Configure the required SSL certificate settings for your database connection.

Start the backend server:

node server.js

Important: Replace the example database values with your own credentials. Never upload .env files or database passwords to GitHub.

🚀 Deployment

The project is deployed using two hosting platforms:

* Netlify: Hosts the React frontend.
* Render: Hosts the Node.js and Express backend.

The frontend communicates with the deployed backend using the VITE_API_URL environment variable.

🔮 Future Improvements

* Implement a complete online ordering and checkout system.
* Add payment gateway integration.
* Add customer accounts and authentication.
* Improve order management and tracking.
* Add an administrative dashboard.
* Complete the contact information and customer support section.

👩‍💻 Developer

Dana Ibrahim

Computer Science Student

GitHub: https://github.com/dana-ib

⸻

Breath Coffee Shop – A full-stack web development project.