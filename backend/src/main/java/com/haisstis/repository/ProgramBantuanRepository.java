package com.haisstis.repository;

import com.haisstis.entity.ProgramBantuan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProgramBantuanRepository extends JpaRepository<ProgramBantuan, Integer> {
}
