import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { GamesProvider } from "./context/GameContext";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "TrulyHumble",
  description: "Us, we're truly humble.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <GamesProvider>
          {children}
        </GamesProvider>
      </body>
    </html>
  );
}
