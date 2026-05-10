'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { logoutUser } from "@/app/actions/auth";

interface NavbarClientProps {
  userInitial: string | null;
  userName: string | null;
}

export default function NavbarClient({ userInitial, userName }: NavbarClientProps) {
  const router = useRouter();

  async function handleLogout() {
    await logoutUser();
    router.push('/login');
    router.refresh();
  }

  return (
    <div className="nav-actions">
      {userName ? (
        <>
          <Link href="/profile" className="nav-avatar" title={userName} aria-label="Profile">
            <div className="avatar-circle-sm">{userInitial}</div>
          </Link>
          <button className="btn-primary" onClick={handleLogout}>Sign Out</button>
        </>
      ) : (
        <>
          <Link href="/login" className="btn-secondary nav-signin">Sign In</Link>
          <Link href="/register" className="btn-primary">Sign Up</Link>
        </>
      )}
    </div>
  );
}
