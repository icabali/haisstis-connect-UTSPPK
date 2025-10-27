package com.haisstis.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Entity
@Table(name = "pengajuan")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Pengajuan {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer pengajuanId;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "program_id", nullable = false)
    private ProgramBantuan programBantuan;

    @Column(nullable = false)
    private LocalDate tanggalPengajuan;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status;

    @Column(columnDefinition = "TEXT")
    private String keterangan;

    public enum Status {
        pending, diterima, ditolak
    }
}
