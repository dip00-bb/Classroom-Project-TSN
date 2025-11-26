import { Inputs, IUserInfo } from "@/app/Interfaces/RegisterUser"
import axios from "axios"
import { User } from "firebase/auth"

export const handleSaveUserInDB = (user: User | null, data: Inputs) => {
    if (!user?.uid) {
        throw new Error("User ID Missing")
    } else {
        const userInformation: IUserInfo = {
            firstName: data?.firstName,
            lastName: data?.lastName,
            email: data?.email,
            uid: user.uid
        }
        return axios.post('/api/register-user', { userInformation })
    }

}


export const handleSaveDBAfterGoogleLogin = (user: User | null) => {
    if (!user?.uid) {
        throw new Error("User ID Missing")
    } else {
        const userInformation= {
            firstName: user?.displayName?.split(" ")[0],
            lastName: user?.displayName?.split(" ")[1],
            email: user?.email,
            uid: user.uid
        }
        return axios.post('/api/register-user', { userInformation })
    }
}



