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
import { apiPost } from "@/lib/api"

interface User {
    userId: number
    nama: string
    email: string
    role: string
}

export default function ChangePasswordPage() {
    const router = useRouter()
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [formData, setFormData] = useState({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
    })

    useEffect(() => {
        const userStr = localStorage.getItem("user")
        if (!userStr) {
            router.push("/login")
            return
        }

        const userData = JSON.parse(userStr)
        setUser(userData)
    }, [router])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const validateForm = () => {
        if (!formData.oldPassword || !formData.newPassword || !formData.confirmPassword) {
            setError("Semua field harus diisi")
            return false
        }
        if (formData.newPassword !== formData.confirmPassword) {
            setError("Password baru tidak cocok")
            return false
        }
        if (formData.newPassword.length < 6) {
            setError("Password minimal 6 karakter")
            return false
        }
        if (formData.oldPassword === formData.newPassword) {
            setError("Password baru harus berbeda dengan password lama")
            return false
        }
        return true
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")
        setSuccess("")

        if (!validateForm()) return

        setLoading(true)

        if (!user) return

        try {
            const result = await apiPost(`/user/change-password/${user.userId}`, {
                oldPassword: formData.oldPassword,
                newPassword: formData.newPassword,
            })

            if (result.success) {
                setSuccess("Password berhasil diubah")
                setFormData({
                    oldPassword: "",
                    newPassword: "",
                    confirmPassword: "",
                })
                setTimeout(() => {
                    router.push("/mahasiswa/profile")
                }, 2000)
            } else {
                setError(result.error || "Gagal mengubah password")
            }
        } catch (err) {
            setError("Terjadi kesalahan")
        } finally {
            setLoading(false)
        }
    }

    if (!user) return null

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-card border-b border-border shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <Link href="/mahasiswa/profile">
                        <Button variant="ghost" className="gap-2 text-foreground hover:bg-secondary">
                            <ArrowLeft className="w-4 h-4" />
                            Kembali ke Profil
                        </Button>
                    </Link>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Card className="border-border">
                    <CardHeader>
                        <CardTitle>Ubah Password</CardTitle>
                        <CardDescription>Perbarui password akun Anda</CardDescription>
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
                                <Label htmlFor="oldPassword" className="text-foreground">
                                    Password Lama
                                </Label>
                                <Input
                                    id="oldPassword"
                                    name="oldPassword"
                                    type="password"
                                    placeholder="••••••••"
                                    value={formData.oldPassword}
                                    onChange={handleChange}
                                    className="border-border bg-input"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="newPassword" className="text-foreground">
                                    Password Baru
                                </Label>
                                <Input
                                    id="newPassword"
                                    name="newPassword"
                                    type="password"
                                    placeholder="••••••••"
                                    value={formData.newPassword}
                                    onChange={handleChange}
                                    className="border-border bg-input"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword" className="text-foreground">
                                    Konfirmasi Password Baru
                                </Label>
                                <Input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type="password"
                                    placeholder="••••••••"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    className="border-border bg-input"
                                />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <Button
                                    type="submit"
                                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Mengubah...
                                        </>
                                    ) : (
                                        "Ubah Password"
                                    )}
                                </Button>
                                <Link href="/mahasiswa/profile">
                                    <Button variant="outline" className="border-border text-foreground hover:bg-secondary bg-transparent">
                                        Batal
                                    </Button>
                                </Link>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </main>
        </div>
    )
}
