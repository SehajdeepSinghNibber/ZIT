import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "../components/Navbar";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZIT | Your Own Social Media",
  description: "ZIT is a social media application made by Sehajdeep Singh, It's prmary purpose is to allow people to not only chat with each other but also express one's true self without being judged",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", inter.variable)}
      >
        <body className="min-h-full flex flex-col">
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <div className="min-h-screen">
              <Navbar />
              <main className="py-8">
                {/* Container To Center The Content*/}
                <div className="max-w-7xl mx-auto px-4">
                  <div className="grid grid-cols-1 lg: grid-cols-12 gap-6">
                    <div className="hidden lg: block lg: col-span-3">
                      SideBar
                    </div>
                    <div className="lg: col-apan-9">
                      {children}
                    </div>
                  </div>
                </div>
              </main>
            </div>
          </ThemeProvider>
          </body>
      </html>
    </ClerkProvider>
  );
}
