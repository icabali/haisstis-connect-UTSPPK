package com.haisstis.service;

import com.haisstis.entity.ProgramBantuan;
import com.haisstis.repository.ProgramBantuanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProgramBantuanService {
    @Autowired
    private ProgramBantuanRepository repository;

    public List<ProgramBantuan> getAllPrograms() {
        return repository.findAll();
    }

    public ProgramBantuan getProgramById(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Program tidak ditemukan"));
    }

    public ProgramBantuan createProgram(ProgramBantuan program) {
        return repository.save(program);
    }

    public ProgramBantuan updateProgram(Integer id, ProgramBantuan programUpdate) {
        ProgramBantuan program = getProgramById(id);
        program.setNamaProgram(programUpdate.getNamaProgram());
        program.setDeskripsi(programUpdate.getDeskripsi());
        program.setPeriode(programUpdate.getPeriode());
        program.setTanggalMulai(programUpdate.getTanggalMulai());
        program.setTanggalSelesai(programUpdate.getTanggalSelesai());
        return repository.save(program);
    }

    public void deleteProgram(Integer id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Program tidak ditemukan");
        }
        repository.deleteById(id);
    }
}
