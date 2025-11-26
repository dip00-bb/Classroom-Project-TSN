"use client"


import { X } from 'lucide-react';
import Link from 'next/link';
import { useForm, SubmitHandler } from 'react-hook-form';
import { googleLoginFn, handleEmailPassReg } from '../../FirebaseAuthFn/authFn'
import useAuth from '../../Hooks/useAuth';
import { Inputs } from '../../Interfaces/RegisterUser';
import { handleSaveDBAfterGoogleLogin, handleSaveUserInDB } from './registerFn';
import { errorToast, sucessToast } from '@/app/Utilitis/toastFunction';
import { useRouter } from 'next/navigation';
// import axios from 'axios';






const Register =  () => {


    const { registerUser, updateUser, setUser, googleLogin, signout } = useAuth()
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<Inputs>();

    const router = useRouter()

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        try {
            const result = await handleEmailPassReg(registerUser, updateUser, setUser, data);
            const user = result.user
            if (!result) {
                errorToast("Registration Failed")
            } else {
                sucessToast("Register Successfull")
                router.push('/')
                await handleSaveUserInDB(user, data);
            }
        } catch (error) {
            errorToast("Someting Went Wrong")
            throw new Error(String(error))
        }
    }

    const handleGoogleLogin = async () => {

        try {
            const result = await googleLoginFn(googleLogin);
            const user = result.user
            if (!result) {
                errorToast("Registration Failed")
            } else {
                sucessToast("Register Successfull")
                router.push('/')
                await handleSaveDBAfterGoogleLogin(user)
            }
        } catch (error) {
            errorToast("Someting Went Wrong")
            throw new Error(String(error))
        }

    }


    // const handleLogOut= async()=>{
    //     try {
    //         await signout()
    //         const response =await axios.post("/api/logout")
    //         if(response.data.success===true){
    //             sucessToast("Logout")
    //         }else{
    //             sucessToast("Failed to logout")
    //         }
    //     } catch {
    //         throw new Error ("Logout failed")
    //     }
    // }

    return (
        <div className="flex justify-center items-center h-screen">

            {/* Outer Wrapper */}
            <div className="md:w-4xl h-3/5 mx-auto shadow-xl rounded-md px-6 pb-12 relative flex flex-col justify-center">

                {/* Close Icon - stays fixed at top-right */}
                <button className="absolute top-4 right-4">
                    <X className="w-6 h-6" />

                </button>
                {/* <button onClick={signout} className='bg-black py-3'>Logout</button> */}
                {/* Content */}
                <div className="flex flex-col justify-center items-center mt-4 h-3/6">

                    <h1 className="text-center text-2xl md:text-4xl mb-6">
                        Create Account
                    </h1>

                    {/* Sign-Up Form */}
                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-center gap-3">
                        <input
                            type="text"
                            placeholder="First Name"
                            {...register("firstName", { required: "First name is required" })}
                            className="border p-4 rounded-sm focus:outline-none focus:ring-2 focus:ring-black w-80 md:w-96"
                        />
                        {errors.firstName && <p className="text-red-600 text-sm">{errors.firstName.message}</p>}

                        <input
                            type="text"
                            placeholder="Last Name"
                            {...register("lastName", { required: "Last name is required" })}
                            className="border p-4 rounded-sm focus:outline-none focus:ring-2 focus:ring-black w-80 md:w-96"
                        />
                        {errors.lastName && <p className="text-red-600 text-sm">{errors.lastName.message}</p>}

                        <input
                            type="email"
                            placeholder="Email"
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Enter a valid email",
                                },
                            })}
                            className="border p-4 rounded-sm focus:outline-none focus:ring-2 focus:ring-black w-80 md:w-96"
                        />
                        {errors.email && <p className="text-red-600 text-sm">{errors.email.message}</p>}

                        <input
                            type="password"
                            placeholder="Password"
                            {...register("password", {
                                required: "Password is required",
                                minLength: { value: 8, message: "Password must be at least 8 characters" },
                                pattern: {
                                    value: /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
                                    message: "Password must have 1 uppercase, 1 number & 1 special char",
                                },
                            })}
                            className="border p-4 rounded-sm focus:outline-none focus:ring-2 focus:ring-black w-80 md:w-96"
                        />
                        {errors.password && <p className="text-red-600 text-sm">{errors.password.message}</p>}

                        <button type="submit" className="py-3 px-4 bg-black text-white mt-6 w-full cursor-pointer">
                            Register
                        </button>


                    </form>
                    <p className="text-center text-sm md:text-xl my-6">
                        Already have an account? <Link href={'/login'} className='underline'>Login</Link>
                    </p>
                    <button onClick={handleGoogleLogin} className="flex items-center gap-3 border rounded-full px-6 py-2 shadow-sm hover:bg-gray-100 transition cursor-pointer">
                        <svg className="w-5 h-5" viewBox="0 0 488 512">
                            <path fill="#00000" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.4 64.9C322.7 113.5 288.3 96 248 96c-84.9 0-153.6 68.7-153.6 160S163.1 416 248 416c77.4 0 127-44.4 136.5-106.1H248v-84.1h240z" />
                        </svg>
                        <span className="text-sm md:text-base">Sign in with Google</span>
                    </button>

                </div>
            </div>
        </div>
    );
};

export default Register;
