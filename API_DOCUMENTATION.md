# Dokumentasi API HAISSTIS Connect

## Informasi Umum

**Base URL:** `http://localhost:8080/api`  
**Version:** 1.0.0  
**Authentication:** JWT Token (Bearer)  
**Content-Type:** `application/json`

---

## Authentication

### Header Format
\`\`\`
Authorization: Bearer <JWT_TOKEN>
\`\`\`

### Token Expiration
- Token berlaku selama 24 jam (86400000 ms)
- Setelah expired, user harus login kembali

---

## API Endpoints

### 1. Authentication Endpoints

#### Register
- **Endpoint:** `POST /auth/register`
- **Authentication:** Tidak diperlukan
- **Description:** Mendaftarkan pengguna baru ke sistem
- **Request Body:**
  \`\`\`json
  {
    "nama": "string",
    "email": "string (unique)",
    "password": "string",
    "confirmPassword": "string"
  }
  \`\`\`
- **Response (201):**
  \`\`\`json
  {
    "token": null,
    "message": "Registrasi berhasil",
    "userId": "integer",
    "nama": "string",
    "email": "string",
    "role": "mahasiswa"
  }
  \`\`\`

#### Login
- **Endpoint:** `POST /auth/login`
- **Authentication:** Tidak diperlukan
- **Description:** Melakukan login dan mendapatkan JWT token
- **Request Body:**
  \`\`\`json
  {
    "email": "string",
    "password": "string"
  }
  \`\`\`
- **Response (200):**
  \`\`\`json
  {
    "token": "string (JWT)",
    "message": "Login berhasil",
    "userId": "integer",
    "nama": "string",
    "email": "string",
    "role": "mahasiswa|admin"
  }
  \`\`\`

---

### 2. User Management Endpoints

#### Get User Profile
- **Endpoint:** `GET /user/profile/{userId}`
- **Authentication:** Required (Bearer Token)
- **Description:** Mendapatkan informasi profil pengguna
- **Path Parameters:**
  - `userId` (integer): ID pengguna
- **Response (200):**
  \`\`\`json
  {
    "userId": "integer",
    "nama": "string",
    "email": "string",
    "role": "mahasiswa|admin",
    "tanggalDaftar": "date"
  }
  \`\`\`

#### Update User Profile
- **Endpoint:** `PUT /user/profile/{userId}`
- **Authentication:** Required (Bearer Token)
- **Description:** Mengubah informasi profil pengguna
- **Path Parameters:**
  - `userId` (integer): ID pengguna
- **Request Body:**
  \`\`\`json
  {
    "nama": "string"
  }
  \`\`\`
- **Response (200):**
  \`\`\`json
  {
    "userId": "integer",
    "nama": "string",
    "email": "string",
    "role": "mahasiswa|admin",
    "tanggalDaftar": "date"
  }
  \`\`\`

#### Change Password
- **Endpoint:** `POST /user/change-password/{userId}`
- **Authentication:** Required (Bearer Token)
- **Description:** Mengubah password pengguna
- **Path Parameters:**
  - `userId` (integer): ID pengguna
- **Request Body:**
  \`\`\`json
  {
    "oldPassword": "string",
    "newPassword": "string",
    "confirmPassword": "string"
  }
  \`\`\`
- **Response (200):**
  \`\`\`json
  {
    "message": "Password berhasil diubah"
  }
  \`\`\`

#### Delete Account
- **Endpoint:** `DELETE /user/delete-account/{userId}`
- **Authentication:** Required (Bearer Token)
- **Description:** Menghapus akun pengguna secara permanen
- **Path Parameters:**
  - `userId` (integer): ID pengguna
- **Response (200):**
  \`\`\`json
  {
    "message": "Akun berhasil dihapus"
  }
  \`\`\`

---

### 3. Program Bantuan Endpoints

#### Get All Programs
- **Endpoint:** `GET /program`
- **Authentication:** Tidak diperlukan
- **Description:** Mendapatkan daftar semua program bantuan
- **Query Parameters:** Tidak ada
- **Response (200):**
  \`\`\`json
  [
    {
      "programId": "integer",
      "namaProgram": "string",
      "deskripsi": "string",
      "periode": "string",
      "tanggalMulai": "date",
      "tanggalSelesai": "date",
      "createdAt": "datetime",
      "updatedAt": "datetime"
    }
  ]
  \`\`\`

#### Get Program by ID
- **Endpoint:** `GET /program/{id}`
- **Authentication:** Tidak diperlukan
- **Description:** Mendapatkan detail program bantuan berdasarkan ID
- **Path Parameters:**
  - `id` (integer): ID program
- **Response (200):**
  \`\`\`json
  {
    "programId": "integer",
    "namaProgram": "string",
    "deskripsi": "string",
    "periode": "string",
    "tanggalMulai": "date",
    "tanggalSelesai": "date",
    "createdAt": "datetime",
    "updatedAt": "datetime"
  }
  \`\`\`

#### Create Program
- **Endpoint:** `POST /program`
- **Authentication:** Required (Bearer Token) - Admin Only
- **Description:** Membuat program bantuan baru
- **Request Body:**
  \`\`\`json
  {
    "namaProgram": "string",
    "deskripsi": "string",
    "periode": "string",
    "tanggalMulai": "date",
    "tanggalSelesai": "date"
  }
  \`\`\`
- **Response (201):**
  \`\`\`json
  {
    "programId": "integer",
    "namaProgram": "string",
    "deskripsi": "string",
    "periode": "string",
    "tanggalMulai": "date",
    "tanggalSelesai": "date",
    "createdAt": "datetime",
    "updatedAt": "datetime"
  }
  \`\`\`

#### Update Program
- **Endpoint:** `PUT /program/{id}`
- **Authentication:** Required (Bearer Token) - Admin Only
- **Description:** Mengubah informasi program bantuan
- **Path Parameters:**
  - `id` (integer): ID program
- **Request Body:**
  \`\`\`json
  {
    "namaProgram": "string",
    "deskripsi": "string",
    "periode": "string",
    "tanggalMulai": "date",
    "tanggalSelesai": "date"
  }
  \`\`\`
- **Response (200):**
  \`\`\`json
  {
    "programId": "integer",
    "namaProgram": "string",
    "deskripsi": "string",
    "periode": "string",
    "tanggalMulai": "date",
    "tanggalSelesai": "date",
    "createdAt": "datetime",
    "updatedAt": "datetime"
  }
  \`\`\`

#### Delete Program
- **Endpoint:** `DELETE /program/{id}`
- **Authentication:** Required (Bearer Token) - Admin Only
- **Description:** Menghapus program bantuan
- **Path Parameters:**
  - `id` (integer): ID program
- **Response (200):**
  \`\`\`json
  {
    "message": "Program berhasil dihapus"
  }
  \`\`\`

---

### 4. Pengajuan Endpoints

#### Get All Pengajuan
- **Endpoint:** `GET /pengajuan`
- **Authentication:** Required (Bearer Token) - Admin Only
- **Description:** Mendapatkan daftar semua pengajuan
- **Response (200):**
  \`\`\`json
  [
    {
      "pengajuanId": "integer",
      "user": {
        "userId": "integer",
        "nama": "string",
        "email": "string"
      },
      "programBantuan": {
        "programId": "integer",
        "namaProgram": "string"
      },
      "tanggalPengajuan": "date",
      "status": "pending|diterima|ditolak",
      "keterangan": "string",
      "createdAt": "datetime",
      "updatedAt": "datetime"
    }
  ]
  \`\`\`

#### Get Pengajuan by User
- **Endpoint:** `GET /pengajuan/user/{userId}`
- **Authentication:** Required (Bearer Token)
- **Description:** Mendapatkan daftar pengajuan berdasarkan user ID
- **Path Parameters:**
  - `userId` (integer): ID pengguna
- **Response (200):**
  \`\`\`json
  [
    {
      "pengajuanId": "integer",
      "user": {
        "userId": "integer",
        "nama": "string",
        "email": "string"
      },
      "programBantuan": {
        "programId": "integer",
        "namaProgram": "string"
      },
      "tanggalPengajuan": "date",
      "status": "pending|diterima|ditolak",
      "keterangan": "string",
      "createdAt": "datetime",
      "updatedAt": "datetime"
    }
  ]
  \`\`\`

#### Get Pengajuan by ID
- **Endpoint:** `GET /pengajuan/{id}`
- **Authentication:** Required (Bearer Token)
- **Description:** Mendapatkan detail pengajuan berdasarkan ID
- **Path Parameters:**
  - `id` (integer): ID pengajuan
- **Response (200):**
  \`\`\`json
  {
    "pengajuanId": "integer",
    "user": {
      "userId": "integer",
      "nama": "string",
      "email": "string"
    },
    "programBantuan": {
      "programId": "integer",
      "namaProgram": "string"
    },
    "tanggalPengajuan": "date",
    "status": "pending|diterima|ditolak",
    "keterangan": "string",
    "createdAt": "datetime",
    "updatedAt": "datetime"
  }
  \`\`\`

#### Create Pengajuan
- **Endpoint:** `POST /pengajuan`
- **Authentication:** Required (Bearer Token)
- **Description:** Membuat pengajuan bantuan baru
- **Request Body:**
  \`\`\`json
  {
    "user": {
      "userId": "integer"
    },
    "programBantuan": {
      "programId": "integer"
    },
    "tanggalPengajuan": "date",
    "keterangan": "string",
    "status": "pending"
  }
  \`\`\`
- **Response (201):**
  \`\`\`json
  {
    "pengajuanId": "integer",
    "user": {
      "userId": "integer",
      "nama": "string",
      "email": "string"
    },
    "programBantuan": {
      "programId": "integer",
      "namaProgram": "string"
    },
    "tanggalPengajuan": "date",
    "status": "pending",
    "keterangan": "string",
    "createdAt": "datetime",
    "updatedAt": "datetime"
  }
  \`\`\`

#### Update Pengajuan Status
- **Endpoint:** `PUT /pengajuan/{id}/status`
- **Authentication:** Required (Bearer Token) - Admin Only
- **Description:** Mengubah status pengajuan
- **Path Parameters:**
  - `id` (integer): ID pengajuan
- **Request Body:**
  \`\`\`json
  {
    "status": "pending|diterima|ditolak"
  }
  \`\`\`
- **Response (200):**
  \`\`\`json
  {
    "pengajuanId": "integer",
    "user": {
      "userId": "integer",
      "nama": "string",
      "email": "string"
    },
    "programBantuan": {
      "programId": "integer",
      "namaProgram": "string"
    },
    "tanggalPengajuan": "date",
    "status": "pending|diterima|ditolak",
    "keterangan": "string",
    "createdAt": "datetime",
    "updatedAt": "datetime"
  }
  \`\`\`

#### Delete Pengajuan
- **Endpoint:** `DELETE /pengajuan/{id}`
- **Authentication:** Required (Bearer Token) - Admin Only
- **Description:** Menghapus pengajuan
- **Path Parameters:**
  - `id` (integer): ID pengajuan
- **Response (200):**
  \`\`\`json
  {
    "message": "Pengajuan berhasil dihapus"
  }
  \`\`\`

---

### 5. Laporan Endpoints

#### Get All Laporan
- **Endpoint:** `GET /laporan`
- **Authentication:** Required (Bearer Token) - Admin Only
- **Description:** Mendapatkan daftar semua laporan
- **Response (200):**
  \`\`\`json
  [
    {
      "laporanId": "integer",
      "admin": {
        "userId": "integer",
        "nama": "string",
        "email": "string"
      },
      "periode": "string",
      "tanggalDibuat": "date",
      "totalPengajuan": "integer",
      "totalDiterima": "integer",
      "totalDitolak": "integer",
      "createdAt": "datetime",
      "updatedAt": "datetime"
    }
  ]
  \`\`\`

#### Get Laporan by Periode
- **Endpoint:** `GET /laporan/periode/{periode}`
- **Authentication:** Required (Bearer Token) - Admin Only
- **Description:** Mendapatkan laporan berdasarkan periode
- **Path Parameters:**
  - `periode` (string): Periode laporan (format: YYYY-MM)
- **Response (200):**
  \`\`\`json
  [
    {
      "laporanId": "integer",
      "admin": {
        "userId": "integer",
        "nama": "string",
        "email": "string"
      },
      "periode": "string",
      "tanggalDibuat": "date",
      "totalPengajuan": "integer",
      "totalDiterima": "integer",
      "totalDitolak": "integer",
      "createdAt": "datetime",
      "updatedAt": "datetime"
    }
  ]
  \`\`\`

#### Get Laporan by ID
- **Endpoint:** `GET /laporan/{id}`
- **Authentication:** Required (Bearer Token) - Admin Only
- **Description:** Mendapatkan detail laporan berdasarkan ID
- **Path Parameters:**
  - `id` (integer): ID laporan
- **Response (200):**
  \`\`\`json
  {
    "laporanId": "integer",
    "admin": {
      "userId": "integer",
      "nama": "string",
      "email": "string"
    },
    "periode": "string",
    "tanggalDibuat": "date",
    "totalPengajuan": "integer",
    "totalDiterima": "integer",
    "totalDitolak": "integer",
    "createdAt": "datetime",
    "updatedAt": "datetime"
  }
  \`\`\`

#### Create Laporan
- **Endpoint:** `POST /laporan`
- **Authentication:** Required (Bearer Token) - Admin Only
- **Description:** Membuat laporan baru
- **Request Body:**
  \`\`\`json
  {
    "admin": {
      "userId": "integer"
    },
    "periode": "string",
    "tanggalDibuat": "date",
    "totalPengajuan": "integer",
    "totalDiterima": "integer",
    "totalDitolak": "integer"
  }
  \`\`\`
- **Response (201):**
  \`\`\`json
  {
    "laporanId": "integer",
    "admin": {
      "userId": "integer",
      "nama": "string",
      "email": "string"
    },
    "periode": "string",
    "tanggalDibuat": "date",
    "totalPengajuan": "integer",
    "totalDiterima": "integer",
    "totalDitolak": "integer",
    "createdAt": "datetime",
    "updatedAt": "datetime"
  }
  \`\`\`

#### Delete Laporan
- **Endpoint:** `DELETE /laporan/{id}`
- **Authentication:** Required (Bearer Token) - Admin Only
- **Description:** Menghapus laporan
- **Path Parameters:**
  - `id` (integer): ID laporan
- **Response (200):**
  \`\`\`json
  {
    "message": "Laporan berhasil dihapus"
  }
  \`\`\`

---

## Status Codes

| Code | Description |
|------|-------------|
| 200 | OK - Request berhasil |
| 201 | Created - Resource berhasil dibuat |
| 400 | Bad Request - Data tidak valid |
| 401 | Unauthorized - Token tidak valid atau tidak ada |
| 403 | Forbidden - User tidak memiliki akses |
| 404 | Not Found - Resource tidak ditemukan |
| 500 | Internal Server Error - Error di server |

---

## Swagger UI

Dokumentasi interaktif API dapat diakses di:
\`\`\`
http://localhost:8080/api/swagger-ui.html
\`\`\`

---

## Rate Limiting

Saat ini tidak ada rate limiting. Namun, untuk production, disarankan untuk menambahkan rate limiting untuk mencegah abuse.

---

## Versioning

API saat ini menggunakan versi 1.0.0. Perubahan breaking akan menggunakan versi baru.

---

## Support

Untuk pertanyaan atau masalah, silakan hubungi tim development HAISSTIS.
