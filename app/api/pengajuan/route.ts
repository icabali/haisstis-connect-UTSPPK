import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData()
        const pengajuanId = formData.get("pengajuanId")
        const userId = formData.get("userId")
        const files = formData.getAll("files") as File[]

        console.log("[v0] Upload request - pengajuanId:", pengajuanId, "userId:", userId, "files count:", files.length)

        if (!pengajuanId || !userId) {
            return NextResponse.json({ success: false, error: "pengajuanId dan userId diperlukan" }, { status: 400 })
        }

        if (files.length === 0) {
            return NextResponse.json({ success: false, error: "Tidak ada file yang diupload" }, { status: 400 })
        }

        // Validate file types and sizes
        const allowedTypes = ["application/pdf", "image/jpeg", "image/png"]
        const maxSize = 10 * 1024 * 1024 // 10MB

        for (const file of files) {
            if (!allowedTypes.includes(file.type)) {
                return NextResponse.json({ success: false, error: `Tipe file tidak didukung: ${file.type}` }, { status: 400 })
            }

            if (file.size > maxSize) {
                return NextResponse.json({ success: false, error: `File terlalu besar: ${file.name}` }, { status: 400 })
            }
        }

        // TODO: Implement actual file storage (e.g., to Vercel Blob, AWS S3, or local storage)
        // For now, we'll just log the upload
        console.log(
            "[v0] Files would be stored:",
            files.map((f) => ({ name: f.name, size: f.size, type: f.type })),
        )

        // TODO: Save file metadata to database
        // INSERT INTO pengajuan_dokumen (pengajuan_id, user_id, nama_file, file_path, file_size, file_type)
        // VALUES (?, ?, ?, ?, ?, ?)

        return NextResponse.json({
            success: true,
            message: "File berhasil diupload",
            uploadedFiles: files.map((f) => ({ name: f.name, size: f.size })),
        })
    } catch (error) {
        console.error("[v0] Upload error:", error)
        return NextResponse.json({ success: false, error: "Terjadi kesalahan saat upload file" }, { status: 500 })
    }
}
