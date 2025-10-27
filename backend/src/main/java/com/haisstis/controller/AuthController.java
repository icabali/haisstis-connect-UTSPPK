package com.haisstis.controller;

import com.haisstis.dto.AuthRequest;
import com.haisstis.dto.AuthResponse;
import com.haisstis.dto.RegisterRequest;
import com.haisstis.entity.User;
import com.haisstis.service.AuthService;
import com.haisstis.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@Tag(name = "Authentication", description = "API untuk autentikasi pengguna")
public class AuthController {
    @Autowired
    private AuthService authService;

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    @Operation(summary = "Registrasi pengguna baru", description = "Mendaftarkan pengguna baru ke sistem")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        try {
            User user = userService.registerUser(request);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(new AuthResponse(null, "Registrasi berhasil", user.getUserId(), user.getNama(), user.getEmail(), user.getRole().toString()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new AuthResponse(null, e.getMessage(), null, null, null, null));
        }
    }

    @PostMapping("/login")
    @Operation(summary = "Login pengguna", description = "Melakukan login dan mendapatkan JWT token")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        try {
            AuthResponse response = authService.login(request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new AuthResponse(null, e.getMessage(), null, null, null, null));
        }
    }
}
