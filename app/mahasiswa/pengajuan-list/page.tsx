"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, CheckCircle2, Clock, XCircle, FileText } from "lucide-react"
import { apiGet } from "@/lib/api"

interface Pengajuan {
    pengajuan_id?: number
    id?: number
    program_id?: number
    programId?: number
    tanggal_pengajuan?: string
    tanggalPengajuan?: string
    keterangan?: string
    status?: "pending" | "diterima" | "ditolak"
    namaProgram?: string
    nama_program?: string
}

export default function PengajuanListPage() {
    const router = useRouter()
    const [user, setUser] = useState<any | null>(null)
    const [pengajuanList, setPengajuanList] = useState<Pengajuan[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        const userStr = localStorage.getItem("user")
        if (!userStr) {
            router.push("/login")
            return
        }

        const userData = JSON.parse(userStr)
        console.log("[v0] User data from localStorage:", userData)
        console.log("[v0] userId value:", userData.userId)
        console.log("[v0] userId type:", typeof userData.userId)
        setUser(userData)
        fetchPengajuan(userData.userId)
    }, [router])

    const fetchPengajuan = async (userId: number) => {
        console.log("[v0] fetchPengajuan called with userId:", userId)
        console.log("[v0] Constructing endpoint: /pengajuan/user/${userId}")
        try {
            const endpoint = `/pengajuan/user/${userId}`
            console.log("[v0] Final endpoint:", endpoint)
            const result = await apiGet<any>(endpoint)
            console.log("[v0] Raw API response:", result)
            console.log("[v0] Response data:", result.data)
            console.log("[v0] Response type:", typeof result.data)

            let data: Pengajuan[] = []

            if (result.success) {
                // Check if data is already an array
                if (Array.isArray(result.data)) {
                    data = result.data
                }
                // Check if data is wrapped in a property
                else if (result.data && typeof result.data === "object") {
                    // Try common wrapper properties
                    if (Array.isArray(result.data.data)) {
                        data = result.data.data
                    } else if (Array.isArray(result.data.pengajuan)) {
                        data = result.data.pengajuan
                    } else if (Array.isArray(result.data.pengajuanList)) {
                        data = result.data.pengajuanList
                    }
                }
            }

            console.log("[v0] Parsed pengajuan list:", data)

            if (data.length > 0 || result.success) {
                setPengajuanList(data)
                setError("")
            } else {
                setError(result.error || "Gagal memuat pengajuan")
            }
        } catch (err) {
            console.error("[v0] Error fetching pengajuan:", err)
            setError("Terjadi kesalahan saat memuat pengajuan")
        } finally {
            setLoading(false)
        }
    }

    const getStatusIcon = (status?: string) => {
        switch (status) {
            case "diterima":
                return <CheckCircle2 className="w-5 h-5 text-green-500" />
            case "ditolak":
                return <XCircle className="w-5 h-5 text-red-500" />
            case "pending":
            default:
                return <Clock className="w-5 h-5 text-yellow-500" />
        }
    }

    const getStatusLabel = (status?: string) => {
        switch (status) {
            case "diterima":
                return "Diterima"
            case "ditolak":
                return "Ditolak"
            case "pending":
            default:
                return "Menunggu"
        }
    }

    const getStatusColor = (status?: string) => {
        switch (status) {
            case "diterima":
                return "bg-green-50 border-green-200"
            case "ditolak":
                return "bg-red-50 border-red-200"
            case "pending":
            default:
                return "bg-yellow-50 border-yellow-200"
        }
    }

    const getFieldValue = (obj: any, ...keys: string[]): any => {
        for (const key of keys) {
            if (obj && obj[key] !== undefined) {
                return obj[key]
            }
        }
        return undefined
    }

    if (!user) return null

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-card border-b border-border shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <Link href="/mahasiswa/dashboard">
                        <Button variant="ghost" className="flex gap-2 mb-4">
                            <ArrowLeft size={18} />
                            Kembali ke Dashboard
                        </Button>
                    </Link>
                    <h1 className="text-2xl font-bold text-foreground">Daftar Pengajuan Saya</h1>
                    <p className="text-muted-foreground">Lihat status pengajuan Anda</p>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {error && (
                    <Card className="border-destructive/30 bg-destructive/10 mb-6">
                        <CardContent className="pt-6">
                            <p className="text-destructive text-sm">{error}</p>
                        </CardContent>
                    </Card>
                )}

                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    </div>
                ) : pengajuanList.length === 0 ? (
                    <Card className="border-border">
                        <CardContent className="pt-12 pb-12 text-center">
                            <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                            <p className="text-muted-foreground mb-4">Anda belum memiliki pengajuan</p>
                            <Link href="/mahasiswa/dashboard">
                                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Buat Pengajuan Baru</Button>
                            </Link>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {pengajuanList.map((pengajuan, idx) => {
                            const id = getFieldValue(pengajuan, "pengajuan_id", "id")
                            const programId = getFieldValue(pengajuan, "program_id", "programId")
                            const tanggal = getFieldValue(pengajuan, "tanggal_pengajuan", "tanggalPengajuan")
                            const status = getFieldValue(pengajuan, "status") || "pending"
                            const keterangan = getFieldValue(pengajuan, "keterangan") || ""
                            const namaProgram = getFieldValue(pengajuan, "nama_program", "namaProgram")

                            return (
                                <Card key={id || idx} className={`border-2 ${getStatusColor(status)}`}>
                                    <CardHeader>
                                        <div className="flex justify-between items-start">
                                            <div className="flex-1">
                                                <CardTitle className="text-lg flex items-center gap-2">
                                                    {getStatusIcon(status)}
                                                    {namaProgram || `Program ${programId}`}
                                                </CardTitle>
                                                <CardDescription>
                                                    Tanggal Pengajuan: {tanggal ? new Date(tanggal).toLocaleDateString("id-ID") : "-"}
                                                </CardDescription>
                                            </div>
                                            <div className="text-right">
                        <span
                            className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                                status === "diterima"
                                    ? "bg-green-100 text-green-800"
                                    : status === "ditolak"
                                        ? "bg-red-100 text-red-800"
                                        : "bg-yellow-100 text-yellow-800"
                            }`}
                        >
                          {getStatusLabel(status)}
                        </span>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-2">
                                            <div>
                                                <p className="text-sm font-medium text-foreground">Alasan Pengajuan:</p>
                                                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{keterangan}</p>
                                            </div>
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
