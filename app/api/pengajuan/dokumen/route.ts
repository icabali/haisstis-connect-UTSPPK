import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
    try {
        console.log("[v0] Fetching pengajuan dokumen from database...")

        // TODO: Implement database query to fetch pengajuan with dokumen
        // This should:
        // 1. Query the pengajuan table
        // 2. Join with pengajuan_dokumen table to get all documents
        // 3. Return the combined data

        // For now, return empty array
        return NextResponse.json({
            success: true,
            data: [],
        })
    } catch (error) {
        console.error("[v0] Error fetching pengajuan dokumen:", error)
        return NextResponse.json({ success: false, error: "Failed to fetch pengajuan dokumen" }, { status: 500 })
    }
}
