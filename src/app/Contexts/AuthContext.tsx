"use client"

import { User, UserCredential } from "firebase/auth";
import { createContext } from "react";

interface AuthContextType{
    user:User | null;
    isLoading:boolean
    googleLogin:()=>Promise<UserCredential>;
    signout:()=>Promise<void>;

    registerUser: (email:string,password:string)=>Promise<UserCredential>;
    updateUser : (name:string)=>Promise<void>;


    userLogIn:(email:string,password:string)=>Promise<UserCredential>
    setUser:(user:User | null )=>void;
}


export const AuthContext=createContext<AuthContextType | null>(null);