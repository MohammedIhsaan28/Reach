'use client';

import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { login } from "@/lib/auth-actions";
interface AuthButtonProps {
    isLoggedIn: boolean;
    className?: string;
    children: React.ReactNode;
}

export default function AuthButton({isLoggedIn, className, children}: AuthButtonProps) {
    const router = useRouter();

    const handleClick = async () => {
        if(isLoggedIn){
            router.push('/trips');
        } else {
            await login();
        }
    }
    return(
        <Button size={'lg'} onClick={handleClick} className={className}>
            {children}
        </Button>
    )
}