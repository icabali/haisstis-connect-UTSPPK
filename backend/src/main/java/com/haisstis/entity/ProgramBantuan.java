package com.haisstis.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Entity
@Table(name = "program_bantuan")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProgramBantuan {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer programId;

    @Column(nullable = false)
    private String namaProgram;

    @Column(columnDefinition = "TEXT")
    private String deskripsi;

    @Column(nullable = false)
    private Long jumlahDana;

    @Column
    private String periode;

    @Column(nullable = false)
    private LocalDate tanggalMulai;

    @Column(nullable = false)
    private LocalDate tanggalSelesai;
}
