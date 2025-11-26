import { NextRequest, NextResponse } from 'next/server'
import { generateJsonWebToken } from '@/app/Utilitis/generateJwtToken'
import { cookies } from 'next/headers'


export async function POST(request: NextRequest) {
    try {
        const  {uid}  = await request.json()
        if (
            !uid
        ) {
            return NextResponse.json({ status: 400, message: "UID is require" })
        }

        const token = generateJsonWebToken(uid)
        const cookiesStore = await cookies()
        cookiesStore.set({
            name: "userToken",
            value: token,
            path: '/',
            httpOnly: true,
            maxAge: 60 * 60 * 24 * 7
        })

        return NextResponse.json({ sucess: true })

    } catch (error) {
        console.log("Something Went Wrong", error)

        return NextResponse.json(
            { success: false, message: "Failed to generate token", status: 500 }
        )
    }
}