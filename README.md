# Student Management System

A beginner-friendly web application for managing student records. It demonstrates HTML5, CSS3, JavaScript, PHP, MySQL, REST API methods, JSON, and Git/GitHub.

## Features

- Add a student
- View all students
- Update student details
- Delete a student
- Exchange data between JavaScript and PHP using JSON and the Fetch API

## Technologies

- HTML5 and CSS3
- JavaScript (Fetch API)
- PHP
- MySQL
- REST-style API using GET, POST, PUT, and DELETE
- Git and GitHub

## Project files

- `index.html` - page structure and form
- `style.css` - page styling
- `script.js` - frontend logic and API requests
- `db.php` - MySQL connection
- `api.php` - backend API
- `database.sql` - database and table setup

## Run locally with XAMPP

1. Install XAMPP with Apache, MySQL, PHP, and phpMyAdmin.
2. Copy this folder into `C:\xampp\htdocs\StudentManagement`.
3. Start Apache and MySQL from the XAMPP Control Panel.
4. Open `http://localhost/phpmyadmin`.
5. Import `database.sql` using the Import tab (or run its SQL in the SQL tab).
6. Open `http://localhost/StudentManagement/`.

The default `db.php` settings match a typical local XAMPP installation (`localhost`, user `root`, blank password). Change them if your local MySQL setup is different.

## GitHub

Create a GitHub repository, then run these commands in this folder:

```bash
git init
git add .
git commit -m "Initial Student Management System"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/Student-Management-System.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## Important

GitHub stores the source code; GitHub Pages does not execute PHP or provide MySQL. To make the complete application live, deploy it to a PHP/MySQL-compatible hosting provider and configure the database credentials securely. Do not commit real production passwords or private credentials to a public repository.
