package com.haisstis.controller;

import com.haisstis.dto.ChangePasswordRequest;
import com.haisstis.dto.UserDTO;
import com.haisstis.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
@Tag(name = "User Management", description = "API untuk manajemen profil pengguna")
@SecurityRequirement(name = "Bearer Authentication")
public class UserController {
    @Autowired
    private UserService userService;

    @GetMapping("/profile/{userId}")
    @Operation(summary = "Lihat profil pengguna", description = "Mendapatkan informasi profil pengguna berdasarkan ID")
    public ResponseEntity<?> getProfile(@PathVariable Integer userId) {
        try {
            UserDTO profile = userService.getUserProfile(userId);
            return ResponseEntity.ok(profile);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }

    @PutMapping("/profile/{userId}")
    @Operation(summary = "Edit profil pengguna", description = "Mengubah informasi profil pengguna")
    public ResponseEntity<?> updateProfile(@PathVariable Integer userId, @RequestBody UserDTO updateRequest) {
        try {
            UserDTO updated = userService.updateUserProfile(userId, updateRequest);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }

    @PostMapping("/change-password/{userId}")
    @Operation(summary = "Ganti password", description = "Mengubah password pengguna")
    public ResponseEntity<?> changePassword(@PathVariable Integer userId, @RequestBody ChangePasswordRequest request) {
        try {
            userService.changePassword(userId, request);
            return ResponseEntity.ok(new Object() {
                public String message = "Password berhasil diubah";
            });
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }

    @DeleteMapping("/delete-account/{userId}")
    @Operation(summary = "Hapus akun", description = "Menghapus akun pengguna secara permanen")
    public ResponseEntity<?> deleteAccount(@PathVariable Integer userId) {
        try {
            userService.deleteAccount(userId);
            return ResponseEntity.ok(new Object() {
                public String message = "Akun berhasil dihapus";
            });
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }

    @GetMapping
    @Operation(summary = "Lihat semua pengguna", description = "Mendapatkan daftar semua pengguna (Admin only)")
    public ResponseEntity<?> getAllUsers(Authentication authentication) {
        try {
            // Check if user is admin
            if (authentication == null || !authentication.getAuthorities().stream()
                    .anyMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(new Object() {
                            public String message = "Hanya admin yang dapat melihat daftar pengguna";
                        });
            }

            java.util.List<UserDTO> users = userService.getAllUsers();
            return ResponseEntity.ok(users);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new Object() {
                        public String message = e.getMessage();
                    });
        }
    }
}
