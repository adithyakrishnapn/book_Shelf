# 📚 MERN Book Shelf App

A simple, beginner-friendly **Book Shelf** application built using the
**MERN stack** (MongoDB, Express.js, React.js, Node.js).\
This project demonstrates how to implement **CRUD operations** ---
Create, Read, Update, Delete --- along with image upload support.

------------------------------------------------------------------------

## 🚀 Features

-   Add new books with:
    -   Title\
    -   Author\
    -   Publish Year\
    -   Cover Image (optional)
-   View all books in a clean list
-   Edit and update book details\
-   Delete a book\
-   Backend image upload using **Multer**
-   Fully responsive frontend

------------------------------------------------------------------------

## 🛠️ Tech Stack

### **Frontend**

-   React.js\
-   Axios\
-   TailwindCSS (optional)

### **Backend**

-   Node.js\
-   Express.js\
-   MongoDB + Mongoose\
-   Multer (for file uploads)

------------------------------------------------------------------------

## 📁 Project Structure

    backend/
    │── routes/
    │── models/
    │── uploads/
    │── App.js
    │
    frontend/
    │── src/
    │   ├── components/
    │   ├── pages/
    │   └── App.jsx
    │── public/

------------------------------------------------------------------------

## ▶️ Running the Project

### **1. Clone the repository**

``` bash
git clone https://github.com/adithyakrishnapn/book_Shelf.git>
cd bookshelf
```

------------------------------------------------------------------------

## ⚙️ Backend Setup (Node + Express)

### Install dependencies

``` bash
cd backend
npm install
```

### Environment variables (.env)

    MONGO_URI=your_mongodb_url
    PORT=5000

### Start backend

``` bash
npm run dev
```

------------------------------------------------------------------------

## 💻 Frontend Setup (React)

### Install packages

``` bash
cd frontend
npm install
```

### Start frontend

``` bash
npm run dev
```

### Frontend default URL:

http://localhost:5173

------------------------------------------------------------------------

## 📡 API Endpoints

-   **POST /books** --- Create a book\
-   **GET /books** --- Get paginated list of books\
-   **GET /books/:id** --- Get a single book\
-   **PUT /books/:id** --- Update a book\
-   **DELETE /books/:id** --- Remove a book

------------------------------------------------------------------------

## 📦 Image Upload

Multer stores uploaded images in:

    /uploads

Saved filenames are automatically renamed using timestamps.

------------------------------------------------------------------------

## 🔮 Future Improvements

-   Search and filtering\
-   User authentication\
-   Better UI for book cards\
-   Cloud storage for images (S3)

------------------------------------------------------------------------

## 📝 License

This project is free to use and modify.
