import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import NavbarClient from "@/components/NavbarClient";
import { getCurrentUser } from "@/app/actions/auth";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Traveloop - Plan Your Next Trip",
  description: "A dynamic travel planning application. Discover, plan and organize your adventures.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();
  const userInitial = user?.firstName?.[0]?.toUpperCase() ?? user?.email?.[0]?.toUpperCase() ?? null;
  const userName = user ? `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim() : null;

  return (
    <html lang="en" className={`${inter.variable}`}>
      <body>
        <header className="navbar">
          <div className="container navbar-container">
            <Link href="/" className="logo">
              <h2>Traveloop</h2>
            </Link>
            <nav className="nav-links">
              <Link href="/">Home</Link>
              <Link href="/trips">My Trips</Link>
              <Link href="/search">Search</Link>
              <Link href="/community">Community</Link>
              <Link href="/admin">Admin</Link>
            </nav>
            <NavbarClient userInitial={userInitial} userName={userName} />
          </div>
        </header>
        <main>{children}</main>
        <footer className="footer">
          <div className="container footer-inner">
            <span><strong>Traveloop</strong> &copy; {new Date().getFullYear()}</span>
            <div className="footer-links">
              <Link href="/community">Community</Link>
              <Link href="/search">Explore</Link>
              <Link href="/admin">Admin</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
