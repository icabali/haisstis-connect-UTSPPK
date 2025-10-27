# HAISSTIS Connect

**Platform Manajemen Program Bimbingan Asuh HAISSTIS**

Tagline: *Connect. Care. Contribute.*

## Deskripsi

HAISSTIS Connect adalah layanan web berbasis Java Spring Boot yang dirancang untuk mengelola program bimbingan asuh HAISSTIS secara digital. Platform ini menghubungkan mahasiswa dan alumni melalui sistem yang aman, terintegrasi, dan terdokumentasi dengan baik.

### Fitur Utama

- **Manajemen Pengguna**: Registrasi, login, profil, edit profil, ganti password, hapus akun
- **Manajemen Program Bantuan**: CRUD program bantuan dengan informasi lengkap
- **Pengajuan Bantuan**: Mahasiswa dapat mengajukan bantuan dengan tracking status real-time
- **Verifikasi & Approval**: Admin dapat memverifikasi dan menyetujui pengajuan
- **Laporan**: Laporan terstruktur tentang pengajuan dan bantuan yang diberikan
- **Token-Based Authentication**: Keamanan menggunakan JWT token
- **Dokumentasi API**: Swagger UI untuk dokumentasi interaktif

## Tech Stack

### Backend
- **Framework**: Java Spring Boot 3.1.5
- **Database**: MySQL 8.0
- **Authentication**: JWT (JSON Web Token)
- **API Documentation**: Swagger UI (OpenAPI 3.0)
- **Build Tool**: Apache Maven

### Frontend
- **HTML5**: Markup
- **CSS3**: Styling dengan Tailwind-like approach
- **JavaScript (Vanilla)**: Logic dan interaksi
- **Responsive Design**: Mobile-friendly

## Struktur Database

### Entitas Utama

1. **User**
   - user_id (PK)
   - nama
   - email (unique)
   - password (hashed)
   - role (mahasiswa/admin)
   - tanggal_daftar

2. **Program_Bantuan**
   - program_id (PK)
   - nama_program
   - deskripsi
   - periode
   - tanggal_mulai
   - tanggal_selesai

3. **Pengajuan**
   - pengajuan_id (PK)
   - user_id (FK)
   - program_id (FK)
   - tanggal_pengajuan
   - status (pending/diterima/ditolak)
   - keterangan

4. **Laporan**
   - laporan_id (PK)
   - admin_id (FK)
   - periode
   - tanggal_dibuat
   - total_pengajuan
   - total_diterima
   - total_ditolak

## Instalasi

### Prasyarat
- Java Development Kit (JDK) 17+
- Apache Maven 3.8+
- MySQL Server 8.0+
- Git

### Quick Start

1. **Clone Repository**
   \`\`\`bash
   git clone https://git.stis.ac.id/haisstis/haisstis-connect.git
   cd haisstis-connect
   \`\`\`

2. **Setup Database**
   \`\`\`bash
   mysql -u root -p < scripts/01_create_tables.sql
   mysql -u root -p < scripts/02_insert_sample_data.sql
   \`\`\`

3. **Update Configuration**
   - Edit `src/main/resources/application.properties`
   - Sesuaikan database credentials

4. **Build & Run Backend**
   \`\`\`bash
   mvn clean install
   mvn spring-boot:run
   \`\`\`

5. **Run Frontend**
   \`\`\`bash
   cd frontend
   # Gunakan Live Server atau HTTP Server
   \`\`\`

6. **Access Application**
   - Frontend: http://localhost:5500
   - Backend API: http://localhost:8080/api
   - Swagger UI: http://localhost:8080/api/swagger-ui.html

## API Endpoints

### Authentication
- `POST /auth/register` - Registrasi pengguna baru
- `POST /auth/login` - Login dan dapatkan JWT token

### User Management
- `GET /user/profile/{userId}` - Lihat profil
- `PUT /user/profile/{userId}` - Edit profil
- `POST /user/change-password/{userId}` - Ganti password
- `DELETE /user/delete-account/{userId}` - Hapus akun

### Program Bantuan
- `GET /program` - Lihat semua program
- `GET /program/{id}` - Lihat detail program
- `POST /program` - Buat program (Admin)
- `PUT /program/{id}` - Edit program (Admin)
- `DELETE /program/{id}` - Hapus program (Admin)

### Pengajuan
- `GET /pengajuan` - Lihat semua pengajuan (Admin)
- `GET /pengajuan/user/{userId}` - Lihat pengajuan user
- `POST /pengajuan` - Buat pengajuan
- `PUT /pengajuan/{id}/status` - Update status (Admin)
- `DELETE /pengajuan/{id}` - Hapus pengajuan (Admin)

### Laporan
- `GET /laporan` - Lihat semua laporan (Admin)
- `GET /laporan/periode/{periode}` - Lihat laporan by periode
- `POST /laporan` - Buat laporan (Admin)
- `DELETE /laporan/{id}` - Hapus laporan (Admin)

## Dokumentasi

- [Panduan Implementasi](IMPLEMENTATION_GUIDE.md)
- [Panduan Testing](TESTING_GUIDE.md)
- [Dokumentasi API](API_DOCUMENTATION.md)

## Testing

Gunakan Postman untuk testing API. Lihat [TESTING_GUIDE.md](TESTING_GUIDE.md) untuk detail lengkap.

## Deployment

Lihat [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md) bagian Deployment untuk panduan deployment ke production.

## Kontribusi

Untuk berkontribusi, silakan:
1. Fork repository
2. Buat branch feature (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## Lisensi

HAISSTIS Connect © 2025. All rights reserved.

## Kontak

- **Email**: support@haisstis.ac.id
- **Website**: https://haisstis.ac.id
- **GitHub**: https://git.stis.ac.id/haisstis

## Changelog

### Version 1.0.0 (2025-01-25)
- Initial release
- Implementasi semua fitur utama
- Dokumentasi lengkap
- Testing dengan Postman

---

**Dibuat dengan ❤️ oleh Tim Development HAISSTIS**
