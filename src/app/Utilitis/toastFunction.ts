import { showToast } from "nextjs-toast-notify"

export const sucessToast = (message: string): void => {
    showToast.success(message, {
        duration: 5000,
        position: "top-right",
        icon: "",
        sound: true,
    })
}


export const errorToast = (message: string): void => {
    showToast.error(message, {
        duration: 5000,
        position: "top-right",
        icon: "",
        sound: true,
    })
}