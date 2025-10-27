package com.haisstis.controller;

import com.haisstis.entity.ProgramBantuan;
import com.haisstis.service.ProgramBantuanService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/program")
@Tag(name = "Program Bantuan", description = "API untuk manajemen program bantuan")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:8080", "http://localhost:5173"}, allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS})
public class ProgramBantuanController {
    @Autowired
    private ProgramBantuanService service;

    @GetMapping
    @Operation(summary = "Lihat program bantuan", description = "Mendapatkan informasi program bantuan dana mahasiswa")
    public ResponseEntity<Map<String, Object>> getProgram() {
        Map<String, Object> program = new HashMap<>();
        program.put("id", 1);
        program.put("nama", "Program Bantuan Dana untuk Mahasiswa");
        program.put("deskripsi", "Bantuan dana untuk mahasiswa berprestasi dan kurang mampu");
        program.put("jumlahDana", 5000000);
        program.put("periode", "2025");
        program.put("status", "AKTIF");

        return ResponseEntity.ok(program);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Lihat detail program", description = "Mendapatkan detail program bantuan berdasarkan ID")
    public ResponseEntity<?> getProgramById(@PathVariable Integer id) {
        try {
            return ResponseEntity.ok(service.getProgramById(id));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }

    @PostMapping
    @Operation(summary = "Buat program baru", description = "Membuat program bantuan baru (Admin only)")
    @SecurityRequirement(name = "Bearer Authentication")
    public ResponseEntity<?> createProgram(@RequestBody ProgramBantuan program, Authentication authentication) {
        try {
            if (authentication == null || !authentication.getAuthorities().stream()
                    .anyMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(new Object() {
                            public String message = "Hanya admin yang dapat membuat program";
                        });
            }
            return ResponseEntity.status(HttpStatus.CREATED).body(service.createProgram(program));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }

    @PutMapping("/{id}")
    @Operation(summary = "Edit program", description = "Mengubah informasi program bantuan (Admin only)")
    @SecurityRequirement(name = "Bearer Authentication")
    public ResponseEntity<?> updateProgram(@PathVariable Integer id, @RequestBody ProgramBantuan programUpdate, Authentication authentication) {
        try {
            if (authentication == null || !authentication.getAuthorities().stream()
                    .anyMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(new Object() {
                            public String message = "Hanya admin yang dapat mengedit program";
                        });
            }
            return ResponseEntity.ok(service.updateProgram(id, programUpdate));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Hapus program", description = "Menghapus program bantuan (Admin only)")
    @SecurityRequirement(name = "Bearer Authentication")
    public ResponseEntity<?> deleteProgram(@PathVariable Integer id, Authentication authentication) {
        try {
            if (authentication == null || !authentication.getAuthorities().stream()
                    .anyMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(new Object() {
                            public String message = "Hanya admin yang dapat menghapus program";
                        });
            }
            service.deleteProgram(id);
            return ResponseEntity.ok(new Object() {
                public String message = "Program berhasil dihapus";
            });
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }
}
