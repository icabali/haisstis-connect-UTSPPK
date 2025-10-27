package com.haisstis.repository;

import com.haisstis.entity.Laporan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface LaporanRepository extends JpaRepository<Laporan, Integer> {
    List<Laporan> findByPeriode(String periode);
}
