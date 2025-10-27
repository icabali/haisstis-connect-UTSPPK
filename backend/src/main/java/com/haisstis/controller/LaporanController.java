package com.haisstis.controller;

import com.haisstis.entity.Laporan;
import com.haisstis.service.LaporanService;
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
@RequestMapping("/api/laporan")
@Tag(name = "Laporan", description = "API untuk manajemen laporan")
@SecurityRequirement(name = "Bearer Authentication")
public class LaporanController {
    @Autowired
    private LaporanService service;

    @GetMapping
    @Operation(summary = "Lihat semua laporan", description = "Mendapatkan daftar semua laporan (Admin only)")
    public ResponseEntity<List<Laporan>> getAllLaporan(Authentication authentication) {
        if (authentication == null || !authentication.getAuthorities().stream()
                .anyMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        return ResponseEntity.ok(service.getAllLaporan());
    }

    @GetMapping("/periode/{periode}")
    @Operation(summary = "Lihat laporan berdasarkan periode", description = "Mendapatkan laporan berdasarkan periode tertentu")
    public ResponseEntity<List<Laporan>> getLaporanByPeriode(@PathVariable String periode) {
        return ResponseEntity.ok(service.getLaporanByPeriode(periode));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Lihat detail laporan", description = "Mendapatkan detail laporan berdasarkan ID")
    public ResponseEntity<?> getLaporanById(@PathVariable Integer id) {
        try {
            return ResponseEntity.ok(service.getLaporanById(id));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }

    @PostMapping
    @Operation(summary = "Buat laporan baru", description = "Membuat laporan baru (Admin only)")
    public ResponseEntity<?> createLaporan(@RequestBody Laporan laporan, Authentication authentication) {
        if (authentication == null || !authentication.getAuthorities().stream()
                .anyMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(new Object() {
                        public String message = "Hanya admin yang dapat membuat laporan";
                    });
        }
        try {
            return ResponseEntity.status(HttpStatus.CREATED).body(service.createLaporan(laporan));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Hapus laporan", description = "Menghapus laporan (Admin only)")
    public ResponseEntity<?> deleteLaporan(@PathVariable Integer id, Authentication authentication) {
        if (authentication == null || !authentication.getAuthorities().stream()
                .anyMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(new Object() {
                        public String message = "Hanya admin yang dapat menghapus laporan";
                    });
        }
        try {
            service.deleteLaporan(id);
            return ResponseEntity.ok(new Object() {
                public String message = "Laporan berhasil dihapus";
            });
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }
}
