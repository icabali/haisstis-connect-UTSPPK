"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LogOut, FileText, CheckCircle2, XCircle, Clock } from "lucide-react"
import { apiGet } from "@/lib/api"

interface User {
  userId: number
  nama: string
  email: string
  role: string
}

interface Stats {
  total: number
  pending: number
  diterima: number
  ditolak: number
}

export default function AdminDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [stats, setStats] = useState<Stats>({ total: 0, pending: 0, diterima: 0, ditolak: 0 })
  const [loading, setLoading] = useState(true)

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
    fetchStats()
  }, [router])

  const fetchStats = async () => {
    try {
      const result = await apiGet<Stats>("/pengajuan/stats")
      if (result.success && result.data) {
        setStats(result.data)
      }
    } catch (err) {
      console.error("Error fetching stats:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/")
  }

  const handleVerifikasi = () => {
    router.push("/admin/verifikasi")
  }

  const handleLaporan = () => {
    router.push("/admin/laporan")
  }

  const handleManajemenUser = () => {
    router.push("/admin/users")
  }

  if (!user) return null

  return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="bg-card border-b border-border shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Dashboard Admin</h1>
              <p className="text-muted-foreground">Selamat datang, {user.nama}</p>
            </div>
            <Button
                variant="outline"
                onClick={handleLogout}
                className="flex gap-2 bg-transparent border-border text-foreground hover:bg-secondary"
            >
              <LogOut size={18} />
              Logout
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="w-5 h-5 text-accent" />
                  Total Pengajuan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-primary">{loading ? "-" : stats.total}</p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Clock className="w-5 h-5 text-yellow-500" />
                  Menunggu Verifikasi
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-yellow-600">{loading ? "-" : stats.pending}</p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  Disetujui
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-green-600">{loading ? "-" : stats.diterima}</p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-red-500" />
                  Ditolak
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-red-600">{loading ? "-" : stats.ditolak}</p>
              </CardContent>
            </Card>
          </div>

          {/* Admin Features */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-border hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle>Verifikasi Pengajuan</CardTitle>
                <CardDescription>Lihat dan verifikasi pengajuan mahasiswa</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                    onClick={handleVerifikasi}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Verifikasi Pengajuan
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle>Laporan</CardTitle>
                <CardDescription>Lihat laporan pengajuan dan bantuan</CardDescription>
              </CardHeader>
              <CardContent>
                <Button onClick={handleLaporan} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Lihat Laporan
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle>Manajemen User</CardTitle>
                <CardDescription>Kelola akun pengguna</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                    onClick={handleManajemenUser}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Kelola User
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
  )
}
