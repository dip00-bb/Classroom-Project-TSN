import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

export async function proxy(request: NextRequest) {
    const cookiesStore = await cookies()

    const protectedRoute = ["/private"]

    const session = cookiesStore.get("userToken")
    const token = session?.value
    const secret = process.env.NEXT_PUBLIC_JWT_SECRET

    if (protectedRoute.some((path) => request.nextUrl.pathname.startsWith(path))) {
        if (!token) {
            console.log("No token are found")
            return NextResponse.redirect(new URL("/login", request.url))
        }

        try {
            await jwtVerify(token, new TextEncoder().encode(secret))
        } catch {
            return NextResponse.redirect(new URL("/login", request.url));
        }
    }
}



export const config = {
    matcher: "/private"
}


