import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { clsx } from "cn";
import { Toaster } from "@/components/ui/toast";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/layout/AppSidebar";
import CustomSidebarToggle from "@/components/layout/CustomSidebarToggle";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Note APP",
  description:
    "Use a cutting-edge AI Technologies as your note taking or study assistant",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={clsx(roboto.variable, "h-full")}>
      <body>
        <TooltipProvider>
          <SidebarProvider>
            <AppSidebar />
            <main className="flex-1 min-w-0 bg-dark">
              <CustomSidebarToggle />
              {children}
            </main>
          </SidebarProvider>
        </TooltipProvider>
        <Toaster />
      </body>
    </html>
  );
}
