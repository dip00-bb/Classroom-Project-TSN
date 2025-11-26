import { ReactNode } from "react";
import AuthProvider from "../Contexts/AuthProvider";
interface IWraper{
    children:ReactNode
}

export default function AuthProviderWrapper({ children }:IWraper) {
  return <AuthProvider>{children}</AuthProvider>;
}
