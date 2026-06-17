import RootLayoutClient from "@/components/RootLayoutClient";
import { Providers } from "./Providers";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";

export const metadata = {
  title: "Social Networking Site - Archisha",
  description: "Social networking site by Archisha in NextJs, MERN STACK",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen m-0 bg-[#F5F6FA]" suppressHydrationWarning>
        <NextTopLoader
          color="#8b5cf6"
          showSpinner={false}
        />
        <Providers>
          <RootLayoutClient>{children}</RootLayoutClient>
        </Providers>
      </body>
    </html>
  );
}
