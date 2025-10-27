"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Download, FileText, ImageIcon } from "lucide-react"
import { apiGet } from "@/lib/api"

interface PengajuanDokumen {
    id: number
    pengajuan_id: number
    user_id: number
    nama_file: string
    file_path: string
    file_size: number
    file_type: string
    uploaded_at: string
}

interface PengajuanWithDokumen {
    pengajuan_id: number
    user_id: number
    program_id: number
    tanggal_pengajuan: string
    keterangan: string
    status: string
    dokumen: PengajuanDokumen[]
}

export default function PengajuanDokumenPage() {
    const router = useRouter()
    const [user, setUser] = useState<any | null>(null)
    const [pengajuanList, setPengajuanList] = useState<PengajuanWithDokumen[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [downloadingId, setDownloadingId] = useState<number | null>(null)

    useEffect(() => {
        // Check authentication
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

        setUser(userData)
        fetchPengajuanDokumen()
    }, [router])

    const fetchPengajuanDokumen = async () => {
        try {
            const result = await apiGet<PengajuanWithDokumen[]>("/admin/pengajuan/dokumen")
            console.log("[v0] Pengajuan dokumen response:", result)

            if (result.success && result.data) {
                setPengajuanList(result.data)
            } else {
                setError(result.error || "Gagal memuat dokumen pengajuan")
            }
            setLoading(false)
        } catch (err) {
            console.error("[v0] Error fetching pengajuan dokumen:", err)
            setError("Gagal memuat dokumen pengajuan")
            setLoading(false)
        }
    }

    const getFileIcon = (fileType: string) => {
        if (fileType.includes("pdf")) {
            return <FileText className="w-4 h-4 text-red-500" />
        }
        if (fileType.includes("image")) {
            return <ImageIcon className="w-4 h-4 text-blue-500" />
        }
        return <FileText className="w-4 h-4 text-gray-500" />
    }

    const formatFileSize = (bytes: number) => {
        if (bytes === 0) return "0 Bytes"
        const k = 1024
        const sizes = ["Bytes", "KB", "MB"]
        const i = Math.floor(Math.log(bytes) / Math.log(k))
        return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i]
    }

    const downloadFile = async (filePath: string, fileName: string, docId: number) => {
        try {
            setDownloadingId(docId)
            console.log("[v0] Downloading file:", fileName, "from path:", filePath)

            // Extract filename from path (e.g., "uploads/SKPL-2022.pdf" -> "SKPL-2022.pdf")
            const filename = filePath.split("/").pop() || fileName

            // Fetch the file from the API endpoint
            const response = await fetch(`/api/files/${filename}`)

            if (!response.ok) {
                throw new Error(`Failed to download file: ${response.statusText}`)
            }

            // Create a blob from the response
            const blob = await response.blob()

            // Create a temporary URL for the blob
            const url = window.URL.createObjectURL(blob)

            // Create a temporary anchor element and trigger download
            const link = document.createElement("a")
            link.href = url
            link.download = fileName
            document.body.appendChild(link)
            link.click()

            // Clean up
            document.body.removeChild(link)
            window.URL.revokeObjectURL(url)

            console.log("[v0] File downloaded successfully:", fileName)
        } catch (err) {
            console.error("[v0] Error downloading file:", err)
            alert("Gagal mengunduh file. Silakan coba lagi.")
        } finally {
            setDownloadingId(null)
        }
    }

    if (!user) return null

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-card border-b border-border shadow-sm">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <Link href="/admin/dashboard">
                        <Button variant="ghost" className="flex gap-2 text-foreground hover:bg-secondary mb-4">
                            <ArrowLeft size={18} />
                            Kembali ke Dashboard
                        </Button>
                    </Link>
                    <h1 className="text-2xl font-bold text-foreground">Dokumen Pengajuan</h1>
                    <p className="text-muted-foreground">Lihat dan kelola dokumen yang diupload oleh mahasiswa</p>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    </div>
                ) : error ? (
                    <Card className="border-destructive/30 bg-destructive/5">
                        <CardContent className="pt-6">
                            <p className="text-destructive">{error}</p>
                        </CardContent>
                    </Card>
                ) : pengajuanList.length === 0 ? (
                    <Card className="border-border">
                        <CardContent className="pt-6 text-center">
                            <p className="text-muted-foreground">Belum ada dokumen pengajuan</p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-6">
                        {pengajuanList.map((pengajuan) => (
                            <Card key={pengajuan.pengajuan_id} className="border-border">
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <CardTitle>Pengajuan #{pengajuan.pengajuan_id}</CardTitle>
                                            <CardDescription>
                                                User ID: {pengajuan.user_id} | Program ID: {pengajuan.program_id} | Status: {pengajuan.status}
                                            </CardDescription>
                                        </div>
                                        <span className="text-xs text-muted-foreground">{pengajuan.tanggal_pengajuan}</span>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <p className="text-sm font-medium text-foreground mb-2">Keterangan:</p>
                                        <p className="text-sm text-muted-foreground whitespace-pre-wrap">{pengajuan.keterangan}</p>
                                    </div>

                                    {pengajuan.dokumen.length > 0 && (
                                        <div>
                                            <p className="text-sm font-medium text-foreground mb-3">Dokumen yang Diupload:</p>
                                            <div className="space-y-2">
                                                {pengajuan.dokumen.map((doc) => (
                                                    <div
                                                        key={doc.id}
                                                        className="flex items-center justify-between bg-secondary/50 p-3 rounded-lg"
                                                    >
                                                        <div className="flex items-center gap-3 flex-1 min-w-0">
                                                            {getFileIcon(doc.file_type)}
                                                            <div className="min-w-0 flex-1">
                                                                <p className="text-sm font-medium text-foreground truncate">{doc.nama_file}</p>
                                                                <p className="text-xs text-muted-foreground">
                                                                    {formatFileSize(doc.file_size)} • {new Date(doc.uploaded_at).toLocaleDateString()}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="text-primary hover:bg-primary/10"
                                                            onClick={() => downloadFile(doc.file_path, doc.nama_file, doc.id)}
                                                            disabled={downloadingId === doc.id}
                                                        >
                                                            <Download className="w-4 h-4" />
                                                        </Button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}
