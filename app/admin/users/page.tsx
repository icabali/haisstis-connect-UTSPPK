"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Mail, Calendar, Shield, Users } from "lucide-react"
import { apiGet } from "@/lib/api"

interface User {
    userId: number
    nama: string
    email: string
    role: "mahasiswa" | "admin"
    tanggalDaftar: string
}

export default function UsersPage() {
    const router = useRouter()
    const [userList, setUserList] = useState<User[]>([])
    const [loading, setLoading] = useState(true)
    const [filter, setFilter] = useState<"all" | "mahasiswa" | "admin">("all")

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

        fetchUsers()
    }, [router])

    const fetchUsers = async () => {
        setLoading(true)
        // Note: Backend doesn't have a GET /user endpoint for all users
        // This is a placeholder - you may need to add this endpoint to the backend
        const response = await apiGet<User[]>("/user")
        if (response.success && response.data) {
            setUserList(response.data)
        } else {
            // Fallback: show empty state with message
            console.log("[v0] User list endpoint not available")
        }
        setLoading(false)
    }

    const filteredUsers = filter === "all" ? userList : userList.filter((u) => u.role === filter)

    const getRoleColor = (role: string) => {
        return role === "admin" ? "text-purple-600" : "text-blue-600"
    }

    const getRoleBadgeColor = (role: string) => {
        return role === "admin"
            ? "bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200"
            : "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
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
                        <h1 className="text-2xl font-bold text-foreground">Manajemen User</h1>
                        <p className="text-muted-foreground">Kelola akun pengguna sistem</p>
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
                        Semua ({userList.length})
                    </Button>
                    <Button
                        variant={filter === "mahasiswa" ? "default" : "outline"}
                        onClick={() => setFilter("mahasiswa")}
                        className={filter === "mahasiswa" ? "bg-blue-600 text-white" : ""}
                    >
                        Mahasiswa ({userList.filter((u) => u.role === "mahasiswa").length})
                    </Button>
                    <Button
                        variant={filter === "admin" ? "default" : "outline"}
                        onClick={() => setFilter("admin")}
                        className={filter === "admin" ? "bg-purple-600 text-white" : ""}
                    >
                        Admin ({userList.filter((u) => u.role === "admin").length})
                    </Button>
                </div>

                {/* User List */}
                {loading ? (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground">Memuat data...</p>
                    </div>
                ) : userList.length === 0 ? (
                    <Card className="border-border">
                        <CardContent className="py-12 text-center">
                            <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                            <p className="text-muted-foreground mb-2">Belum ada data pengguna</p>
                            <p className="text-sm text-muted-foreground">
                                Catatan: Endpoint untuk mengambil semua user perlu ditambahkan ke backend
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-4">
                        {filteredUsers.map((user) => (
                            <Card key={user.userId} className="border-border hover:shadow-md transition-shadow">
                                <CardContent className="pt-6">
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <h3 className="text-lg font-semibold text-foreground mb-1">{user.nama}</h3>
                                            <div className="space-y-2 text-sm text-muted-foreground">
                                                <div className="flex items-center gap-2">
                                                    <Mail className="w-4 h-4" />
                                                    {user.email}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="w-4 h-4" />
                                                    Terdaftar: {new Date(user.tanggalDaftar).toLocaleDateString("id-ID")}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Shield className={`w-5 h-5 ${getRoleColor(user.role)}`} />
                                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleBadgeColor(user.role)}`}>
                        {user.role === "admin" ? "Admin" : "Mahasiswa"}
                      </span>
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
