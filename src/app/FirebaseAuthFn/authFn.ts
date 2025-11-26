import { User, UserCredential } from "firebase/auth";
import { Inputs, LoginInputs } from "../Interfaces/RegisterUser";
import axios from "axios";


// register function
export const handleEmailPassReg = async (
    register: (email: string, password: string) => Promise<UserCredential>,
    update: (name: string) => Promise<void>,
    setuser: (user: User | null) => void,
    dataObj: Inputs): Promise<{ user: User | null, success: boolean }> => {
    try {
        const res = await register(dataObj.email, dataObj.password);

        if (res.user) {
            const user = res.user
            try {
                await update(dataObj.firstName);
                setuser({ ...user, displayName: dataObj.firstName })
                const uid=user.uid
                await axios.post('/api/jwt',{uid})
                return { user: res.user, success: true }
            } catch (error) {
                throw new Error(String(error))
            }
        }
        return { user: null, success: false }
    } catch (error) {
        throw new Error(String(error))
    }
}




// login function
export const handleEmailPassLogIn = async (
    loginFn: (email: string, password: string) => Promise<UserCredential>,
    dataObj: LoginInputs
): Promise<{user:User|null}> => {

    try {
        const result = await loginFn(dataObj.email, dataObj.password);
        if (result.user) {
            const uid=result.user.uid
            await axios.post('/api/jwt',{uid})
            return {user:result.user}
        } else {
            throw new Error("Login Failed")
        }
    } catch (error) {
        throw new Error(String(error)) 
    }
}


export const googleLoginFn = async (
    loginFn: () => Promise<UserCredential>
): Promise<{ user: User | null, success: boolean }> => {

    try {
        const response = await loginFn()
        if (!response.user) {
            throw new Error("Failed to login with google")
        } else {
            const uid=response.user.uid
            await axios.post('/api/jwt',{uid})
            return { user: response.user, success: true }
        }
    } catch (error) {
        throw new Error(String(error))
    }

}
