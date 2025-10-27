"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, AlertCircle, CheckCircle2, Upload, X } from "lucide-react"
import { apiGet, apiPost } from "@/lib/api"

interface Program {
    programId?: number
    program_id?: number
    id?: number
    namaProgram?: string
    nama_program?: string
    deskripsi: string
    periode: string
}

interface FormData {
    alasan: string
    dokumen_pendukung: string
    files: File[]
}

interface PengajuanResponse {
    pengajuanId?: number
    pengajuan_id?: number
    id?: number
    user_id: number
    program_id: number
    tanggal_pengajuan: string
    keterangan: string
    status: string
}

export default function PengajuanPage() {
    const router = useRouter()
    const params = useParams()
    const programId = params.id as string

    const [user, setUser] = useState<any | null>(null)
    const [program, setProgram] = useState<Program | null>(null)
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState("")
    const [success, setSuccess] = useState(false)
    const [formData, setFormData] = useState<FormData>({
        alasan: "",
        dokumen_pendukung: "",
        files: [],
    })

    useEffect(() => {
        // Check authentication
        const userStr = localStorage.getItem("user")
        if (!userStr) {
            router.push("/login")
            return
        }

        const userData = JSON.parse(userStr)
        console.log("[v0] User data from localStorage:", userData)
        setUser(userData)

        if (programId && programId !== "undefined") {
            console.log("[v0] Valid program ID found:", programId)
            const idNum = Number.parseInt(programId)
            if (!isNaN(idNum) && idNum > 0) {
                fetchProgram(idNum)
            } else {
                console.log("[v0] Program ID is not a valid number:", programId)
                setError("Program ID tidak valid")
                setLoading(false)
            }
        } else {
            console.log("[v0] Invalid program ID:", programId)
            setError("Program ID tidak valid")
            setLoading(false)
        }
    }, [programId, router])

    const fetchProgram = async (idNum: number) => {
        try {
            console.log("[v0] Fetching program with ID:", idNum)
            const result = await apiGet<Program>(`/program/${idNum}`)
            console.log("[v0] Program fetch result:", result)

            if (result.success && result.data) {
                setProgram(result.data)
                setError("")
            } else {
                setError(result.error || "Gagal memuat detail program")
            }
        } catch (err) {
            console.error("[v0] Error fetching program:", err)
            setError("Terjadi kesalahan saat memuat program")
        } finally {
            setLoading(false)
        }
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || [])
        setFormData((prev) => ({
            ...prev,
            files: [...prev.files, ...files],
        }))
    }

    const removeFile = (index: number) => {
        setFormData((prev) => ({
            ...prev,
            files: prev.files.filter((_, i) => i !== index),
        }))
    }

    const getUserId = () => {
        if (!user) return null
        return user.userId || user.user_id || user.id
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitting(true)
        setError("")

        try {
            const userId = getUserId()
            console.log("[v0] User ID resolved to:", userId)

            if (!userId) {
                setError("User ID tidak ditemukan. Silakan login kembali.")
                setSubmitting(false)
                return
            }

            const programIdNum = Number.parseInt(programId)
            if (isNaN(programIdNum)) {
                setError("Program ID tidak valid")
                setSubmitting(false)
                return
            }

            let documentList = formData.dokumen_pendukung
            if (formData.files.length > 0) {
                const fileNames = formData.files.map((f) => f.name).join(", ")
                documentList = documentList
                    ? `${documentList}\n\nFile yang diunggah: ${fileNames}`
                    : `File yang diunggah: ${fileNames}`
            }

            const pengajuanData = {
                user: {
                    user_id: userId,
                },
                programBantuan: {
                    program_id: programIdNum,
                },
                keterangan: `Alasan: ${formData.alasan}\n\nDokumen Pendukung: ${documentList}`,
            }

            console.log("[v0] Submitting pengajuan with data:", pengajuanData)
            const result = await apiPost<PengajuanResponse>("/pengajuan", pengajuanData)
            console.log("[v0] Pengajuan submit result:", result)

            if (result.success) {
                const pengajuanId = result.data?.pengajuanId || result.data?.pengajuan_id || result.data?.id
                if (formData.files.length > 0 && pengajuanId) {
                    const formDataFiles = new FormData()
                    formDataFiles.append("pengajuanId", pengajuanId.toString())
                    formDataFiles.append("userId", userId.toString())

                    for (let i = 0; i < formData.files.length; i++) {
                        formDataFiles.append("files", formData.files[i])
                    }

                    try {
                        const uploadResult = await fetch("/api/pengajuan/upload", {
                            method: "POST",
                            body: formDataFiles,
                        })

                        if (!uploadResult.ok) {
                            console.warn("[v0] File upload failed, but pengajuan was created")
                        }
                    } catch (uploadErr) {
                        console.warn("[v0] File upload error:", uploadErr)
                    }
                }

                setSuccess(true)
                setFormData({ alasan: "", dokumen_pendukung: "", files: [] })
                setTimeout(() => {
                    router.push("/mahasiswa/dashboard")
                }, 2000)
            } else {
                setError(result.error || "Gagal mengirim pengajuan")
            }
        } catch (err) {
            console.error("[v0] Error submitting pengajuan:", err)
            setError("Terjadi kesalahan saat mengirim pengajuan")
        } finally {
            setSubmitting(false)
        }
    }

    if (!user) return null

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-card border-b border-border shadow-sm">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <Link href="/mahasiswa/dashboard">
                        <Button variant="ghost" className="flex gap-2 text-foreground hover:bg-secondary mb-4">
                            <ArrowLeft size={18} />
                            Kembali ke Dashboard
                        </Button>
                    </Link>
                    <h1 className="text-2xl font-bold text-foreground">Ajukan Pengajuan</h1>
                    <p className="text-muted-foreground">Isi formulir untuk mengajukan bantuan</p>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    </div>
                ) : error && !success ? (
                    <Card className="border-destructive/30 bg-destructive/5">
                        <CardContent className="pt-6">
                            <div className="flex gap-3 items-start">
                                <AlertCircle className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="font-semibold text-destructive">Error</p>
                                    <p className="text-sm text-destructive/80">{error}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ) : success ? (
                    <Card className="border-green-500/30 bg-green-500/5">
                        <CardContent className="pt-6">
                            <div className="flex gap-3 items-start">
                                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="font-semibold text-green-600">Berhasil!</p>
                                    <p className="text-sm text-green-600/80">
                                        Pengajuan Anda telah dikirim. Anda akan diarahkan ke dashboard...
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Form */}
                        <div className="md:col-span-2">
                            <Card className="border-border">
                                <CardHeader>
                                    <CardTitle>Form Pengajuan</CardTitle>
                                    <CardDescription>Lengkapi formulir di bawah untuk mengajukan bantuan</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        {/* Alasan */}
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">Alasan Pengajuan</label>
                                            <textarea
                                                name="alasan"
                                                value={formData.alasan}
                                                onChange={handleInputChange}
                                                placeholder="Jelaskan alasan Anda mengajukan bantuan ini..."
                                                className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                                                rows={5}
                                                required
                                            />
                                        </div>

                                        {/* Dokumen Pendukung Text */}
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">Daftar Dokumen Pendukung</label>
                                            <textarea
                                                name="dokumen_pendukung"
                                                value={formData.dokumen_pendukung}
                                                onChange={handleInputChange}
                                                placeholder="Sebutkan dokumen pendukung yang Anda sertakan (KTP, Kartu Keluarga, dll)..."
                                                className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                                                rows={3}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">
                                                Upload Dokumen (PDF, JPG, PNG)
                                            </label>
                                            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                                                <input
                                                    type="file"
                                                    id="file-upload"
                                                    multiple
                                                    accept=".pdf,.jpg,.jpeg,.png"
                                                    onChange={handleFileChange}
                                                    className="hidden"
                                                />
                                                <label htmlFor="file-upload" className="cursor-pointer">
                                                    <div className="flex flex-col items-center gap-2">
                                                        <Upload className="w-8 h-8 text-muted-foreground" />
                                                        <p className="text-sm font-medium text-foreground">Klik untuk upload atau drag & drop</p>
                                                        <p className="text-xs text-muted-foreground">PDF, JPG, PNG (Max 10MB per file)</p>
                                                    </div>
                                                </label>
                                            </div>

                                            {formData.files.length > 0 && (
                                                <div className="mt-4 space-y-2">
                                                    <p className="text-sm font-medium text-foreground">File yang diunggah:</p>
                                                    {formData.files.map((file, index) => (
                                                        <div
                                                            key={index}
                                                            className="flex items-center justify-between bg-secondary/50 p-3 rounded-lg"
                                                        >
                                                            <span className="text-sm text-foreground truncate">{file.name}</span>
                                                            <button
                                                                type="button"
                                                                onClick={() => removeFile(index)}
                                                                className="text-destructive hover:text-destructive/80"
                                                            >
                                                                <X className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>

                                        {/* Submit Button */}
                                        <div className="flex gap-3">
                                            <Button
                                                type="submit"
                                                disabled={submitting}
                                                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                                            >
                                                {submitting ? "Mengirim..." : "Kirim Pengajuan"}
                                            </Button>
                                            <Link href="/mahasiswa/dashboard">
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    className="border-border text-foreground hover:bg-secondary bg-transparent"
                                                >
                                                    Batal
                                                </Button>
                                            </Link>
                                        </div>
                                    </form>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Program Info Sidebar */}
                        {program && (
                            <div>
                                <Card className="border-border sticky top-4">
                                    <CardHeader>
                                        <CardTitle className="text-lg">Informasi Program</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div>
                                            <p className="text-sm text-muted-foreground">Nama Program</p>
                                            <p className="font-semibold text-foreground">{program.namaProgram || program.nama_program}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Deskripsi</p>
                                            <p className="text-sm text-foreground">{program.deskripsi}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Periode</p>
                                            <p className="font-semibold text-foreground">{program.periode}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    )
}
