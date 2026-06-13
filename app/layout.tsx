import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fitness Dashboard",
  description: "Track your workouts and challenges",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.className} min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300 selection:bg-[#a3e635] selection:text-black`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          storageKey="fittrack-theme"
        >
          <Navigation />
          <main className="md:ml-64 min-h-screen pb-24 md:pb-0 bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
            <div className="w-full h-full">{children}</div>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
