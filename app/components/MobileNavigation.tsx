"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "../lib/type";
import { appUrl } from "../lib/urls";

type props = {
  navLinks: navLinks[];
  open: boolean;
  close: () => void;
};
function MobileNavigation({ open, navLinks, close }: props) {
  return (
    <AnimatePresence>
      {open && (
        <motion.ul
          className="mx-auto max-w-7xl space-y-2 border-border bg-main px-5 py-4 font-monserrat font-medium border-t border-t-border md:hidden"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ x: -50, opacity: 0 }}
        >
          {navLinks.map((navlink, i) => (
            <motion.li
              key={i}
              className="text-[17px] transition-color py-2 px-4 text-muted cursor-pointer rounded-lg  hover:bg-surface hover:text-white"
              whileHover={{
                y: -1.5,
              }}
              transition={{
                type: "spring",
                ease: "easeInOut",
              }}
              onClick={close}
            >
              <Link href={navlink.to}>{navlink.link}</Link>
            </motion.li>
          ))}
          <li className="text-[17px] transition-color py-2 px-4 text-muted cursor-pointer rounded-lg hover:bg-surface hover:text-white" onClick={close}>
            <a href={appUrl("/login")}>Log in</a>
          </li>
        </motion.ul>
      )}
    </AnimatePresence>
  );
}

export default MobileNavigation;
