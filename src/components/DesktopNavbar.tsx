import { Bell, Home, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { SignInButton, UserButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import { ModeToggle } from "./ModeToggle";

async function DesktopNavbar() {
  const user = await currentUser();

  const profileSlug =
    user?.username ??
    user?.emailAddresses[0]?.emailAddress.split("@")[0];

  const navLink =
    "inline-flex items-center gap-2 px-3 h-9 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors whitespace-nowrap";

  return (
    <div className="hidden md:flex items-center gap-3">

      {/* Navigation */}
      <nav className="flex items-center gap-1">
        <Link href="/" className={navLink}>
          <Home className="h-4 w-4" />
          Home
        </Link>

        {user && (
          <>
            <Link href="/notifications" className={navLink}>
              <Bell className="h-4 w-4" />
              Notifications
            </Link>

            <Link href={`/profile/${profileSlug}`} className={navLink}>
              <UserRound className="h-4 w-4" />
              Profile
            </Link>
          </>
        )}
      </nav>

      {/* Divider */}
      <div className="h-6 w-px bg-border" />

      {/* Theme */}
      <ModeToggle />

      {/* Authentication */}
      {user ? (
        <UserButton
          appearance={{
            elements: {
              avatarBox: "h-9 w-9",
            },
          }}
        />
      ) : (
        <SignInButton mode="modal">
          <Button size="sm" className="rounded-lg px-5 font-medium">
            Sign In
          </Button>
        </SignInButton>
      )}
    </div>
  );
}

export default DesktopNavbar;