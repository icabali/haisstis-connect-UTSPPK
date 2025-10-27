const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080/api"

interface ApiResponse<T = unknown> {
  success: boolean
  error?: string
  data?: T
}

export async function apiGet<T = unknown>(endpoint: string): Promise<ApiResponse<T>> {
  try {
    const token = localStorage.getItem("token")
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    })

    let data
    const contentType = response.headers.get("content-type")

    if (contentType?.includes("application/json")) {
      data = await response.json()
    } else {
      const text = await response.text()
      console.log("[v0] Non-JSON response:", text)
      data = { message: text || "Invalid response format" }
    }

    if (!response.ok) {
      return {
        success: false,
        error: data?.message || data?.error || `HTTP ${response.status}`,
      }
    }

    return {
      success: true,
      data: data as T,
    }
  } catch (error) {
    console.log("[v0] API GET error:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "An error occurred",
    }
  }
}

export async function apiPost<T = unknown>(endpoint: string, body: unknown): Promise<ApiResponse<T>> {
  try {
    const token = localStorage.getItem("token")
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    })

    let data
    const contentType = response.headers.get("content-type")

    if (contentType?.includes("application/json")) {
      data = await response.json()
    } else {
      const text = await response.text()
      console.log("[v0] Non-JSON response:", text)
      data = { message: text || "Invalid response format" }
    }

    if (!response.ok) {
      return {
        success: false,
        error: data?.message || data?.error || `HTTP ${response.status}`,
      }
    }

    return {
      success: true,
      data: data as T,
    }
  } catch (error) {
    console.log("[v0] API POST error:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "An error occurred",
    }
  }
}

export async function apiPut<T = unknown>(endpoint: string, body: unknown): Promise<ApiResponse<T>> {
  try {
    const token = localStorage.getItem("token")
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    })

    let data
    const contentType = response.headers.get("content-type")

    if (contentType?.includes("application/json")) {
      data = await response.json()
    } else {
      const text = await response.text()
      console.log("[v0] Non-JSON response:", text)
      data = { message: text || "Invalid response format" }
    }

    if (!response.ok) {
      return {
        success: false,
        error: data?.message || data?.error || `HTTP ${response.status}`,
      }
    }

    return {
      success: true,
      data: data as T,
    }
  } catch (error) {
    console.log("[v0] API PUT error:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "An error occurred",
    }
  }
}
