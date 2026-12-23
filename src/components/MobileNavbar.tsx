
"use client";

import {
  BellIcon,
  HomeIcon,
  LogOutIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
  UserIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { useState } from "react";
import {
  useAuth,
  SignInButton,
  SignOutButton,
} from "@clerk/nextjs";
import { useTheme } from "next-themes";
import Link from "next/link";

function MobileNavbar() {
  const [showMobileMenu, setShowMobileMenu] =
    useState(false);

  const { isSignedIn } = useAuth();
  const { theme, setTheme } = useTheme();

  const navItems = [
    {
      label: "Home",
      href: "/",
      icon: HomeIcon,
    },
    {
      label: "Notifications",
      href: "/notifications",
      icon: BellIcon,
    },
    {
      label: "Profile",
      href: "/profile",
      icon: UserIcon,
    },
  ];

  return (
    <div className="flex items-center gap-2 md:hidden">
      
      {/* Theme Toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="rounded-full"
        onClick={() =>
          setTheme(
            theme === "dark" ? "light" : "dark"
          )
        }
      >
        <SunIcon className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />

        <MoonIcon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />

        <span className="sr-only">
          Toggle theme
        </span>
      </Button>

      {/* Mobile Menu */}
      <Sheet
        open={showMobileMenu}
        onOpenChange={setShowMobileMenu}
      >
        <SheetTrigger>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
          >
            <MenuIcon className="h-5 w-5" />

            <span className="sr-only">
              Open menu
            </span>
          </Button>
        </SheetTrigger>

        <SheetContent
          side="right"
          className="w-70 border-l border-border bg-background px-5 sm:w-[320px]"
        >
          <SheetHeader className="border-b border-border pb-5">
            <SheetTitle className="text-left text-lg font-semibold">
              Menu
            </SheetTitle>
          </SheetHeader>

          <nav className="mt-6 flex flex-col gap-2">
            
            {/* Navigation Links */}
            {navItems
              .filter(
                (item) =>
                  isSignedIn ||
                  item.label === "Home"
              )
              .map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() =>
                      setShowMobileMenu(false)
                    }
                    className="group flex flex-row items-center gap-3 rounded-lg px-3 py-3 text-base font-medium transition-colors hover:bg-accent"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />

                    <span>{item.label}</span>
                  </Link>
                );
              })}

            {/* Authentication */}
            {isSignedIn ? (
              <SignOutButton>
                <button
                  type="button"
                  onClick={() =>
                    setShowMobileMenu(false)
                  }
                  className="flex w-full flex-row items-center gap-3 rounded-lg px-3 py-3 text-left text-base font-medium transition-colors hover:bg-accent"
                >
                  <LogOutIcon className="h-5 w-5 shrink-0 text-muted-foreground" />

                  <span>Logout</span>
                </button>
              </SignOutButton>
            ) : (
              <SignInButton mode="modal">
                <Button className="mt-2 w-full">
                  Sign In
                </Button>
              </SignInButton>
            )}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}

export default MobileNavbar;
