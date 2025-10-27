"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LogOut, FileText, CheckCircle2, Clock, AlertCircle, Settings } from "lucide-react"
import { apiGet } from "@/lib/api"

interface Program {
    id: number
    nama_program?: string
    namaProgram?: string
    nama?: string
    deskripsi?: string
    jumlahDana?: number
    periode?: string
}

interface Pengajuan {
    pengajuan_id: number
    status: "pending" | "diterima" | "ditolak"
    tanggal_pengajuan: string
}

export default function MahasiswaDashboard() {
    const router = useRouter()
    const [user, setUser] = useState<any | null>(null)
    const [programs, setPrograms] = useState<Program[]>([])
    const [pengajuanStats, setPengajuanStats] = useState({
        total: 0,
        disetujui: 0,
        menunggu: 0,
    })
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        // Check authentication
        const userStr = localStorage.getItem("user")
        if (!userStr) {
            router.push("/login")
            return
        }

        const userData = JSON.parse(userStr)
        setUser(userData)

        // Fetch programs and pengajuan
        fetchPrograms()
        fetchPengajuanStats(userData.userId)
    }, [router])

    const fetchPrograms = async () => {
        try {
            const result = await apiGet<Program[]>("/program")
            console.log("[v0] Programs fetched:", result.data)
            if (result.data && Array.isArray(result.data)) {
                result.data.forEach((p, idx) => {
                    console.log(`[v0] Program ${idx}:`, {
                        keys: Object.keys(p),
                        data: p,
                    })
                })
            }
            if (result.success && result.data) {
                setPrograms(Array.isArray(result.data) ? result.data : [result.data])
            } else {
                setError(result.error || "Gagal memuat program")
            }
        } catch (err) {
            console.error("Error fetching programs:", err)
            setError("Terjadi kesalahan saat memuat program")
        } finally {
            setLoading(false)
        }
    }

    const fetchPengajuanStats = async (userId: number) => {
        try {
            const result = await apiGet<Pengajuan[]>(`/pengajuan/user/${userId}`)
            console.log("[v0] Pengajuan fetched:", result.data)

            if (result.success && Array.isArray(result.data)) {
                const pengajuanList = result.data
                const stats = {
                    total: pengajuanList.length,
                    disetujui: pengajuanList.filter((p) => p.status === "diterima").length,
                    menunggu: pengajuanList.filter((p) => p.status === "pending").length,
                }
                console.log("[v0] Pengajuan stats:", stats)
                setPengajuanStats(stats)
            }
        } catch (err) {
            console.error("Error fetching pengajuan stats:", err)
        }
    }

    const handleLogout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        router.push("/")
    }

    const getProgramId = (program: Program): number | null => {
        const id = program.id
        console.log("[v0] Getting program ID for:", program.nama_program || program.namaProgram || program.nama, "ID:", id)
        return id || null
    }

    if (!user) return null

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-card border-b border-border shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Dashboard Mahasiswa</h1>
                        <p className="text-muted-foreground">Selamat datang, {user.nama}</p>
                    </div>
                    <div className="flex gap-2">
                        <Link href="/mahasiswa/profile">
                            <Button
                                variant="outline"
                                className="flex gap-2 bg-transparent border-border text-foreground hover:bg-secondary"
                            >
                                <Settings size={18} />
                                Profil
                            </Button>
                        </Link>
                        <Button
                            variant="outline"
                            onClick={handleLogout}
                            className="flex gap-2 bg-transparent border-border text-foreground hover:bg-secondary"
                        >
                            <LogOut size={18} />
                            Logout
                        </Button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Quick Stats */}
                <div className="grid md:grid-cols-3 gap-4 mb-8">
                    <Link href="/mahasiswa/pengajuan-list">
                        <Card className="border-border hover:shadow-md transition-shadow cursor-pointer">
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <FileText className="w-5 h-5 text-accent" />
                                    Pengajuan Saya
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl font-bold text-primary">{pengajuanStats.total}</p>
                                <p className="text-muted-foreground text-sm">Total pengajuan</p>
                            </CardContent>
                        </Card>
                    </Link>

                    <Card className="border-border">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5 text-green-500" />
                                Disetujui
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-bold text-green-600">{pengajuanStats.disetujui}</p>
                            <p className="text-muted-foreground text-sm">Pengajuan disetujui</p>
                        </CardContent>
                    </Card>

                    <Card className="border-border">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Clock className="w-5 h-5 text-yellow-500" />
                                Menunggu
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-bold text-yellow-600">{pengajuanStats.menunggu}</p>
                            <p className="text-muted-foreground text-sm">Menunggu verifikasi</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Programs Section */}
                <Card className="border-border">
                    <CardHeader>
                        <CardTitle>Program Bantuan Tersedia</CardTitle>
                        <CardDescription>Pilih program dan ajukan bantuan</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {error && (
                            <div className="bg-destructive/10 border border-destructive/30 text-destructive px-4 py-3 rounded-lg flex gap-2 items-start mb-4">
                                <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                                <span className="text-sm">{error}</span>
                            </div>
                        )}

                        {loading ? (
                            <div className="flex items-center justify-center py-8">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                            </div>
                        ) : programs.length === 0 ? (
                            <p className="text-muted-foreground text-center py-8">Tidak ada program tersedia</p>
                        ) : (
                            <div className="grid md:grid-cols-2 gap-4">
                                {programs.map((program) => {
                                    const programId = getProgramId(program)
                                    return (
                                        <Card key={programId || Math.random()} className="border-border hover:shadow-md transition-shadow">
                                            <CardHeader>
                                                <CardTitle className="text-lg text-foreground">
                                                    {program.nama_program || program.namaProgram || program.nama}
                                                </CardTitle>
                                                <CardDescription>{program.deskripsi}</CardDescription>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-sm text-muted-foreground">Periode: {program.periode}</span>
                                                    {programId ? (
                                                        <Link href={`/mahasiswa/pengajuan/${programId}`}>
                                                            <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                                                                Ajukan
                                                            </Button>
                                                        </Link>
                                                    ) : (
                                                        <Button size="sm" disabled className="opacity-50 cursor-not-allowed">
                                                            ID Tidak Valid
                                                        </Button>
                                                    )}
                                                </div>
                                            </CardContent>
                                        </Card>
                                    )
                                })}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </main>
        </div>
    )
}
