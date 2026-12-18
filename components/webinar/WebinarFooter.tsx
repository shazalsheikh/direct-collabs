import Link from "next/link";
import { WEBINAR_PAY } from "@/lib/webinar.config";
import { SITE } from "@/lib/site.config";

/**
 * Shared footer for the webinar funnel (landing + pay page): support number and the policy links.
 * `className` sets the outer spacing (the landing needs extra bottom room for its sticky button).
 */
export function WebinarFooter({ className = "pb-32" }: { className?: string }) {
  return (
    <footer className={`bg-navy px-5 pt-10 text-center text-white ${className}`}>
      <p className="text-[18px] font-bold tracking-[-0.5px] uppercase">Questions? WhatsApp us</p>
      <p className="mt-1 font-sans text-[14px] font-bold tracking-[1px]">{WEBINAR_PAY[0].display}</p>
      <p className="mt-5 space-x-3 text-[14px]">
        <Link href="/privacy" className="hover:text-[#ff7aa8]">
          Privacy Policy
        </Link>
        <span className="text-white/40">|</span>
        <Link href="/terms" className="hover:text-[#ff7aa8]">
          Terms
        </Link>
        <span className="text-white/40">|</span>
        <Link href="/refund-policy" className="hover:text-[#ff7aa8]">
          Refund Policy
        </Link>
      </p>
      <p className="mt-4 text-[12px] text-white/60">
        © 2026 {SITE.name}, {SITE.legal.city}
      </p>
    </footer>
  );
}
