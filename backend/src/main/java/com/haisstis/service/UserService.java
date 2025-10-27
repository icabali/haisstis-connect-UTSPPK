package com.haisstis.service;

import com.haisstis.dto.ChangePasswordRequest;
import com.haisstis.dto.RegisterRequest;
import com.haisstis.dto.UserDTO;
import com.haisstis.entity.User;
import com.haisstis.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public User registerUser(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email sudah terdaftar");
        }

        if (!request.getPassword().equals(request.getConfirmPassword())) {
            throw new RuntimeException("Password tidak cocok");
        }

        User user = new User();
        user.setNama(request.getNama());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(User.Role.mahasiswa);
        user.setTanggalDaftar(LocalDate.now());

        return userRepository.save(user);
    }

    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    public UserDTO getUserProfile(Integer userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User tidak ditemukan"));

        UserDTO dto = new UserDTO();
        dto.setUserId(user.getUserId());
        dto.setNama(user.getNama());
        dto.setEmail(user.getEmail());
        dto.setRole(user.getRole().toString());
        dto.setTanggalDaftar(user.getTanggalDaftar());

        return dto;
    }

    public UserDTO updateUserProfile(Integer userId, UserDTO updateRequest) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User tidak ditemukan"));

        user.setNama(updateRequest.getNama());
        userRepository.save(user);

        return getUserProfile(userId);
    }

    public void changePassword(Integer userId, ChangePasswordRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User tidak ditemukan"));

        if (!passwordEncoder.matches(request.getOldPassword(), user.getPassword())) {
            throw new RuntimeException("Password lama tidak sesuai");
        }

        if (!request.getNewPassword().equals(request.getConfirmPassword())) {
            throw new RuntimeException("Password baru tidak cocok");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }

    public void deleteAccount(Integer userId) {
        if (!userRepository.existsById(userId)) {
            throw new RuntimeException("User tidak ditemukan");
        }
        userRepository.deleteById(userId);
    }

    public java.util.List<UserDTO> getAllUsers() {
        java.util.List<com.haisstis.entity.User> users = userRepository.findAll();
        return users.stream()
                .map(user -> {
                    UserDTO dto = new UserDTO();
                    dto.setUserId(user.getUserId());
                    dto.setNama(user.getNama());
                    dto.setEmail(user.getEmail());
                    dto.setRole(user.getRole().toString());
                    dto.setTanggalDaftar(user.getTanggalDaftar());
                    return dto;
                })
                .collect(java.util.stream.Collectors.toList());
    }
}
