import { registerQuery } from '@/app/SQL_QUERIES/registerUser'
import { db } from '@/lib/dbConnect'
import { NextRequest, NextResponse } from 'next/server'
import { IUserInfo } from '@/app/Interfaces/RegisterUser'




export async function POST(request: NextRequest) {
    try {
        const { userInformation }: { userInformation: IUserInfo } = await request.json()

        if (
            !userInformation.firstName ||
            !userInformation.lastName ||
            !userInformation.email ||
            !userInformation.uid
        ) {
            return NextResponse.json({ status: 400, message: "All Field are require" })
        }
        const userInfo = [userInformation.uid, userInformation.firstName, userInformation.lastName, userInformation.email]

        const response = await db.execute(registerQuery, userInfo)
        return NextResponse.json({ sucess: true,response:response })

    } catch (error) {
        console.log("Something Went Wrong", error)

        return NextResponse.json(
            { success: false, message: "Failed to save user information", status: 500 }
        )
    }
}