package com.haisstis.service;

import com.haisstis.dto.AuthRequest;
import com.haisstis.dto.AuthResponse;
import com.haisstis.entity.User;
import com.haisstis.repository.UserRepository;
import com.haisstis.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider tokenProvider;

    public AuthResponse login(AuthRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Email atau password salah"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Email atau password salah");
        }

        String token = tokenProvider.generateToken(user.getEmail(), user.getRole().toString());

        AuthResponse response = new AuthResponse();
        response.setToken(token);
        response.setMessage("Login berhasil");
        response.setUserId(user.getUserId());
        response.setNama(user.getNama());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole().toString());

        return response;
    }
}
