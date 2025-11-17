# Bookmark Manager

Lightweight bookmark manager for personal use or small teams — add, edit, tag, search and bookmarks.

## Features
- Add, edit and remove bookmarks
- Tags and simple filtering
- Full-text search
- Simple user authentication

## Tech stack
- PHP (7.4+)
- MySQL / MariaDB
- Optional: Composer, PHPUnit
- Runs in XAMPP / LAMP / WAMP

## Requirements
- PHP 7.4 or newer
- MySQL 5.7+ (or MariaDB)
- Webserver (Apache included in XAMPP)
- Composer (if project uses dependencies)
- Node js v22.20.0

## Quickstart (XAMPP)
1. Clone into your htdocs:
# Bookmark Manager

A modern, full-stack bookmark management application built with **Laravel 10** (backend) and **React** (frontend). Easily save, organize, tag, and search your favorite links.

[![Laravel 10](https://img.shields.io/badge/Laravel-10.x-orange)](https://laravel.com)
[![React 19](https://img.shields.io/badge/React-19.x-blue)](https://react.dev)
[![Node.js 18+](https://img.shields.io/badge/Node.js-18%2B-green)](https://nodejs.org)
[![PHP 8.1+](https://img.shields.io/badge/PHP-8.1%2B-purple)](https://www.php.net)

---

## 🎯 Features

- **📌 Bookmark Management**: Add, edit, delete, and view bookmarks with metadata (title, URL, description, favicon)
- **🏷️ Tagging System**: Organize bookmarks with custom tags and tag-based filtering
- **📂 Categories**: Group bookmarks into user-defined categories
- **⭐ Favorites**: Mark important bookmarks as favorites
- **🔍 Full-Text Search**: Search bookmarks by title, URL, description, or tags
- **👤 User Authentication**: Secure login and registration with Laravel Sanctum
- **📊 Dashboard**: View statistics (total bookmarks, favorites, categories, tags)
- **🎨 Modern UI**: Responsive Bootstrap 5 interface with React components
- **📱 Responsive Design**: Works seamlessly on desktop, tablet, and mobile

---

## 🛠 Tech Stack

### Backend
- **Laravel 10.x** — Web framework
- **PHP 8.1+** — Server-side language
- **MySQL/MariaDB** — Database
- **Laravel Sanctum** — API authentication

### Frontend
- **React 19.x** — UI library
- **Vite 5.x** — Build tool & dev server
- **Bootstrap 5.3** — UI framework
- **React Bootstrap** — Bootstrap components for React
- **React Bootstrap Icons** — Icon library
- **React Router DOM** — Client-side routing
- **Axios** — HTTP client

### Development & Testing
- **PHPUnit 10.x** — PHP testing framework
- **Faker** — Database seeding
- **Laravel Pint** — PHP code style fixer

---

## 📋 Requirements

- **PHP 8.1** or newer
- **MySQL 5.7+** or **MariaDB 10.x+**
- **Node.js 18+** and **npm 9+**
- **Composer** (PHP dependency manager)
- **Apache** (or other web server with mod_rewrite support)

---

## 🚀 Quick Start

### 1. Clone the Repository

```bash
cd C:\xampp\htdocs
git clone https://github.com/Aditya-Attrish/bookmark-manager.git
cd bookmark-manager
```

### 2. Install Backend Dependencies

```bash
composer install
```

### 3. Install Frontend Dependencies

```bash
npm install
```

### 4. Create Database

Using phpMyAdmin or MySQL CLI:

```sql
CREATE DATABASE bookmark_manager CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 5. Environment Configuration

Copy the example environment file and configure it:

```bash
copy .env.example .env
```

Edit `.env` with your database credentials:

```env
APP_NAME=BookmarkManager
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=bookmark_manager
DB_USERNAME=root
DB_PASSWORD=

MAIL_MAILER=log
```

### 6. Generate Application Key

```bash
php artisan key:generate
```

### 7. Run Database Migrations

```bash
php artisan migrate
```

### 8. Build Frontend Assets

```bash
npm run build
```

Or for development with hot reload:

```bash
npm run dev
```

### 9. Start the Development Server

```bash
php artisan serve
```

The application will be available at: **http://localhost:8000**

---

## 📁 Project Structure

```
bookmark-manager/
├── app/
│   ├── Http/
│   │   ├── Controllers/       # API controllers
│   │   ├── Kernel.php         # HTTP middleware
│   │   └── Requests/          # Form requests & validation
│   ├── Models/                # Eloquent models (Bookmark, Tag, Category, User)
│   └── Providers/             # Service providers
├── database/
│   ├── migrations/            # Database schema migrations
│   ├── seeders/               # Database seeders
│   └── factories/             # Model factories
├── resources/
│   ├── js/                    # React components and pages
│   │   ├── components/        # Reusable React components
│   │   ├── pages/             # Page-level components
│   │   ├── contexts/          # React Context API
│   │   ├── services/          # API service layer
│   │   └── app.jsx            # Root React component
│   ├── css/                   # Stylesheets
│   └── views/                 # Blade templates
├── routes/
│   ├── api.php                # API routes
│   ├── web.php                # Web routes
│   └── auth.php               # Authentication routes
├── vite.config.js             # Vite build configuration
├── package.json               # npm dependencies
├── composer.json              # PHP dependencies
└── README.md                  # This file
```

---

## 📚 API Endpoints

All API endpoints require authentication (Bearer token via Laravel Sanctum).

### Bookmarks
- `GET /api/bookmarks` — List all bookmarks (with pagination)
- `GET /api/bookmarks/{id}` — Get a single bookmark
- `POST /api/bookmarks` — Create a new bookmark
- `PUT /api/bookmarks/{id}` — Update a bookmark
- `DELETE /api/bookmarks/{id}` — Delete a bookmark
- `PATCH /api/bookmarks/{id}/toggle-favorite` — Toggle favorite status

### Tags
- `GET /api/tags` — List all tags
- `POST /api/tags` — Create a new tag
- `PUT /api/tags/{id}` — Update a tag
- `DELETE /api/tags/{id}` — Delete a tag

### Categories
- `GET /api/categories` — List all categories
- `POST /api/categories` — Create a new category
- `PUT /api/categories/{id}` — Update a category
- `DELETE /api/categories/{id}` — Delete a category

### Authentication
- `POST /api/register` — Register a new user
- `POST /api/login` — Login and get auth token
- `POST /api/logout` — Logout and revoke token

---

## 🔐 Authentication

The application uses **Laravel Sanctum** for API authentication. After login, users receive a bearer token that must be included in the `Authorization` header for all subsequent API requests:

```
Authorization: Bearer <your_token_here>
```

---

## 🧪 Testing

Run PHPUnit tests:

```bash
php artisan test
```

Run tests with coverage:

```bash
php artisan test --coverage
```

---

## 🎨 Frontend Development

### Hot Module Replacement (HMR)

During development, use Vite's dev server with HMR:

```bash
npm run dev
```

This watches your files and automatically reloads the browser on changes.

### Production Build

Build optimized assets for production:

```bash
npm run build
```

---

## 📝 Database Schema

### Bookmarks Table
- `id` — Primary key
- `user_id` — Foreign key to users table
- `category_id` — Foreign key to categories table
- `title` — Bookmark title
- `url` — Bookmark URL
- `description` — Bookmark description
- `favicon` — URL to favicon
- `is_favorite` — Boolean flag for favorites
- `created_at` — Creation timestamp
- `updated_at` — Update timestamp

### Tags Table
- `id` — Primary key
- `user_id` — Foreign key to users table
- `name` — Tag name
- `color` — Hex color code
- `created_at` — Creation timestamp
- `updated_at` — Update timestamp

### Bookmark-Tag Pivot Table
- `id` — Primary key
- `bookmark_id` — Foreign key to bookmarks table
- `tag_id` — Foreign key to tags table

### Categories Table
- `id` — Primary key
- `user_id` — Foreign key to users table
- `name` — Category name
- `created_at` — Creation timestamp
- `updated_at` — Update timestamp

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/your-feature`
3. **Commit** your changes: `git commit -m 'Add your feature'`
4. **Push** to the branch: `git push origin feature/your-feature`
5. **Open** a Pull Request

### Code Style
- PHP: Follow [PSR-12](https://www.php-fig.org/psr/psr-12/) (enforced by Laravel Pint)
- JavaScript: Follow [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript)
- Include tests for new features

---

## 🐛 Troubleshooting

### Database Connection Issues
- Verify MySQL/MariaDB is running
- Check `.env` file has correct DB credentials
- Ensure `bookmark_manager` database exists

### Frontend Not Loading
- Run `npm install` and `npm run build`
- Clear browser cache
- Check `vite.config.js` is correctly configured

### API 401 Unauthorized
- Ensure you're logged in first
- Verify the bearer token is included in the `Authorization` header
- Check token has not expired

### Permission Errors
- Ensure `storage/` and `bootstrap/cache/` directories are writable
- Run: `php artisan storage:link`

---

---

## 👤 Author

**Aditya Attrish**

- GitHub: [@Aditya-Attrish](https://github.com/Aditya-Attrish)
- Project: [bookmark-manager](https://github.com/Aditya-Attrish/bookmark-manager)

---

## 🔗 Resources

- [Laravel Documentation](https://laravel.com/docs)
- [React Documentation](https://react.dev)
- [Bootstrap Documentation](https://getbootstrap.com/docs)
- [Vite Documentation](https://vitejs.dev)
- [Laravel Sanctum Documentation](https://laravel.com/docs/sanctum)

---

**Happy bookmarking! 🚀**
2. Create database:
```sql
CREATE DATABASE bookmark_manager CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```
3. Copy env example and edit DB credentials:
```bash
cp .env.example .env
# open .env and set DB_HOST, DB_NAME, DB_USER, DB_PASS
```
4. Import schema (example):
```sql
-- example schema
CREATE TABLE bookmarks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    url TEXT NOT NULL,
    description TEXT,
    tags VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```
5. Start XAMPP (Apache + MySQL) and open:
http://localhost/bookmark-manager

## .env.example
```env
APP_ENV=local
APP_DEBUG=true

DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=bookmark_manager
DB_USER=root
DB_PASS=
```

## Usage
- Open UI in browser to add and organize bookmarks.
- Use import/export features to migrate or backup bookmarks.
- Search bar supports title, URL and tag matching.

## Development
- Install dependencies (if applicable):
```bash
composer install
```
- Run tests (if provided):
```bash
vendor/bin/phpunit
```

## Contributing
- Fork, create a feature branch, open a PR.
- Follow code style and include tests for new features.


## Contact
Open an issue or PR on GitHub: https://github.com/Aditya-Attrish/bookmark-manager