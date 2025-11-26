import mysql from 'mysql2/promise' 

export const db=mysql.createPool({

    host:process.env.NEXT_PUBLIC_DB_HOST,
    user:process.env.NEXT_PUBLIC_DB_USER,
    password:process.env.NEXT_PUBLIC_DB_PASSWORD,
    database:process.env.NEXT_PUBLIC_DB_DATABASE

}) 

try {
    const connection= await db.getConnection();
    connection.release()

} catch (error) {
    console.log("Data base connection failed",error)
    process.exit(1)
}