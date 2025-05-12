"use client";

import Link from "next/link";
import style from "./ActiveLink.module.css";
import { usePathname } from "next/navigation";

interface ActiveLinkProps {
  href: string;
  name: string;
}

export const ActiveLink = ({ href, name }: ActiveLinkProps) => {

  usePathname();
  const pathname = usePathname();

  return (
    <Link href={href} className={`${style.link } ${ (pathname === href) ? style["active-link"] : style.link }`}>
      {name}
    </Link>
  );
};
