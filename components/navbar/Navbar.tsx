import { IconHome } from "@tabler/icons-react";
import Link from "next/link";
import { ActiveLink } from "../active-link/ActiveLink";


const navItems = [
    { name: "About", href: "/about" },
    { name: "Pricing", href: "/pricing" },
    { name: "Contact", href: "/contact" },
]

export const Navbar = () => {
  return (
    <nav className="flex bg-blue-800 bg-opacity-30 m-2 p-2 rounded">
      <Link href="/" className="text-white mr-2 flex items-center gap-2">
       <IconHome stroke={2} className="inline-block" /><span className="text-white mr-2">Home</span>
      </Link>
      <div className="flex flex-1"></div>
      {
        navItems.map((item)=>(
            <ActiveLink key={item.href} {...item}/>
        ))
      }
    </nav>
  );
};
