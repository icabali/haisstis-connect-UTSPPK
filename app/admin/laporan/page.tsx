"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, FileText, CheckCircle2, XCircle, Plus } from "lucide-react"
import { apiGet, apiPost } from "@/lib/api"

interface User {
    userId: number
    nama: string
    email: string
}

interface Laporan {
    laporanId: number
    admin: User
    periode: string
    tanggalDibuat: string
    totalPengajuan: number
    totalDiterima: number
    totalDitolak: number
}

export default function LaporanPage() {
    const router = useRouter()
    const [laporanList, setLaporanList] = useState<Laporan[]>([])
    const [loading, setLoading] = useState(true)
    const [creating, setCreating] = useState(false)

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

        fetchLaporan()
    }, [router])

    const fetchLaporan = async () => {
        setLoading(true)
        const response = await apiGet<Laporan[]>("/laporan")
        console.log("[v0] Laporan response:", response)
        if (response.success && response.data) {
            setLaporanList(response.data)
        }
        setLoading(false)
    }

    const handleCreateLaporan = async () => {
        setCreating(true)
        const currentDate = new Date()
        const periode = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}`

        const response = await apiPost("/laporan", {
            periode: periode,
            tanggalDibuat: new Date().toISOString(),
        })

        console.log("[v0] Create laporan response:", response)
        if (response.success) {
            fetchLaporan()
        }
        setCreating(false)
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-card border-b border-border shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => router.push("/admin/dashboard")}
                            className="hover:bg-secondary"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </Button>
                        <div>
                            <h1 className="text-2xl font-bold text-foreground">Laporan</h1>
                            <p className="text-muted-foreground">Lihat laporan pengajuan dan bantuan</p>
                        </div>
                    </div>
                    <Button
                        onClick={handleCreateLaporan}
                        disabled={creating}
                        className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        {creating ? "Membuat..." : "Buat Laporan"}
                    </Button>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {loading ? (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground">Memuat data...</p>
                    </div>
                ) : laporanList.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground mb-4">Belum ada laporan</p>
                        <Button
                            onClick={handleCreateLaporan}
                            disabled={creating}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            {creating ? "Membuat..." : "Buat Laporan Pertama"}
                        </Button>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {laporanList.map((laporan) => (
                            <Card key={laporan.laporanId} className="border-border hover:shadow-md transition-shadow">
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <CardTitle className="text-lg">Periode {laporan.periode}</CardTitle>
                                            <CardDescription>Dibuat oleh {laporan.admin.nama}</CardDescription>
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                            {new Date(laporan.tanggalDibuat).toLocaleDateString("id-ID")}
                                        </p>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid md:grid-cols-3 gap-4">
                                        <div className="bg-secondary p-4 rounded-lg">
                                            <div className="flex items-center gap-2 mb-2">
                                                <FileText className="w-5 h-5 text-accent" />
                                                <p className="text-sm text-muted-foreground">Total Pengajuan</p>
                                            </div>
                                            <p className="text-2xl font-bold text-foreground">{laporan.totalPengajuan}</p>
                                        </div>

                                        <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg">
                                            <div className="flex items-center gap-2 mb-2">
                                                <CheckCircle2 className="w-5 h-5 text-green-600" />
                                                <p className="text-sm text-muted-foreground">Diterima</p>
                                            </div>
                                            <p className="text-2xl font-bold text-green-600">{laporan.totalDiterima}</p>
                                        </div>

                                        <div className="bg-red-50 dark:bg-red-950 p-4 rounded-lg">
                                            <div className="flex items-center gap-2 mb-2">
                                                <XCircle className="w-5 h-5 text-red-600" />
                                                <p className="text-sm text-muted-foreground">Ditolak</p>
                                            </div>
                                            <p className="text-2xl font-bold text-red-600">{laporan.totalDitolak}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}
