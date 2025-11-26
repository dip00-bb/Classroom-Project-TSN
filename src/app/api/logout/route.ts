import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {

    try {
        const cookiesStore = await cookies()
        cookiesStore.delete("userToken")
        return NextResponse.json({success:true,status:200})
    } catch {
        return NextResponse.json({status:500})
    }


}