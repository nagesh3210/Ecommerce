"use client"
import { Poppins } from "next/font/google"
import Link from "next/link"

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { NavbarSidebar } from "./navbar-sidebar";
import { useState } from "react";
import { MenuIcon } from "lucide-react";


const poppins = Poppins({
    subsets: ["latin"],
    weight: ["700"],
});

interface NavBarItemProps{
    href : string;
    children: React.ReactNode;
    isActive?:boolean;
};

const NavbarItem = ({href,children,isActive}:NavBarItemProps)=>
{
    return(
        <Button 
        asChild
        variant="outline" className={cn("bg-transparent hover:bg-transparent rounded-full hover:border-primary border-transparent px-3.5 text-lg",isActive && "bg-black text-white hover:bg-black hover:text-white",

        )} >
           <Link href={href}>
            {children}
            </Link>
        </Button>
    );
};

const navBarItems = [
    {
        href: "/",
        children: "Home",
        isActive: true,
    },
    {
        href: "/about",
        children: "About",
        isActive: false,
    },
      {
        href: "/features",
        children: "Features",
        isActive: false,
    },
      {
        href: "/pricings",
        children: "Pricings",
        isActive: false,
    },
    {
        href: "/contact",
        children: "Contact",
        isActive: false,
    }
]

export const Navbar = () => {
const pathname=usePathname();
const [isSIdebarOpen,setIsSidebarOpen]=useState(false);

    return (
        <nav className="h-20 flex border-b justify-between font-medium bg-white">
            <Link href="/" className="pl-6">
                <span className={cn("text-5xl font-semibold", poppins.className)}>
                    funroad
                </span>
            </Link>
            <NavbarSidebar items={navBarItems} open={isSIdebarOpen} onOpenChange={setIsSidebarOpen}/>

            <div className="items-center gap-4 hidden lg:flex">
                {navBarItems.map((item)=>
                (
                   <NavbarItem key={item.href} href={item.href} isActive={pathname===item.href}>
                    {item.children}
                    </NavbarItem> 
                ))}
            </div>
            <div className="hidden lg:flex">
                <Button
                asChild
                variant="secondary"
                className="boorder-l border-t-0 border-b-0 border-r-0 px-12 h-full rounded-none bg-white hover:bg-pink-400 transition-colors text-lg"
                >
                   <Link href="/sign-in"> Log in</Link>
                   </Button>
                <Button
                asChild
                className="boorder-l border-t-0 border-b-0 border-r-0 px-12 h-full rounded-none bg-black text-white hover:bg-pink-400 hover:text-black transition-colors text-lg ">
                   <Link href="/sign-up"> Start Selling</Link>
                    </Button>
            </div> 
            <div className="flex lg:hidden items-center justify-center">
                <Button variant="ghost" className="size-12 border-transpa bg-white"
                onClick={()=>setIsSidebarOpen(true)}>

                    <MenuIcon />
                </Button>
                </div>
        </nav>
    );
};