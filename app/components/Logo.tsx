import Image from "next/image";
import { company } from "../site";

/**
 * Wordmark lockup.
 *
 * Blueprint §15.2 standardises the naming: "MetaMersist" everywhere in body
 * copy and navigation; "MetaMersist Technologies Pvt. Ltd." only in the legal
 * line and the policy pages. The previous lockup printed "Technologies" as a
 * second line — removed.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src="/images/logometamersist.svg"
        alt=""
        width={32}
        height={32}
        className="h-8 w-8"
        priority
      />
      <span className="text-base font-semibold tracking-tight text-ink">
        {company.name}
      </span>
    </span>
  );
}
