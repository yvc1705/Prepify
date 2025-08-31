import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

const Header = () => {
  return (
    <nav className="flex w-full items-center justify-between border-t border-b border-neutral-200 px-4 py-4 dark:border-neutral-800">
      <div className="flex items-center gap-2">
        <img src="/logo.svg" alt="logo" width={40} height={40} />
        <h1 className="text-base font-bold md:text-2xl">Prepify</h1>
      </div>
      <Link href={"/dashboard"}>
        <Button>Get Started</Button>
      </Link>
    </nav>
  );
};

export default Header;
