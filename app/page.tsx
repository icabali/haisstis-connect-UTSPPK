"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronDown, CheckCircle2, Users, TrendingUp, Shield } from "lucide-react"
import { useState } from "react"

export default function Home() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  console.log("[v0] Landing page loaded")

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  const faqs = [
    {
      question: "Siapa saja yang bisa mengajukan program bantuan dana?",
      answer:
          "Mahasiswa aktif dari semua program studi yang terdaftar di universitas dapat mengajukan program bantuan dana ini.",
    },
    {
      question: "Berapa jumlah bantuan dana yang bisa diterima?",
      answer:
          "Jumlah bantuan dana bervariasi tergantung kategori dan kebutuhan. Maksimal bantuan adalah Rp 5.000.000 per semester.",
    },
    {
      question: "Berapa lama proses verifikasi pengajuan?",
      answer: "Proses verifikasi biasanya memakan waktu 5-10 hari kerja setelah pengajuan lengkap diterima.",
    },
    {
      question: "Apakah bantuan dana ini harus dikembalikan?",
      answer: "Tidak, bantuan dana ini adalah hibah dan tidak perlu dikembalikan.",
    },
    {
      question: "Kapan bantuan dana akan dicairkan?",
      answer:
          "Bantuan dana akan dicairkan langsung ke rekening mahasiswa dalam waktu 3-5 hari kerja setelah disetujui.",
    },
  ]

  return (
      <div className="min-h-screen bg-background">
        {/* Navigation */}
        <nav className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">HC</span>
              </div>
              <h1 className="text-xl font-bold text-foreground">HAISSTIS Connect</h1>
            </div>
            <div className="flex gap-3">
              <Link href="/login">
                <Button variant="outline" className="border-border bg-transparent">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Register</Button>
              </Link>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-6">
            <h2 className="text-5xl font-bold text-foreground mb-4 text-balance">Program Bantuan Dana Mahasiswa</h2>
            <p className="text-lg text-muted-foreground mb-6 text-balance">
              Platform terpadu untuk pengajuan bantuan finansial dengan proses yang mudah, transparan, dan terpercaya
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Link href="/register">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Daftar & Ajukan Sekarang
                </Button>
              </Link>
              <Button
                  size="lg"
                  variant="outline"
                  onClick={() => scrollToSection("tentang-program")}
                  className="border-border"
              >
                Pelajari Lebih Lanjut
              </Button>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid md:grid-cols-3 gap-3 mb-6">
            <Card className="border-border">
              <CardHeader className="pb-2">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-2">
                  <TrendingUp className="w-5 h-5 text-accent" />
                </div>
                <CardTitle className="text-lg">Proses Mudah</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground">
                  Pengajuan hanya memerlukan beberapa dokumen dan dapat diselesaikan dalam hitungan menit
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader className="pb-2">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-2">
                  <Shield className="w-5 h-5 text-accent" />
                </div>
                <CardTitle className="text-lg">Tracking Real-time</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground">
                  Pantau status pengajuan Anda kapan saja melalui dashboard personal
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader className="pb-2">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-2">
                  <Users className="w-5 h-5 text-accent" />
                </div>
                <CardTitle className="text-lg">Transparan</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground">
                  Semua proses dan kriteria penilaian dijelaskan dengan jelas dan terbuka
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Tentang Program */}
        <section id="tentang-program" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-card border border-border rounded-lg p-4 mb-4">
            <h2 className="text-2xl font-bold text-foreground mb-3">Tentang Program</h2>
            <div className="space-y-2 text-muted-foreground leading-relaxed text-base">
              <p>
                Program Bantuan Dana Mahasiswa adalah inisiatif dari universitas untuk memberikan dukungan finansial
                kepada mahasiswa yang membutuhkan. Program ini dirancang untuk membantu mahasiswa mengatasi kesulitan
                finansial sehingga dapat fokus pada pendidikan mereka.
              </p>
              <p>
                Dengan sistem yang transparan dan proses yang sederhana, mahasiswa dapat dengan mudah mengajukan bantuan
                dan melacak status pengajuan mereka secara real-time melalui platform HAISSTIS Connect.
              </p>
            </div>
          </div>
        </section>

        {/* Syarat dan Ketentuan */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-card border border-border rounded-lg p-4">
            <h2 className="text-2xl font-bold text-foreground mb-3">Syarat dan Ketentuan</h2>
            <div className="space-y-3">
              <div>
                <h3 className="text-base font-semibold text-foreground mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                  Persyaratan Umum
                </h3>
                <ul className="space-y-1 text-sm text-muted-foreground ml-6">
                  <li>Mahasiswa aktif terdaftar di universitas</li>
                  <li>Memiliki IPK minimal 2.5</li>
                  <li>Tidak sedang menerima bantuan dari program lain</li>
                  <li>Memiliki rekening bank aktif atas nama sendiri</li>
                  <li>Melengkapi semua dokumen yang diperlukan</li>
                </ul>
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                  Dokumen yang Diperlukan
                </h3>
                <ul className="space-y-1 text-sm text-muted-foreground ml-6">
                  <li>Kartu Tanda Mahasiswa (KTM)</li>
                  <li>Kartu Identitas (KTP/SIM)</li>
                  <li>Transkrip nilai terbaru</li>
                  <li>Surat keterangan penghasilan orang tua</li>
                  <li>Surat pernyataan kebutuhan finansial</li>
                  <li>Rekening koran 3 bulan terakhir</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Proses Pengajuan */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Proses Pengajuan</h2>
          <div className="grid md:grid-cols-4 gap-2">
            {[
              { step: 1, title: "Daftar", desc: "Buat akun di HAISSTIS Connect" },
              { step: 2, title: "Lengkapi Data", desc: "Isi data pribadi dan akademik" },
              { step: 3, title: "Upload Dokumen", desc: "Unggah dokumen pendukung" },
              { step: 4, title: "Verifikasi", desc: "Tim admin memverifikasi pengajuan" },
            ].map((item) => (
                <div key={item.step} className="relative">
                  <Card className="border-border">
                    <CardContent className="pt-3 text-center">
                      <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">
                        {item.step}
                      </div>
                      <h3 className="font-semibold text-foreground mb-1 text-base">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </CardContent>
                  </Card>
                  {item.step < 4 && (
                      <div className="hidden md:block absolute top-1/2 -right-1 w-3 h-0.5 bg-border transform -translate-y-1/2"></div>
                  )}
                </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Pertanyaan Umum</h2>
          <div className="space-y-2 max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
                <Card
                    key={index}
                    className="cursor-pointer hover:shadow-md transition-shadow border-border"
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                >
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-base text-foreground">{faq.question}</CardTitle>
                      <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform flex-shrink-0 ml-2`} />
                    </div>
                  </CardHeader>
                  {expandedFaq === index && (
                      <CardContent className="pt-0">
                        <p className="text-sm text-muted-foreground">{faq.answer}</p>
                      </CardContent>
                  )}
                </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-gradient-to-r from-primary to-primary/80 rounded-lg shadow-lg p-6 text-center text-primary-foreground">
            <h2 className="text-2xl font-bold mb-2">Siap Mengajukan?</h2>
            <p className="text-base mb-4 opacity-90">Daftar sekarang dan ajukan bantuan dana Anda dalam beberapa menit</p>
            <Link href="/register">
              <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                Mulai Sekarang
              </Button>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-card border-t border-border text-muted-foreground py-6 mt-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm">
            <p>&copy; 2025 HAISSTIS Connect. Semua hak dilindungi.</p>
          </div>
        </footer>
      </div>
  )
}
