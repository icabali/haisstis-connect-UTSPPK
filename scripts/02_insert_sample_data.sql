-- Sample Data untuk Testing
USE haisstis_db;

-- Insert Admin User (password: admin123 - hashed dengan bcrypt)
INSERT INTO user (nama, email, password, role, tanggal_daftar) VALUES
('Admin HAISSTIS', 'admin@haisstis.ac.id', '$2a$10$slYQmyNdGzin7olVAklk2OPST9/PgBkqquzi.Ss8KKUgO2t0jKMm2', 'admin', '2025-01-01');

-- Insert Sample Mahasiswa (password: mahasiswa123)
INSERT INTO user (nama, email, password, role, tanggal_daftar) VALUES
('Budi Santoso', 'budi@student.stis.ac.id', '$2a$10$slYQmyNdGzin7olVAklk2OPST9/PgBkqquzi.Ss8KKUgO2t0jKMm2', 'mahasiswa', '2025-01-15'),
('Siti Nurhaliza', 'siti@student.stis.ac.id', '$2a$10$slYQmyNdGzin7olVAklk2OPST9/PgBkqquzi.Ss8KKUgO2t0jKMm2', 'mahasiswa', '2025-01-16'),
('Ahmad Wijaya', 'ahmad@student.stis.ac.id', '$2a$10$slYQmyNdGzin7olVAklk2OPST9/PgBkqquzi.Ss8KKUgO2t0jKMm2', 'mahasiswa', '2025-01-17');

-- Insert Sample Program Bantuan
INSERT INTO program_bantuan (nama_program, deskripsi, periode, tanggal_mulai, tanggal_selesai) VALUES
('Beasiswa Penuh Semester 1', 'Program beasiswa penuh untuk mahasiswa berprestasi', '2025-1', '2025-01-01', '2025-06-30'),
('Bantuan Biaya Hidup', 'Bantuan biaya hidup bulanan untuk mahasiswa kurang mampu', '2025-1', '2025-01-01', '2025-12-31'),
('Beasiswa Akademik', 'Beasiswa untuk mahasiswa dengan IPK di atas 3.5', '2025-1', '2025-01-01', '2025-06-30');

-- Insert Sample Pengajuan
INSERT INTO pengajuan (user_id, program_id, tanggal_pengajuan, status, keterangan) VALUES
(2, 1, '2025-01-20', 'pending', 'Pengajuan beasiswa penuh semester 1'),
(3, 2, '2025-01-21', 'diterima', 'Pengajuan bantuan biaya hidup'),
(4, 3, '2025-01-22', 'ditolak', 'IPK tidak memenuhi syarat minimum');

-- Insert Sample Laporan
INSERT INTO laporan (admin_id, periode, tanggal_dibuat, total_pengajuan, total_diterima, total_ditolak) VALUES
(1, '2025-01', '2025-01-31', 3, 1, 1);
