import { ReactNode } from "react";

type Width = "default" | "wide" | "text";

const widths: Record<Width, string> = {
  default: "max-w-6xl",
  wide: "max-w-7xl",
  text: "max-w-3xl",
};

/** The single horizontal rhythm for the site. Every page uses it. */
export function Container({
  children,
  width = "default",
  className = "",
}: {
  children: ReactNode;
  width?: Width;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full ${widths[width]} px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}
