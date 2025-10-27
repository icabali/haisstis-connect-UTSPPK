// DTO untuk request pengajuan ke backend
export interface CreatePengajuanRequest {
    user: {
        userId: number
    }
    programBantuan: {
        programId: number
    }
    tanggalPengajuan: string
    keterangan: string
    status: "pending" | "diterima" | "ditolak"
}

export interface PengajuanResponse {
    pengajuanId: number
    user: {
        userId: number
        nama: string
        email: string
    }
    programBantuan: {
        programId: number
        namaProgram: string
    }
    tanggalPengajuan: string
    status: "pending" | "diterima" | "ditolak"
    keterangan: string
    createdAt: string
    updatedAt: string
}
