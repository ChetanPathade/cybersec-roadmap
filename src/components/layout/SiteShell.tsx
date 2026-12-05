import { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

/** Header, main landmark and footer in one place so every page agrees. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
