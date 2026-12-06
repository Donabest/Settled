import { ArrowRight } from "lucide-react";
import CardOne from "./CardOne";
import CardTwo from "./CardTwo";
import Link from "next/link";
import { appUrl } from "../lib/urls";

function Hero() {
  return (
    <header className="max-w-7xl  mx-auto mt-50">
      <div className="text-center space-y-4">
        <h1 className="text-6xl font-nunito font-medium text-center tracking-tight leading-16 md:leading-20 md:text-[6vw]">
          Stop Chasing Clients.<br></br>
          <span className="font-light text-4xl italic md:text-[5vw]">
            Start Getting Paid.
          </span>
        </h1>
        <p className=" mx-auto font-sans text-[12px] text-muted md:w-1/2">
          Settled turns your completed projects into professional invoices,
          Create professional invoices in seconds, share on WhatsApp, and
          confirmed transactions without the stress of chasing anyone down.
        </p>

        <div className="flex flex-col justify-center items-center space-y-4 mt-10 font-monserrat font-medium md:flex-row md:space-x-4 md:space-y-0">
          <a
            href={appUrl("/signup")}
            type="button"
            className="flex justify-center items-center gap-2  bg-black text-white px-6 py-4 rounded-sm hover:bg-black/80  cursor-pointer transition-all duration-250 ease-in-out hover:-translate-y-0.5 "
          >
            Get started free
            <ArrowRight size={15} />
          </a>
          <Link
            href="#HowItWorks"
            type="button"
            className="text-foreground px-8 py-4 border border-border rounded-sm cursor-pointer shadow-2xs transition-all duration-250 ease-in-out hover:shadow-2xl hover:-translate-y-0.5 hover:bg-card "
          >
            See how it works
          </Link>
        </div>
      </div>

      <div className="pointer-events-none absolute left-0 top-[13%] hidden -rotate-6 md:block md:left-0 md:top-[50%] md:-translate-x-7">
        <CardOne />
      </div>

      <div className="pointer-events-none absolute right-0 top-[82%] hidden -rotate-6 md:block md:right-0 md:top-[50%]">
        <CardTwo />
      </div>
    </header>
  );
}

export default Hero;
