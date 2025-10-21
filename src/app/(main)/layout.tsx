
"use client";

import { MainSidebar } from "@/components/shared/main-sidebar";
import { UserNav } from "@/components/shared/user-nav";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { Logo } from "@/components/logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { UserRole } from "@/lib/types";
import { useEffect, useState } from "react";

const navItems: Record<UserRole, { href: string; label: string; icon: React.ElementType }[]> = {
  admin: [
    { href: "/admin/dashboard", label: "Dashboard", icon: require("lucide-react").LayoutDashboard },
    { href: "/admin/users", label: "Users", icon: require("lucide-react").Users },
  ],
  brand: [
    { href: "/brand/dashboard", label: "Dashboard", icon: require("lucide-react").LayoutDashboard },
    { href: "/brand/campaigns", label: "Campaigns", icon: require("lucide-react").Briefcase },
    { href: "/brand/create-campaign", label: "New Campaign", icon: require("lucide-react").PlusCircle },
    { href: "/brand/influencers", label: "Find Influencers", icon: require("lucide-react").Search },
    { href: "/brand/campaigns/content-vetting", label: "Content Vetting", icon: require("lucide-react").Users },
  ],
  influencer: [
    { href: "/influencer/dashboard", label: "Dashboard", icon: require("lucide-react").LayoutDashboard },
    { href: "/influencer/campaigns", label: "Find Campaigns", icon: require("lucide-react").Megaphone },
    { href: "/influencer/profile", label: "My Profile", icon: require("lucide-react").UserCircle },
  ],
};

function getCookie(name: string): string | undefined {
    if (typeof document === 'undefined') return undefined;
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(';').shift();
}


export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [userRole, setUserRole] = useState<UserRole>('brand');

  useEffect(() => {
    const roleFromCookie = getCookie("auth_role") as UserRole;
    const roleFromPath = pathname.split('/')[1] as UserRole;

    if (roleFromCookie && ['admin', 'brand', 'influencer'].includes(roleFromCookie)) {
        setUserRole(roleFromCookie);
    } else if (['admin', 'brand', 'influencer'].includes(roleFromPath)) {
        setUserRole(roleFromPath);
    }
  }, [pathname]);

  const navigation = navItems[userRole] || [];

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <MainSidebar userRole={userRole} />
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
              <nav className="grid gap-2 text-lg font-medium">
                <div className="mb-4">
                  <Logo />
                </div>
                {navigation.map(item => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground"
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
          <div className="w-full flex-1">
            {/* Can add a global search here if needed */}
          </div>
          <UserNav />
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
