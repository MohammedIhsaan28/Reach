"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { Github } from "lucide-react";
import { login, logout } from "@/lib/auth-actions";
import { Session } from "next-auth";

export default function Navbar({ session }: { session: Session | null }) {
  return (
    <nav className="container flex items-center justify-between py-4 lg:px-8 px-2 mx-auto ">
      <div className="flex lg:flex-1">
        <Link href={"/"} className="flex items-center gap-1 lg:gap-2 shrink-0 ">
          <Image
            src={"/images/logo.png"}
            alt="Logo"
            width={30}
            height={30}
            className="rounded-full"
          />
          <span className="text-2xl font-bold text-zinc-700 italic hover:text-zinc-900 hover:scale-105">
            Reach
          </span>
        </Link>
      </div>

      <div className="flex lg:justify-center gap-4 lg:gap-12 lg:items-center">
        {
            session && (
                <div className="flex items-center justify-between gap-4 italic ">
                    <Link href={"/trips"} className="relative group text-slate-700 hover:text-black hover:scale-105">
                        <span className="transition-colors duration-300 font-semibold">My Trips</span>
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"/>
                    </Link>
                    <Link href={"/globe"} className="relative group text-slate-700 hover:text-black hover:scale-105">
                        <span className="transition-colors duration-300 font-semibold">Globe</span>
                        <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-black scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"/>
                    </Link>
                </div>
            )
        }
      </div>

      <div className="flex lg:justify-end lg:flex-1">
        {session ? (
            <div>
                <Button className="cursor-pointer hover:scale-105" onClick={logout}>
                    Sign Out{" "}
                </Button>
            </div>

        ): (

            <Button onClick={login} className="cursor-pointer hover:scale-105">
                Sign In <Github className="w-4 h-4 ml-2" />
            </Button>

        )}

      </div>


    </nav>
  );
}
