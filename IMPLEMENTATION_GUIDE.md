# Panduan Implementasi HAISSTIS Connect

## Daftar Isi
1. [Prasyarat](#prasyarat)
2. [Setup Database](#setup-database)
3. [Setup Backend](#setup-backend)
4. [Setup Frontend](#setup-frontend)
5. [Testing](#testing)
6. [Deployment](#deployment)

---

## Prasyarat

Pastikan Anda telah menginstall:
- **Java Development Kit (JDK) 17+**
  - Download: https://www.oracle.com/java/technologies/downloads/
  - Verifikasi: `java -version`

- **Apache Maven 3.8+**
  - Download: https://maven.apache.org/download.cgi
  - Verifikasi: `mvn -version`

- **MySQL Server 8.0+**
  - Download: https://dev.mysql.com/downloads/mysql/
  - Verifikasi: `mysql --version`

- **Git**
  - Download: https://git-scm.com/
  - Verifikasi: `git --version`

- **Postman** (untuk testing)
  - Download: https://www.postman.com/downloads/

- **Text Editor/IDE** (VS Code, IntelliJ IDEA, Eclipse)

---

## Setup Database

### Step 1: Buat Database
\`\`\`bash
# Buka MySQL Command Line
mysql -u root -p

# Jalankan script SQL
mysql -u root -p < scripts/01_create_tables.sql
mysql -u root -p < scripts/02_insert_sample_data.sql

# Verifikasi
USE haisstis_db;
SHOW TABLES;
SELECT * FROM user;
\`\`\`

### Step 2: Verifikasi Koneksi
\`\`\`sql
-- Cek struktur tabel
DESCRIBE user;
DESCRIBE program_bantuan;
DESCRIBE pengajuan;
DESCRIBE laporan;

-- Cek data sample
SELECT * FROM user;
SELECT * FROM program_bantuan;
\`\`\`

---

## Setup Backend

### Step 1: Clone/Download Project
\`\`\`bash
# Jika menggunakan Git
git clone https://git.stis.ac.id/your-username/haisstis-connect.git
cd haisstis-connect

# Atau buat folder baru
mkdir haisstis-connect
cd haisstis-connect
\`\`\`

### Step 2: Struktur Folder Backend
\`\`\`
haisstis-connect/
├── src/
│   ├── main/
│   │   ├── java/com/haisstis/
│   │   │   ├── entity/
│   │   │   │   ├── User.java
│   │   │   │   ├── ProgramBantuan.java
│   │   │   │   ├── Pengajuan.java
│   │   │   │   └── Laporan.java
│   │   │   ├── repository/
│   │   │   │   ├── UserRepository.java
│   │   │   │   ├── ProgramBantuanRepository.java
│   │   │   │   ├── PengajuanRepository.java
│   │   │   │   └── LaporanRepository.java
│   │   │   ├── service/
│   │   │   │   ├── UserService.java
│   │   │   │   ├── AuthService.java
│   │   │   │   ├── ProgramBantuanService.java
│   │   │   │   ├── PengajuanService.java
│   │   │   │   └── LaporanService.java
│   │   │   ├── controller/
│   │   │   │   ├── AuthController.java
│   │   │   │   ├── UserController.java
│   │   │   │   ├── ProgramBantuanController.java
│   │   │   │   ├── PengajuanController.java
│   │   │   │   └── LaporanController.java
│   │   │   ├── dto/
│   │   │   │   ├── AuthRequest.java
│   │   │   │   ├── AuthResponse.java
│   │   │   │   ├── UserDTO.java
│   │   │   │   ├── RegisterRequest.java
│   │   │   │   └── ChangePasswordRequest.java
│   │   │   ├── security/
│   │   │   │   ├── JwtTokenProvider.java
│   │   │   │   ├── JwtAuthenticationFilter.java
│   │   │   │   └── SecurityConfig.java
│   │   │   ├── config/
│   │   │   │   └── OpenApiConfig.java
│   │   │   └── HaisstisConnectApplication.java
│   │   └── resources/
│   │       └── application.properties
│   └── test/
├── pom.xml
├── README.md
└── scripts/
    ├── 01_create_tables.sql
    └── 02_insert_sample_data.sql
\`\`\`

### Step 3: Copy Semua File Java
- Copy semua file Java dari dokumentasi ke folder yang sesuai
- Pastikan package structure benar: `com.haisstis.*`

### Step 4: Update application.properties
```properties
# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/haisstis_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect

# JWT Configuration
jwt.secret=haisstis_connect_secret_key_2025_very_secure_and_long_key_for_jwt_token_generation
jwt.expiration=86400000

# Server Configuration
server.port=8080
server.servlet.context-path=/api
