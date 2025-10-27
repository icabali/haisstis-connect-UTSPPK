package com.haisstis.repository;

import com.haisstis.entity.Pengajuan;
import com.haisstis.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PengajuanRepository extends JpaRepository<Pengajuan, Integer> {
    List<Pengajuan> findByUser(User user);
    List<Pengajuan> findByStatus(Pengajuan.Status status);
}
