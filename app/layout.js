import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import BackgroundManager from "../components/BackgroundManager";

const inter = Inter({ subsets: ["latin"] });
const firaCode = Fira_Code({ subsets: ["latin"], variable: "--font-fira-code" });

export const metadata = {
  title: "Portfolio | Adriano",
  description: "Personal Portfolio of Adriano - Frontend Developer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${firaCode.variable} text-slate-300`}>
        <BackgroundManager />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
