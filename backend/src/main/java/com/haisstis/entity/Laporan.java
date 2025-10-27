package com.haisstis.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "laporan")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Laporan {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer laporanId;

    @ManyToOne
    @JoinColumn(name = "admin_id", nullable = false)
    private User admin;

    @Column
    private String periode;

    @Column(nullable = false)
    private LocalDate tanggalDibuat;

    @Column
    private Integer totalPengajuan;

    @Column
    private Integer totalDiterima;

    @Column
    private Integer totalDitolak;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
