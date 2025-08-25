# URL Shortener API

A simple and efficient **URL shortener** built with **NestJS**, **MongoDB**, and **Swagger**. This project allows users to create short URLs and automatically redirect to the original long URLs.

## Technologies

- **NestJS** – Backend framework for scalable applications
- **MongoDB** – Database for storing URLs
- **Mongoose** – ODM for MongoDB
- **Swagger** – API documentation
- **TypeScript** – Strongly-typed code

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/RamiAtallah1/url-shortener.git
cd url-shortener
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup environment variables

Create a `.env` file based on `.env.example`:

```env
PORT=3000
BASE_URL=http://localhost:3000
MONGO_URI=mongodb://localhost:27017/url-shortener
```

### 4. Run the application

```bash
npm run start:dev
```

The server will run on `http://localhost:3000`.

## API Documentation

Swagger UI is available at:

```
http://localhost:3000/
```

### Endpoints

#### Shorten URL

- **POST** `/api/url/shorten`
- **Body:**

```json
{
  "longUrl": "https://example.com/some/long/url"
}
```

- **Response:**

```json
{
  "_id": "64eb12a...",
  "longUrl": "https://example.com/some/long/url",
  "shortCode": "abc123",
  "shortUrl": "http://localhost:3000/abc123",
  "createdAt": "2025-08-25T12:34:56.789Z"
}
```

#### Redirect to long URL

- **GET** `/:code`
- Performs a **302 redirect** to the original URL.

## Project Structure

```
src/
├── database/              # DatabaseModule for Mongoose setup
│   └── database.module.ts
├── url/                   # Feature module
│   ├── dto/
│   │   └── create-url.dto.ts
│   ├── url.controller.ts
│   ├── url.module.ts
│   ├── url.service.ts
│   └── url.schema.ts
├── app.module.ts          # Root module
├── main.ts                # Entry point with Swagger setup
```

## License

This project is **MIT Licensed** – feel free to use it for learning purposes.
