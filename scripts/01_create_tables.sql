-- HAISSTIS Connect Database Schema
-- Created based on ERD: User, Program_Bantuan, Pengajuan, Laporan

CREATE DATABASE IF NOT EXISTS haisstis_db;
USE haisstis_db;

-- Table: User
CREATE TABLE user (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    nama VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('mahasiswa', 'admin') NOT NULL DEFAULT 'mahasiswa',
    tanggal_daftar DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table: Program_Bantuan
CREATE TABLE program_bantuan (
    program_id INT PRIMARY KEY AUTO_INCREMENT,
    nama_program VARCHAR(255) NOT NULL,
    deskripsi TEXT,
    periode VARCHAR(50),
    tanggal_mulai DATE NOT NULL,
    tanggal_selesai DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table: Pengajuan
CREATE TABLE pengajuan (
    pengajuan_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    program_id INT NOT NULL,
    tanggal_pengajuan DATE NOT NULL,
    status ENUM('pending', 'diterima', 'ditolak') DEFAULT 'pending',
    keterangan TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES user(user_id) ON DELETE CASCADE,
    FOREIGN KEY (program_id) REFERENCES program_bantuan(program_id) ON DELETE CASCADE
);

-- Table: Laporan
CREATE TABLE laporan (
    laporan_id INT PRIMARY KEY AUTO_INCREMENT,
    admin_id INT NOT NULL,
    periode VARCHAR(50),
    tanggal_dibuat DATE NOT NULL,
    total_pengajuan INT,
    total_diterima INT,
    total_ditolak INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (admin_id) REFERENCES user(user_id) ON DELETE CASCADE
);

-- Create indexes for better query performance
CREATE INDEX idx_user_email ON user(email);
CREATE INDEX idx_user_role ON user(role);
CREATE INDEX idx_pengajuan_user ON pengajuan(user_id);
CREATE INDEX idx_pengajuan_program ON pengajuan(program_id);
CREATE INDEX idx_pengajuan_status ON pengajuan(status);
CREATE INDEX idx_laporan_admin ON laporan(admin_id);
