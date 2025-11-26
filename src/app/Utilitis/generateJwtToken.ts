import jwt from 'jsonwebtoken'

export const generateJsonWebToken = (uid: string) => {
    const secretKey = process.env.NEXT_PUBLIC_JWT_SECRET

    if (!secretKey) {
        throw new Error("Secret Key Not Found")
    } else {
        return jwt.sign({ uid:uid }, secretKey, {
            expiresIn: '7d'
            
        })
    }

} 