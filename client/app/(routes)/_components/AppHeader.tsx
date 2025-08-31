import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import React from "react";

const MenuOption = [
  {
    name: "Dashboard",
    path: "/dashboard",
  },
  {
    name: "Upgrade",
    path: "/upgrade",
  },
  {
    name: "How it works",
    path: "/how-it-works",
  },
];

const AppHeader = () => {
  return (
    <nav className="flex w-full items-center justify-between border-t border-b border-neutral-200 px-4 py-4 dark:border-neutral-800">
      <div className="flex items-center gap-2">
        <img src={"/logo.svg"} alt="logo" width={40} height={40} />
        <h1 className="text-base font-bold md:text-2xl">Prepify</h1>
      </div>

      <div>
        <ul className="flex gap-5">
          {MenuOption.map((option, index) => (
            <li
              className="text-lg hover:scale-105 transition-all cursor-pointer-"
              key={option.path}
            >
              {option.name}
            </li>
          ))}
        </ul>
      </div>

      <UserButton />
    </nav>
  );
};

export default AppHeader;
