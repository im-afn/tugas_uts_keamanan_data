RBAC PRODUCT MANAGEMENT SYSTEM
================================

Aplikasi manajemen produk dengan Role-Based Access Control (RBAC)
Menggunakan Laravel 12 (Backend) dan Framework7 (Frontend)

--------------------------------------------------

FITUR UTAMA
-----------
- Sistem login (authentication)
- Role-based access: Admin, Staff, User
- Manajemen produk (CRUD)
- Pembatasan akses berdasarkan role
- UI modern (Framework7)

--------------------------------------------------

TECH STACK
----------
Backend   : Laravel 12
Frontend  : Framework7
Database  : MySQL
Server    : Laragon / Localhost

--------------------------------------------------

CARA MENJALANKAN
----------------

1. JALANKAN LARAGON
-------------------
Buka Laragon → klik "Start All Services"

Pastikan:
- Apache berjalan
- MySQL berjalan

--------------------------------------------------

2. SETUP DATABASE
-----------------
Buka phpMyAdmin:
http://localhost/phpmyadmin

Buat database baru, misalnya:
db_keamanan

--------------------------------------------------

3. SETUP BACKEND (LARAVEL)
--------------------------
Masuk ke folder backend:

cd backend

Jalankan server:
php artisan serve --port=8000

Backend:
http://localhost:8000

--------------------------------------------------

4. SETUP FRONTEND
-----------------
Masuk ke folder frontend:

cd frontend

Jalankan:
npm start

Frontend:
http://localhost:5173

--------------------------------------------------

5. AKSES APLIKASI
-----------------
Buka browser:
http://localhost:5173

Akun demo:

Admin
Email    : admin@example.com
Password : password123

Staff
Email    : staff@example.com
Password : password123

User
Email    : user@example.com
Password : password123

--------------------------------------------------

ROLE & PERMISSION
-----------------
Admin : View, Create, Edit, Delete
Staff : View, Create
User  : View

--------------------------------------------------

SIMULASI TAMPILAN MOBILE
------------------------
Untuk melihat tampilan seperti di mobile:

1. Buka aplikasi di browser (Chrome disarankan)
2. Tekan klik kanan → Inspect
3. Klik icon "Toggle Device Toolbar" (atau tekan Ctrl + Shift + M)
4. Pilih device (iPhone / Android)

Alternatif:
- Gunakan Chrome DevTools Device Mode
- Gunakan emulator Android (Android Studio)
- Gunakan browser mobile langsung di HP

Tips:
- Gunakan ukuran iPhone 12 / Pixel untuk hasil optimal
- Pastikan responsive berjalan dengan baik
