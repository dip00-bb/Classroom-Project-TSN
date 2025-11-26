"use client"

import { handleEmailPassLogIn } from '@/app/FirebaseAuthFn/authFn';
import useAuth from '@/app/Hooks/useAuth';
import { LoginInputs } from '@/app/Interfaces/RegisterUser';
import { errorToast, sucessToast } from '@/app/Utilitis/toastFunction';
import { X } from 'lucide-react';
import Link from 'next/link';
import { useForm, SubmitHandler } from "react-hook-form";



const Login = () => {

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginInputs>();

    const { userLogIn } = useAuth()
    const onSubmit: SubmitHandler<LoginInputs> = async (data) => {
        try {
            const result = await handleEmailPassLogIn(userLogIn, data);
            if(result){
                sucessToast("Welcome Back")
            }
        } catch (error) {
            if (error instanceof Error) {
                errorToast("Something Went Wrong")
            } else {
                errorToast("Something went Wrong");
            }
        }
    };
    return (
        <div className="flex justify-center items-center h-screen">

            {/* Outer Wrapper */}
            <div className="md:w-4xl h-3/5 mx-auto shadow-xl rounded-md p-6 relative flex flex-col justify-center">

                {/* Close button fixed at top-right */}
                <Link href={'/'} className="absolute top-4 right-4">
                    <X className="w-6 h-6" />
                </Link>

                {/* Content (amber div) */}
                <div className="flex flex-col justify-center items-center mt-4 h-3/6">

                    <h1 className="text-center text-2xl md:text-4xl mb-6">
                        Welcome Back
                    </h1>


                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col justify-center items-center gap-3">

                        <input
                            type="email"
                            placeholder="Enter your email"
                            {...register("email", { required: "Email is required" })}
                            className="border p-4 rounded-sm focus:outline-none focus:ring-2 focus:ring-black w-80 md:w-96"
                        />
                        {errors.email && <p className="text-red-600 text-sm">{errors.email.message}</p>}

                        <input
                            type="password"
                            placeholder="Enter your password"
                            {...register("password", { required: "Password is required" })}
                            className="border p-4 rounded-sm focus:outline-none focus:ring-2 focus:ring-black w-80 md:w-96"
                        />
                        {errors.password && <p className="text-red-600 text-sm">{errors.password.message}</p>}

                        <button className="py-3 px-4 bg-black text-white mt-6 w-full cursor-pointer">Login</button>
                    </form>

                    <p className="text-center text-sm md:text-xl mt-6">
                        No Account? <Link href={'/register'} className='underline'>Create One</Link>
                    </p>

                </div>
            </div>
        </div>
    );
};

export default Login;
