import { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface BentoCardProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  bgColor?: string;
  bgImage?: string;
  href?: string;
  children?: ReactNode;
}

interface BentoGridProps {
  cards: [BentoCardProps, BentoCardProps, BentoCardProps, BentoCardProps];
}

function BentoCard({
  icon,
  title,
  description,
  bgColor = "bg-blue-100",
  bgImage,
  href,
  children,
}: BentoCardProps) {
  const inner = (
    <>
      {bgImage && (
        <div className="absolute inset-0 bg-black/55 transition-colors duration-500 group-hover:bg-black/65" />
      )}

      <div
        className={`relative z-10 p-8 h-full flex flex-col ${bgImage ? "text-white" : ""}`}
      >
        {icon && <div className="mb-4">{icon}</div>}
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        {description && <p className="text-lg opacity-80">{description}</p>}
        {children && <div className="mt-auto">{children}</div>}
        {href && (
          <span className="mt-auto pt-6 inline-flex items-center gap-2 text-base font-medium opacity-90 transition-all duration-300 group-hover:gap-3">
            Learn more
            <ArrowRight className="w-4 h-4" />
          </span>
        )}
      </div>
    </>
  );

  const baseClasses = `rounded-3xl overflow-hidden relative h-full ${bgImage ? "" : bgColor}`;
  const bgStyle = bgImage
    ? {
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : undefined;

  if (href) {
    return (
      <Link
        href={href}
        className={`group block ${baseClasses} transition-transform duration-500 hover:scale-[1.01]`}
        style={bgStyle}
        aria-label={`Learn more about ${title}`}
      >
        {inner}
      </Link>
    );
  }

  return (
    <div className={baseClasses} style={bgStyle}>
      {inner}
    </div>
  );
}

export function BentoGrid({ cards }: BentoGridProps) {
  return (
    <div className="h-auto md:h-[200dvh] max-w-5xl w-full pt-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
        {/* Column 1: 40% / 60% */}
        <div className="flex flex-col gap-6 h-full">
          <div className="min-h-[60vh] md:min-h-0 md:h-[40%]">
            <BentoCard {...cards[0]} />
          </div>
          <div className="min-h-[60vh] md:min-h-0 md:h-[60%]">
            <BentoCard {...cards[1]} />
          </div>
        </div>

        {/* Column 2: 60% / 40% (inverse) */}
        <div className="flex flex-col gap-6 h-full">
          <div className="min-h-[60vh] md:min-h-0 md:h-[60%]">
            <BentoCard {...cards[2]} />
          </div>
          <div className="min-h-[60vh] md:min-h-0 md:h-[40%]">
            <BentoCard {...cards[3]} />
          </div>
        </div>
      </div>
    </div>
  );
}
