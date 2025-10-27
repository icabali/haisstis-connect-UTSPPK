"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, CheckCircle2, XCircle, Clock, FileText, Download } from "lucide-react"
import { apiGet, apiPut } from "@/lib/api"

interface User {
    userId: number
    nama: string
    email: string
}

interface ProgramBantuan {
    programId: number
    namaProgram: string
}

interface Pengajuan {
    pengajuanId: number
    user: User
    programBantuan: ProgramBantuan
    tanggalPengajuan: string
    status: "pending" | "diterima" | "ditolak"
    keterangan: string
}

const parseKeterangan = (keterangan: string) => {
    const lines = keterangan.split("\n")
    let alasan = ""
    let dokumen = ""
    let fileName = ""

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim()
        if (line.startsWith("Alasan:")) {
            alasan = line.replace("Alasan:", "").trim()
        } else if (line.startsWith("Dokumen Pendukung:")) {
            dokumen = line.replace("Dokumen Pendukung:", "").trim()
        } else if (line.startsWith("File yang diunggah:")) {
            fileName = line.replace("File yang diunggah:", "").trim()
        }
    }

    return { alasan, dokumen, fileName }
}

export default function VerifikasiPage() {
    const router = useRouter()
    const [pengajuanList, setPengajuanList] = useState<Pengajuan[]>([])
    const [loading, setLoading] = useState(true)
    const [filter, setFilter] = useState<"all" | "pending" | "diterima" | "ditolak">("all")
    const [selectedPengajuan, setSelectedPengajuan] = useState<Pengajuan | null>(null)

    useEffect(() => {
        const userStr = localStorage.getItem("user")
        if (!userStr) {
            router.push("/login")
            return
        }

        const userData = JSON.parse(userStr)
        if (userData.role !== "admin") {
            router.push("/mahasiswa/dashboard")
            return
        }

        fetchPengajuan()
    }, [router])

    const fetchPengajuan = async () => {
        setLoading(true)
        const response = await apiGet<Pengajuan[]>("/pengajuan")
        if (response.success && response.data) {
            setPengajuanList(response.data)
        }
        setLoading(false)
    }

    const handleStatusChange = async (pengajuanId: number, newStatus: "diterima" | "ditolak") => {
        const response = await apiPut(`/pengajuan/${pengajuanId}/status`, { status: newStatus })
        if (response.success) {
            fetchPengajuan()
            setSelectedPengajuan(null)
        }
    }

    const filteredPengajuan = filter === "all" ? pengajuanList : pengajuanList.filter((p) => p.status === filter)

    const getStatusColor = (status: string) => {
        switch (status) {
            case "pending":
                return "text-yellow-600"
            case "diterima":
                return "text-green-600"
            case "ditolak":
                return "text-red-600"
            default:
                return "text-gray-600"
        }
    }

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "pending":
                return <Clock className="w-4 h-4" />
            case "diterima":
                return <CheckCircle2 className="w-4 h-4" />
            case "ditolak":
                return <XCircle className="w-4 h-4" />
            default:
                return null
        }
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-card border-b border-border shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => router.push("/admin/dashboard")}
                        className="hover:bg-secondary"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Verifikasi Pengajuan</h1>
                        <p className="text-muted-foreground">Kelola dan verifikasi pengajuan mahasiswa</p>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Filter Buttons */}
                <div className="flex gap-2 mb-6 flex-wrap">
                    <Button
                        variant={filter === "all" ? "default" : "outline"}
                        onClick={() => setFilter("all")}
                        className={filter === "all" ? "bg-primary text-primary-foreground" : ""}
                    >
                        Semua ({pengajuanList.length})
                    </Button>
                    <Button
                        variant={filter === "pending" ? "default" : "outline"}
                        onClick={() => setFilter("pending")}
                        className={filter === "pending" ? "bg-yellow-600 text-white" : ""}
                    >
                        Pending ({pengajuanList.filter((p) => p.status === "pending").length})
                    </Button>
                    <Button
                        variant={filter === "diterima" ? "default" : "outline"}
                        onClick={() => setFilter("diterima")}
                        className={filter === "diterima" ? "bg-green-600 text-white" : ""}
                    >
                        Diterima ({pengajuanList.filter((p) => p.status === "diterima").length})
                    </Button>
                    <Button
                        variant={filter === "ditolak" ? "default" : "outline"}
                        onClick={() => setFilter("ditolak")}
                        className={filter === "ditolak" ? "bg-red-600 text-white" : ""}
                    >
                        Ditolak ({pengajuanList.filter((p) => p.status === "ditolak").length})
                    </Button>
                </div>

                {/* Pengajuan List */}
                {loading ? (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground">Memuat data...</p>
                    </div>
                ) : filteredPengajuan.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground">Tidak ada pengajuan</p>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {filteredPengajuan.map((pengajuan) => {
                            const { alasan, dokumen, fileName } = parseKeterangan(pengajuan.keterangan)
                            return (
                                <Card key={pengajuan.pengajuanId} className="border-border hover:shadow-md transition-shadow">
                                    <CardHeader>
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <CardTitle className="text-lg">{pengajuan.user.nama}</CardTitle>
                                                <CardDescription>{pengajuan.user.email}</CardDescription>
                                            </div>
                                            <div className={`flex items-center gap-2 font-semibold ${getStatusColor(pengajuan.status)}`}>
                                                {getStatusIcon(pengajuan.status)}
                                                <span className="capitalize">{pengajuan.status}</span>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-3">
                                            <div>
                                                <p className="text-sm text-muted-foreground">Program</p>
                                                <p className="font-medium">{pengajuan.programBantuan.namaProgram}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-muted-foreground">Tanggal Pengajuan</p>
                                                <p className="font-medium">
                                                    {new Date(pengajuan.tanggalPengajuan).toLocaleDateString("id-ID")}
                                                </p>
                                            </div>
                                            {alasan && (
                                                <div>
                                                    <p className="text-sm text-muted-foreground">Alasan</p>
                                                    <p className="font-medium">{alasan}</p>
                                                </div>
                                            )}
                                            {dokumen && (
                                                <div>
                                                    <p className="text-sm text-muted-foreground">Dokumen Pendukung</p>
                                                    <p className="font-medium">{dokumen}</p>
                                                </div>
                                            )}
                                            {fileName && (
                                                <div>
                                                    <p className="text-sm text-muted-foreground">File Lampiran</p>
                                                    <div className="flex items-center gap-2 mt-2">
                                                        <FileText className="w-4 h-4 text-blue-600" />
                                                        <a
                                                            href={`/api/files/${fileName}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-blue-600 hover:underline font-medium"
                                                        >
                                                            {fileName}
                                                        </a>
                                                        <Button size="sm" variant="ghost" className="h-6 w-6 p-0" asChild>
                                                            <a href={`/api/files/${fileName}`} download>
                                                                <Download className="w-4 h-4" />
                                                            </a>
                                                        </Button>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Action Buttons */}
                                            {pengajuan.status === "pending" && (
                                                <div className="flex gap-2 pt-4">
                                                    <Button
                                                        onClick={() => handleStatusChange(pengajuan.pengajuanId, "diterima")}
                                                        className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                                                    >
                                                        Terima
                                                    </Button>
                                                    <Button
                                                        onClick={() => handleStatusChange(pengajuan.pengajuanId, "ditolak")}
                                                        className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                                                    >
                                                        Tolak
                                                    </Button>
                                                </div>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </div>
                )}
            </main>
        </div>
    )
}
