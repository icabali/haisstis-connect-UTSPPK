package com.haisstis.service;

import com.haisstis.entity.Laporan;
import com.haisstis.repository.LaporanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class LaporanService {
    @Autowired
    private LaporanRepository repository;

    public List<Laporan> getAllLaporan() {
        return repository.findAll();
    }

    public List<Laporan> getLaporanByPeriode(String periode) {
        return repository.findByPeriode(periode);
    }

    public Laporan getLaporanById(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Laporan tidak ditemukan"));
    }

    public Laporan createLaporan(Laporan laporan) {
        return repository.save(laporan);
    }

    public void deleteLaporan(Integer id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Laporan tidak ditemukan");
        }
        repository.deleteById(id);
    }
}
