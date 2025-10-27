"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle, CheckCircle2, Loader2, ArrowLeft } from "lucide-react"
import { apiPut } from "@/lib/api"

interface User {
    userId: number
    nama: string
    email: string
    role: string
}

export default function ProfilePage() {
    const router = useRouter()
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(false)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [formData, setFormData] = useState({
        nama: "",
        email: "",
    })

    useEffect(() => {
        const userStr = localStorage.getItem("user")
        if (!userStr) {
            router.push("/login")
            return
        }

        const userData = JSON.parse(userStr)
        setUser(userData)
        setFormData({
            nama: userData.nama,
            email: userData.email,
        })
    }, [router])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")
        setSuccess("")
        setSaving(true)

        if (!user) return

        try {
            const result = await apiPut(`/user/profile/${user.userId}`, formData)

            if (result.success) {
                setSuccess("Profil berhasil diperbarui")
                // Update localStorage
                localStorage.setItem(
                    "user",
                    JSON.stringify({
                        ...user,
                        ...formData,
                    }),
                )
            } else {
                setError(result.error || "Gagal memperbarui profil")
            }
        } catch (err) {
            setError("Terjadi kesalahan")
        } finally {
            setSaving(false)
        }
    }

    if (!user) return null

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-card border-b border-border shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <Link href="/mahasiswa/dashboard">
                        <Button variant="ghost" className="gap-2 text-foreground hover:bg-secondary">
                            <ArrowLeft className="w-4 h-4" />
                            Kembali ke Dashboard
                        </Button>
                    </Link>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Card className="border-border">
                    <CardHeader>
                        <CardTitle>Edit Profil</CardTitle>
                        <CardDescription>Perbarui informasi profil Anda</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {error && (
                                <div className="bg-destructive/10 border border-destructive/30 text-destructive px-4 py-3 rounded-lg flex gap-2 items-start">
                                    <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm">{error}</span>
                                </div>
                            )}

                            {success && (
                                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex gap-2 items-start">
                                    <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm">{success}</span>
                                </div>
                            )}

                            <div className="space-y-2">
                                <Label htmlFor="nama" className="text-foreground">
                                    Nama Lengkap
                                </Label>
                                <Input
                                    id="nama"
                                    name="nama"
                                    value={formData.nama}
                                    onChange={handleChange}
                                    className="border-border bg-input"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-foreground">
                                    Email
                                </Label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="border-border bg-input"
                                />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <Button
                                    type="submit"
                                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                                    disabled={saving}
                                >
                                    {saving ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Menyimpan...
                                        </>
                                    ) : (
                                        "Simpan Perubahan"
                                    )}
                                </Button>
                                <Link href="/mahasiswa/dashboard">
                                    <Button variant="outline" className="border-border text-foreground hover:bg-secondary bg-transparent">
                                        Batal
                                    </Button>
                                </Link>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                {/* Change Password Section */}
                <Card className="border-border mt-6">
                    <CardHeader>
                        <CardTitle>Keamanan</CardTitle>
                        <CardDescription>Kelola keamanan akun Anda</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Link href="/mahasiswa/change-password">
                            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Ubah Password</Button>
                        </Link>
                    </CardContent>
                </Card>
            </main>
        </div>
    )
}
