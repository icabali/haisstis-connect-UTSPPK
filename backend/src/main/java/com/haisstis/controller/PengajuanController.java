package com.haisstis.controller;

import com.haisstis.dto.PengajuanRequest;
import com.haisstis.entity.Pengajuan;
import com.haisstis.service.PengajuanService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/pengajuan")
@Tag(name = "Pengajuan", description = "API untuk manajemen pengajuan bantuan")
@SecurityRequirement(name = "Bearer Authentication")
public class PengajuanController {
    @Autowired
    private PengajuanService service;

    @GetMapping
    @Operation(summary = "Lihat semua pengajuan", description = "Mendapatkan daftar semua pengajuan (Admin only)")
    public ResponseEntity<List<Pengajuan>> getAllPengajuan(Authentication authentication) {
        if (authentication == null || !authentication.getAuthorities().stream()
                .anyMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        return ResponseEntity.ok(service.getAllPengajuan());
    }

    @GetMapping("/user/{userId}")
    @Operation(summary = "Lihat pengajuan pengguna", description = "Mendapatkan daftar pengajuan berdasarkan user ID")
    public ResponseEntity<?> getPengajuanByUser(@PathVariable Integer userId) {
        try {
            return ResponseEntity.ok(service.getPengajuanByUser(userId));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }

    @GetMapping("/{id}")
    @Operation(summary = "Lihat detail pengajuan", description = "Mendapatkan detail pengajuan berdasarkan ID")
    public ResponseEntity<?> getPengajuanById(@PathVariable Integer id) {
        try {
            return ResponseEntity.ok(service.getPengajuanById(id));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }

    @GetMapping("/stats")
    @Operation(summary = "Dapatkan statistik pengajuan", description = "Mendapatkan jumlah pengajuan berdasarkan status (Admin only)")
    public ResponseEntity<?> getStats(Authentication authentication) {
        if (authentication == null || !authentication.getAuthorities().stream()
                .anyMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(new Object() {
                        public String message = "Hanya admin yang dapat melihat statistik";
                    });
        }
        try {
            return ResponseEntity.ok(service.getStatsByStatus());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }

    @GetMapping("/user/{userId}/stats")
    @Operation(summary = "Dapatkan statistik pengajuan user", description = "Mendapatkan jumlah pengajuan user berdasarkan status")
    public ResponseEntity<?> getUserStats(@PathVariable Integer userId) {
        try {
            return ResponseEntity.ok(service.getStatsByUser(userId));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }

    @PostMapping
    @Operation(summary = "Buat pengajuan baru", description = "Membuat pengajuan bantuan baru")
    @SecurityRequirement(name = "Bearer Authentication")
    public ResponseEntity<?> createPengajuan(@RequestBody PengajuanRequest request) {
        try {
            Pengajuan pengajuan = service.createPengajuanFromRequest(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(pengajuan);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }

    @PutMapping("/{id}/status")
    @Operation(summary = "Update status pengajuan", description = "Mengubah status pengajuan (Admin only)")
    public ResponseEntity<?> updateStatusPengajuan(@PathVariable Integer id, @RequestBody Object statusRequest, Authentication authentication) {
        if (authentication == null || !authentication.getAuthorities().stream()
                .anyMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(new Object() {
                        public String message = "Hanya admin yang dapat mengubah status pengajuan";
                    });
        }
        try {
            String status = ((java.util.Map<String, String>) statusRequest).get("status");
            Pengajuan.Status newStatus = Pengajuan.Status.valueOf(status);
            return ResponseEntity.ok(service.updateStatusPengajuan(id, newStatus));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Hapus pengajuan", description = "Menghapus pengajuan (Admin only)")
    public ResponseEntity<?> deletePengajuan(@PathVariable Integer id, Authentication authentication) {
        if (authentication == null || !authentication.getAuthorities().stream()
                .anyMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(new Object() {
                        public String message = "Hanya admin yang dapat menghapus pengajuan";
                    });
        }
        try {
            service.deletePengajuan(id);
            return ResponseEntity.ok(new Object() {
                public String message = "Pengajuan berhasil dihapus";
            });
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }
}
