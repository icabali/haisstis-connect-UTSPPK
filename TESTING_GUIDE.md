# Panduan Testing HAISSTIS Connect dengan Postman

## 1. Setup Postman

### Langkah 1: Download dan Install Postman
- Download dari: https://www.postman.com/downloads/
- Install sesuai sistem operasi Anda

### Langkah 2: Buat Collection Baru
1. Buka Postman
2. Klik "Create" → "Collection"
3. Beri nama: "HAISSTIS Connect API"
4. Klik "Create"

### Langkah 3: Setup Environment Variables
1. Klik "Environments" di sidebar
2. Klik "Create New"
3. Beri nama: "HAISSTIS Local"
4. Tambahkan variables:
   - `base_url`: `http://localhost:8080/api`
   - `token`: (akan diisi setelah login)
   - `user_id`: (akan diisi setelah login)

## 2. Testing Endpoints

### A. AUTHENTICATION ENDPOINTS

#### 1. Register User
**Method:** POST  
**URL:** `{{base_url}}/auth/register`  
**Headers:**
\`\`\`
Content-Type: application/json
\`\`\`
**Body (JSON):**
\`\`\`json
{
  "nama": "Budi Santoso",
  "email": "budi@student.stis.ac.id",
  "password": "password123",
  "confirmPassword": "password123"
}
\`\`\`
**Expected Response (201):**
\`\`\`json
{
  "token": null,
  "message": "Registrasi berhasil",
  "userId": 2,
  "nama": "Budi Santoso",
  "email": "budi@student.stis.ac.id",
  "role": "mahasiswa"
}
\`\`\`

#### 2. Login User
**Method:** POST  
**URL:** `{{base_url}}/auth/login`  
**Headers:**
\`\`\`
Content-Type: application/json
\`\`\`
**Body (JSON):**
\`\`\`json
{
  "email": "budi@student.stis.ac.id",
  "password": "password123"
}
\`\`\`
**Expected Response (200):**
\`\`\`json
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "message": "Login berhasil",
  "userId": 2,
  "nama": "Budi Santoso",
  "email": "budi@student.stis.ac.id",
  "role": "mahasiswa"
}
\`\`\`
**Catatan:** Simpan token ke environment variable `token` untuk request berikutnya

---

### B. USER MANAGEMENT ENDPOINTS

#### 1. Get User Profile
**Method:** GET  
**URL:** `{{base_url}}/user/profile/{{user_id}}`  
**Headers:**
\`\`\`
Authorization: Bearer {{token}}
Content-Type: application/json
\`\`\`
**Expected Response (200):**
\`\`\`json
{
  "userId": 2,
  "nama": "Budi Santoso",
  "email": "budi@student.stis.ac.id",
  "role": "mahasiswa",
  "tanggalDaftar": "2025-01-15"
}
\`\`\`

#### 2. Update User Profile
**Method:** PUT  
**URL:** `{{base_url}}/user/profile/{{user_id}}`  
**Headers:**
\`\`\`
Authorization: Bearer {{token}}
Content-Type: application/json
\`\`\`
**Body (JSON):**
\`\`\`json
{
  "nama": "Budi Santoso Updated"
}
\`\`\`
**Expected Response (200):**
\`\`\`json
{
  "userId": 2,
  "nama": "Budi Santoso Updated",
  "email": "budi@student.stis.ac.id",
  "role": "mahasiswa",
  "tanggalDaftar": "2025-01-15"
}
\`\`\`

#### 3. Change Password
**Method:** POST  
**URL:** `{{base_url}}/user/change-password/{{user_id}}`  
**Headers:**
\`\`\`
Authorization: Bearer {{token}}
Content-Type: application/json
\`\`\`
**Body (JSON):**
\`\`\`json
{
  "oldPassword": "password123",
  "newPassword": "newpassword123",
  "confirmPassword": "newpassword123"
}
\`\`\`
**Expected Response (200):**
\`\`\`json
{
  "message": "Password berhasil diubah"
}
\`\`\`

#### 4. Delete Account
**Method:** DELETE  
**URL:** `{{base_url}}/user/delete-account/{{user_id}}`  
**Headers:**
\`\`\`
Authorization: Bearer {{token}}
Content-Type: application/json
\`\`\`
**Expected Response (200):**
\`\`\`json
{
  "message": "Akun berhasil dihapus"
}
\`\`\`

---

### C. PROGRAM BANTUAN ENDPOINTS

#### 1. Get All Programs
**Method:** GET  
**URL:** `{{base_url}}/program`  
**Headers:**
\`\`\`
Content-Type: application/json
\`\`\`
**Expected Response (200):**
\`\`\`json
[
  {
    "programId": 1,
    "namaProgram": "Beasiswa Penuh Semester 1",
    "deskripsi": "Program beasiswa penuh untuk mahasiswa berprestasi",
    "periode": "2025-1",
    "tanggalMulai": "2025-01-01",
    "tanggalSelesai": "2025-06-30",
    "createdAt": "2025-01-01T00:00:00",
    "updatedAt": "2025-01-01T00:00:00"
  }
]
\`\`\`

#### 2. Get Program by ID
**Method:** GET  
**URL:** `{{base_url}}/program/1`  
**Headers:**
\`\`\`
Content-Type: application/json
\`\`\`
**Expected Response (200):**
\`\`\`json
{
  "programId": 1,
  "namaProgram": "Beasiswa Penuh Semester 1",
  "deskripsi": "Program beasiswa penuh untuk mahasiswa berprestasi",
  "periode": "2025-1",
  "tanggalMulai": "2025-01-01",
  "tanggalSelesai": "2025-06-30",
  "createdAt": "2025-01-01T00:00:00",
  "updatedAt": "2025-01-01T00:00:00"
}
\`\`\`

#### 3. Create Program (Admin Only)
**Method:** POST  
**URL:** `{{base_url}}/program`  
**Headers:**
\`\`\`
Authorization: Bearer {{token}}
Content-Type: application/json
\`\`\`
**Body (JSON):**
\`\`\`json
{
  "namaProgram": "Program Beasiswa Baru",
  "deskripsi": "Deskripsi program beasiswa baru",
  "periode": "2025-2",
  "tanggalMulai": "2025-07-01",
  "tanggalSelesai": "2025-12-31"
}
\`\`\`
**Expected Response (201):**
\`\`\`json
{
  "programId": 4,
  "namaProgram": "Program Beasiswa Baru",
  "deskripsi": "Deskripsi program beasiswa baru",
  "periode": "2025-2",
  "tanggalMulai": "2025-07-01",
  "tanggalSelesai": "2025-12-31",
  "createdAt": "2025-01-25T10:30:00",
  "updatedAt": "2025-01-25T10:30:00"
}
\`\`\`

#### 4. Update Program (Admin Only)
**Method:** PUT  
**URL:** `{{base_url}}/program/1`  
**Headers:**
\`\`\`
Authorization: Bearer {{token}}
Content-Type: application/json
\`\`\`
**Body (JSON):**
\`\`\`json
{
  "namaProgram": "Beasiswa Penuh Semester 1 Updated",
  "deskripsi": "Program beasiswa penuh untuk mahasiswa berprestasi - Updated",
  "periode": "2025-1",
  "tanggalMulai": "2025-01-01",
  "tanggalSelesai": "2025-06-30"
}
\`\`\`
**Expected Response (200):**
\`\`\`json
{
  "programId": 1,
  "namaProgram": "Beasiswa Penuh Semester 1 Updated",
  "deskripsi": "Program beasiswa penuh untuk mahasiswa berprestasi - Updated",
  "periode": "2025-1",
  "tanggalMulai": "2025-01-01",
  "tanggalSelesai": "2025-06-30",
  "createdAt": "2025-01-01T00:00:00",
  "updatedAt": "2025-01-25T10:35:00"
}
\`\`\`

#### 5. Delete Program (Admin Only)
**Method:** DELETE  
**URL:** `{{base_url}}/program/1`  
**Headers:**
\`\`\`
Authorization: Bearer {{token}}
Content-Type: application/json
\`\`\`
**Expected Response (200):**
\`\`\`json
{
  "message": "Program berhasil dihapus"
}
\`\`\`

---

### D. PENGAJUAN ENDPOINTS

#### 1. Get All Pengajuan (Admin Only)
**Method:** GET  
**URL:** `{{base_url}}/pengajuan`  
**Headers:**
\`\`\`
Authorization: Bearer {{token}}
Content-Type: application/json
\`\`\`
**Expected Response (200):**
\`\`\`json
[
  {
    "pengajuanId": 1,
    "user": {
      "userId": 2,
      "nama": "Budi Santoso",
      "email": "budi@student.stis.ac.id"
    },
    "programBantuan": {
      "programId": 1,
      "namaProgram": "Beasiswa Penuh Semester 1"
    },
    "tanggalPengajuan": "2025-01-20",
    "status": "pending",
    "keterangan": "Pengajuan beasiswa penuh semester 1",
    "createdAt": "2025-01-20T00:00:00",
    "updatedAt": "2025-01-20T00:00:00"
  }
]
\`\`\`

#### 2. Get Pengajuan by User
**Method:** GET  
**URL:** `{{base_url}}/pengajuan/user/{{user_id}}`  
**Headers:**
\`\`\`
Authorization: Bearer {{token}}
Content-Type: application/json
\`\`\`
**Expected Response (200):**
\`\`\`json
[
  {
    "pengajuanId": 1,
    "user": {
      "userId": 2,
      "nama": "Budi Santoso",
      "email": "budi@student.stis.ac.id"
    },
    "programBantuan": {
      "programId": 1,
      "namaProgram": "Beasiswa Penuh Semester 1"
    },
    "tanggalPengajuan": "2025-01-20",
    "status": "pending",
    "keterangan": "Pengajuan beasiswa penuh semester 1",
    "createdAt": "2025-01-20T00:00:00",
    "updatedAt": "2025-01-20T00:00:00"
  }
]
\`\`\`

#### 3. Create Pengajuan
**Method:** POST  
**URL:** `{{base_url}}/pengajuan`  
**Headers:**
\`\`\`
Authorization: Bearer {{token}}
Content-Type: application/json
\`\`\`
**Body (JSON):**
\`\`\`json
{
  "user": {
    "userId": 2
  },
  "programBantuan": {
    "programId": 1
  },
  "tanggalPengajuan": "2025-01-25",
  "keterangan": "Pengajuan beasiswa untuk semester ini",
  "status": "pending"
}
\`\`\`
**Expected Response (201):**
\`\`\`json
{
  "pengajuanId": 4,
  "user": {
    "userId": 2,
    "nama": "Budi Santoso",
    "email": "budi@student.stis.ac.id"
  },
  "programBantuan": {
    "programId": 1,
    "namaProgram": "Beasiswa Penuh Semester 1"
  },
  "tanggalPengajuan": "2025-01-25",
  "status": "pending",
  "keterangan": "Pengajuan beasiswa untuk semester ini",
  "createdAt": "2025-01-25T10:40:00",
  "updatedAt": "2025-01-25T10:40:00"
}
\`\`\`

#### 4. Update Pengajuan Status (Admin Only)
**Method:** PUT  
**URL:** `{{base_url}}/pengajuan/1/status`  
**Headers:**
\`\`\`
Authorization: Bearer {{token}}
Content-Type: application/json
\`\`\`
**Body (JSON):**
\`\`\`json
{
  "status": "diterima"
}
\`\`\`
**Expected Response (200):**
\`\`\`json
{
  "pengajuanId": 1,
  "user": {
    "userId": 2,
    "nama": "Budi Santoso",
    "email": "budi@student.stis.ac.id"
  },
  "programBantuan": {
    "programId": 1,
    "namaProgram": "Beasiswa Penuh Semester 1"
  },
  "tanggalPengajuan": "2025-01-20",
  "status": "diterima",
  "keterangan": "Pengajuan beasiswa penuh semester 1",
  "createdAt": "2025-01-20T00:00:00",
  "updatedAt": "2025-01-25T10:45:00"
}
\`\`\`

#### 5. Delete Pengajuan (Admin Only)
**Method:** DELETE  
**URL:** `{{base_url}}/pengajuan/1`  
**Headers:**
\`\`\`
Authorization: Bearer {{token}}
Content-Type: application/json
\`\`\`
**Expected Response (200):**
\`\`\`json
{
  "message": "Pengajuan berhasil dihapus"
}
\`\`\`

---

### E. LAPORAN ENDPOINTS

#### 1. Get All Laporan (Admin Only)
**Method:** GET  
**URL:** `{{base_url}}/laporan`  
**Headers:**
\`\`\`
Authorization: Bearer {{token}}
Content-Type: application/json
\`\`\`
**Expected Response (200):**
\`\`\`json
[
  {
    "laporanId": 1,
    "admin": {
      "userId": 1,
      "nama": "Admin HAISSTIS",
      "email": "admin@haisstis.ac.id"
    },
    "periode": "2025-01",
    "tanggalDibuat": "2025-01-31",
    "totalPengajuan": 3,
    "totalDiterima": 1,
    "totalDitolak": 1,
    "createdAt": "2025-01-31T00:00:00",
    "updatedAt": "2025-01-31T00:00:00"
  }
]
\`\`\`

#### 2. Get Laporan by Periode
**Method:** GET  
**URL:** `{{base_url}}/laporan/periode/2025-01`  
**Headers:**
\`\`\`
Authorization: Bearer {{token}}
Content-Type: application/json
\`\`\`
**Expected Response (200):**
\`\`\`json
[
  {
    "laporanId": 1,
    "admin": {
      "userId": 1,
      "nama": "Admin HAISSTIS",
      "email": "admin@haisstis.ac.id"
    },
    "periode": "2025-01",
    "tanggalDibuat": "2025-01-31",
    "totalPengajuan": 3,
    "totalDiterima": 1,
    "totalDitolak": 1,
    "createdAt": "2025-01-31T00:00:00",
    "updatedAt": "2025-01-31T00:00:00"
  }
]
\`\`\`

#### 3. Create Laporan (Admin Only)
**Method:** POST  
**URL:** `{{base_url}}/laporan`  
**Headers:**
\`\`\`
Authorization: Bearer {{token}}
Content-Type: application/json
\`\`\`
**Body (JSON):**
\`\`\`json
{
  "admin": {
    "userId": 1
  },
  "periode": "2025-02",
  "tanggalDibuat": "2025-02-28",
  "totalPengajuan": 5,
  "totalDiterima": 3,
  "totalDitolak": 2
}
\`\`\`
**Expected Response (201):**
\`\`\`json
{
  "laporanId": 2,
  "admin": {
    "userId": 1,
    "nama": "Admin HAISSTIS",
    "email": "admin@haisstis.ac.id"
  },
  "periode": "2025-02",
  "tanggalDibuat": "2025-02-28",
  "totalPengajuan": 5,
  "totalDiterima": 3,
  "totalDitolak": 2,
  "createdAt": "2025-02-28T00:00:00",
  "updatedAt": "2025-02-28T00:00:00"
}
\`\`\`

#### 4. Delete Laporan (Admin Only)
**Method:** DELETE  
**URL:** `{{base_url}}/laporan/1`  
**Headers:**
\`\`\`
Authorization: Bearer {{token}}
Content-Type: application/json
\`\`\`
**Expected Response (200):**
\`\`\`json
{
  "message": "Laporan berhasil dihapus"
}
\`\`\`

---

## 3. Testing Workflow

### Scenario 1: Registrasi dan Login Mahasiswa
1. **Register** → POST `/auth/register` dengan data mahasiswa baru
2. **Login** → POST `/auth/login` dengan email dan password
3. **Simpan token** ke environment variable `token`
4. **Simpan user_id** ke environment variable `user_id`

### Scenario 2: Mahasiswa Melihat Program dan Mengajukan
1. **Get All Programs** → GET `/program`
2. **Create Pengajuan** → POST `/pengajuan` dengan program_id pilihan
3. **Get Pengajuan by User** → GET `/pengajuan/user/{{user_id}}`

### Scenario 3: Admin Mengelola Pengajuan
1. **Login as Admin** → POST `/auth/login` dengan akun admin
2. **Get All Pengajuan** → GET `/pengajuan`
3. **Update Status** → PUT `/pengajuan/{id}/status` dengan status baru
4. **Create Laporan** → POST `/laporan` dengan data laporan

### Scenario 4: User Mengelola Profil
1. **Get Profile** → GET `/user/profile/{{user_id}}`
2. **Update Profile** → PUT `/user/profile/{{user_id}}`
3. **Change Password** → POST `/user/change-password/{{user_id}}`

---

## 4. Error Handling

### Common Error Responses

**401 Unauthorized** (Token tidak valid atau expired)
\`\`\`json
{
  "message": "Token tidak valid atau sudah expired"
}
\`\`\`

**403 Forbidden** (User tidak memiliki akses)
\`\`\`json
{
  "message": "Anda tidak memiliki akses ke resource ini"
}
\`\`\`

**404 Not Found** (Resource tidak ditemukan)
\`\`\`json
{
  "message": "Resource tidak ditemukan"
}
\`\`\`

**400 Bad Request** (Data tidak valid)
\`\`\`json
{
  "message": "Data tidak valid"
}
\`\`\`

---

## 5. Tips Testing

1. **Selalu simpan token** setelah login untuk request berikutnya
2. **Gunakan environment variables** untuk base_url, token, dan user_id
3. **Test error cases** seperti login dengan password salah, akses endpoint tanpa token
4. **Perhatikan HTTP status codes** (200, 201, 400, 401, 403, 404, 500)
5. **Validasi response format** sesuai dokumentasi
6. **Test dengan berbagai role** (mahasiswa dan admin)
