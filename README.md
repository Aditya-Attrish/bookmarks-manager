# Bookmark Manager

Lightweight bookmark manager for personal use or small teams — add, edit, tag, search and bookmarks.

Badges: ![build](https://img.shields.io/badge/build-passing-brightgreen) ![license](https://img.shields.io/badge/license-MIT-blue)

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
```bash
cd C:/xampp/htdocs
git clone https://github.com/Aditya-Attrish/bookmark-manager.git
cd bookmark-manager
```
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

## License
MIT — see LICENSE file.

## Contact
Open an issue or PR on GitHub: https://github.com/Aditya-Attrish/bookmark-manager