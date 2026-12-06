"use client";
import { useState } from "react";
import { cn } from "../lib/utils";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MobileNavigation from "./MobileNavigation";

const Nav = [
  {
    link: "Home",
    to: "/",
  },
  {
    link: "Features",
    to: "#Features",
  },
  {
    link: "How it works",
    to: "#HowItWorks",
  },
  {
    link: "Pricing",
    to: "#Pricing",
  },
];

const APP_URL = "http://localhost:3000";

function Navbar() {
  const [openNav, setOpenNav] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-main/90 shadow-sm backdrop-blur-xl p-3">
      <div className="flex justify-between items-center py-4 px-5 max-w-7xl mx-auto md:px-8">
        <div className="font-syne font-semibold text-2xl italic tracking-tight text-shadow-lg transition-all duration-200 ease-in-out hover:scale-105">
          <Link href="/">
            Sett<span className="text-[#00C853]">✓</span>ed
          </Link>
        </div>

        <ul className="hidden gap-8 font-monserrat font-medium  md:flex ">
          {Nav.map((navlink) => (
            <li
              key={navlink.to}
              onClick={() => setActiveNav(navlink.link)}
              className={cn(
                activeNav === navlink.link ? "text-foreground" : "text-muted",
                "group relative hover:text-foreground ",
              )}
            >
              <Link href={navlink.to}>{navlink.link}</Link>
              <span
                className={
                  "absolute bottom-0 left-0 h-[1.5px] w-0 bg-primary transition-all duration-300 group-hover:w-full"
                }
              ></span>
            </li>
          ))}
        </ul>

        <div className="hidden gap-3 font-nunito md:flex">
          <Link
            href={`${APP_URL}/login`}
            className="shadow-sm px-6 py-1.5 cursor-pointer rounded-sm "
          >
            Login
          </Link>
          <Link
            href={`${APP_URL}/signup`}
            className="flex items-center gap-2 px-6 py-1.5 bg-primary hover:bg-primary/90 text-white text-sm  cursor-pointer rounded-sm   "
          >
            Get Started
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="flex items-center justify-center gap-4 md:hidden">
          <button
            type="button"
            className="flex items-center gap-2 p-3 bg-primary text-secondary text-sm  cursor-pointer rounded-sm  md:hidden "
          >
            Get Started
            <ArrowRight size={15} />
          </button>
          <button
            title="button"
            className={cn(
              openNav && "open",
              "mt-1 z-30 block md:hidden focus:outline-none hamburger ",
            )}
            onClick={() => setOpenNav((prev) => !prev)}
          >
            <span className="hamburger-top"></span>
            <span className="hamburger-middle"></span>
            <span className="hamburger-bottom"></span>
          </button>
        </div>
      </div>

      {/* Mobile Navbar */}
      <MobileNavigation
        navLinks={Nav}
        open={openNav}
        close={() => setOpenNav(false)}
      />
    </nav>
  );
}

export default Navbar;
