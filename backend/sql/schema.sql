CREATE DATABASE IF NOT EXISTS krl_db;
USE krl_db;


-- users: role = 'admin' atau 'user'
CREATE TABLE IF NOT EXISTS users (
id INT AUTO_INCREMENT PRIMARY KEY,
username VARCHAR(100) UNIQUE NOT NULL,
password VARCHAR(255) NOT NULL,
role ENUM('admin','user') DEFAULT 'user'
);


-- krl: master data KRL
CREATE TABLE IF NOT EXISTS krl (
id INT AUTO_INCREMENT PRIMARY KEY,
sf ENUM('SF8','SF10','SF12') NOT NULL,
kode VARCHAR(50) NOT NULL,
nama VARCHAR(255),
info TEXT,
last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);


-- reports: laporan perubahan oleh user
CREATE TABLE IF NOT EXISTS reports (
id INT AUTO_INCREMENT PRIMARY KEY,
user_id INT NOT NULL,
krl_id INT NOT NULL,
field_name VARCHAR(100) NOT NULL,
old_value TEXT,
new_value TEXT,
status ENUM('pending','approved','rejected') DEFAULT 'pending',
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
reviewed_by INT NULL,
reviewed_at TIMESTAMP NULL,
comments TEXT NULL,
FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
FOREIGN KEY (krl_id) REFERENCES krl(id) ON DELETE CASCADE
);


-- contoh seed: buat admin (ganti hash password dengan hasil bcrypt)
-- INSERT INTO users (username, password, role) VALUES ('admin','$2b$10$REPLACE_WITH_HASH','admin');