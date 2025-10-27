package com.haisstis.service;

import com.haisstis.entity.Pengajuan;
import com.haisstis.entity.User;
import com.haisstis.entity.ProgramBantuan;
import com.haisstis.dto.PengajuanRequest;
import com.haisstis.repository.PengajuanRepository;
import com.haisstis.repository.UserRepository;
import com.haisstis.repository.ProgramBantuanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.time.LocalDate;
import java.util.Map;

@Service
public class PengajuanService {
    @Autowired
    private PengajuanRepository repository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProgramBantuanRepository programBantuanRepository;

    public List<Pengajuan> getAllPengajuan() {
        return repository.findAll();
    }

    public List<Pengajuan> getPengajuanByUser(Integer userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User tidak ditemukan"));
        return repository.findByUser(user);
    }

    public Pengajuan getPengajuanById(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pengajuan tidak ditemukan"));
    }

    public Pengajuan createPengajuanFromRequest(PengajuanRequest request) {
        // Validate request
        if (request.getUser() == null || request.getUser().getUserId() == null) {
            throw new RuntimeException("User ID tidak boleh kosong");
        }
        if (request.getProgramBantuan() == null || request.getProgramBantuan().getProgramId() == null) {
            throw new RuntimeException("Program ID tidak boleh kosong");
        }

        // Load User from database
        User user = userRepository.findById(request.getUser().getUserId())
                .orElseThrow(() -> new RuntimeException("User tidak ditemukan"));

        // Load ProgramBantuan from database
        ProgramBantuan programBantuan = programBantuanRepository.findById(request.getProgramBantuan().getProgramId())
                .orElseThrow(() -> new RuntimeException("Program Bantuan tidak ditemukan"));

        // Create new Pengajuan entity
        Pengajuan pengajuan = new Pengajuan();
        pengajuan.setUser(user);
        pengajuan.setProgramBantuan(programBantuan);
        pengajuan.setKeterangan(request.getKeterangan());
        pengajuan.setStatus(Pengajuan.Status.pending);
        pengajuan.setTanggalPengajuan(LocalDate.now());

        return repository.save(pengajuan);
    }

    public Pengajuan createPengajuan(Pengajuan pengajuan) {
        // Load User from database
        User user = userRepository.findById(pengajuan.getUser().getUserId())
                .orElseThrow(() -> new RuntimeException("User tidak ditemukan"));

        // Load ProgramBantuan from database
        ProgramBantuan programBantuan = programBantuanRepository.findById(pengajuan.getProgramBantuan().getProgramId())
                .orElseThrow(() -> new RuntimeException("Program Bantuan tidak ditemukan"));

        // Set the loaded entities
        pengajuan.setUser(user);
        pengajuan.setProgramBantuan(programBantuan);

        // Set default status if not provided
        if (pengajuan.getStatus() == null) {
            pengajuan.setStatus(Pengajuan.Status.pending);
        }

        return repository.save(pengajuan);
    }

    public Pengajuan updateStatusPengajuan(Integer id, Pengajuan.Status status) {
        Pengajuan pengajuan = getPengajuanById(id);
        pengajuan.setStatus(status);
        return repository.save(pengajuan);
    }

    public void deletePengajuan(Integer id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Pengajuan tidak ditemukan");
        }
        repository.deleteById(id);
    }

    public java.util.Map<String, Long> getStatsByStatus() {
        java.util.Map<String, Long> stats = new java.util.HashMap<>();
        List<Pengajuan> allPengajuan = repository.findAll();

        long total = allPengajuan.size();
        long pending = allPengajuan.stream().filter(p -> p.getStatus() == Pengajuan.Status.pending).count();
        long diterima = allPengajuan.stream().filter(p -> p.getStatus() == Pengajuan.Status.diterima).count();
        long ditolak = allPengajuan.stream().filter(p -> p.getStatus() == Pengajuan.Status.ditolak).count();

        stats.put("total", total);
        stats.put("pending", pending);
        stats.put("diterima", diterima);
        stats.put("ditolak", ditolak);

        return stats;
    }

    public java.util.Map<String, Long> getStatsByUser(Integer userId) {
        java.util.Map<String, Long> stats = new java.util.HashMap<>();
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User tidak ditemukan"));

        List<Pengajuan> userPengajuan = repository.findByUser(user);

        long total = userPengajuan.size();
        long pending = userPengajuan.stream().filter(p -> p.getStatus() == Pengajuan.Status.pending).count();
        long diterima = userPengajuan.stream().filter(p -> p.getStatus() == Pengajuan.Status.diterima).count();
        long ditolak = userPengajuan.stream().filter(p -> p.getStatus() == Pengajuan.Status.ditolak).count();

        stats.put("total", total);
        stats.put("pending", pending);
        stats.put("diterima", diterima);
        stats.put("ditolak", ditolak);

        return stats;
    }
}
