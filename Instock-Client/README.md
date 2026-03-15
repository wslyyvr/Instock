InStock Client

Frontend client for the InStock warehouse and inventory management application.

Built with React + Vite.

🚀 How to Run the Project

Follow these steps to install and run the client locally.

1️⃣ Prerequisites

Make sure you have installed:

Node.js (Recommended: v18 or newer)
Download: https://nodejs.org

To verify installation:

node -v
npm -v
2️⃣ Install Dependencies

In the project root directory (where package.json is located), run:

npm install

This will automatically install all required packages listed in package.json, including:

React

React Router

Axios

Sass

Vite

ESLint

No additional manual setup is required.

3️⃣ Start the Development Server

Run:

npm run dev

Vite will start the development server.

You will see something like:

Local: http://localhost:5173/

Open that URL in your browser.

🏗 Available Scripts
Start Development Server
npm run dev
Build for Production
npm run build

This creates a dist folder with optimized production files.

Preview Production Build
npm run preview
Run Linter
npm run lint
📦 Project Stack

React 19

React Router 7

Axios

Sass (SCSS)

Vite

ESLint

🔧 Notes

If connecting to a backend server, ensure the API server is running.

If ports conflict, stop other local servers or modify the Vite config.

If dependencies fail to install, delete node_modules and package-lock.json, then run:

npm install
🛑 Troubleshooting

If the project does not start:

Ensure Node.js is installed.

Ensure you ran npm install.

Ensure no other app is using port 5173.

👨‍💻 Support

If you experience any issues running the project, please contact the developer.
