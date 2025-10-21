"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  PlusCircle,
  Megaphone,
  UserCircle,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import type { AppUser, UserRole } from "@/lib/types";

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
}

const adminNav: NavItem[] = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/users", label: "Users", icon: Users },
];

const brandNav: NavItem[] = [
  { href: "/brand/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/brand/campaigns", label: "Campaigns", icon: Briefcase },
  { href: "/brand/create-campaign", label: "New Campaign", icon: PlusCircle },
  { href: "/brand/influencers", label: "Find Influencers", icon: Search },
  { href: "/brand/campaigns/content-vetting", label: "Content Vetting", icon: Users },
];

const influencerNav: NavItem[] = [
  { href: "/influencer/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/influencer/campaigns", label: "Find Campaigns", icon: Megaphone },
  { href: "/influencer/profile", label: "My Profile", icon: UserCircle },
];

const navItems: Record<UserRole, NavItem[]> = {
  admin: adminNav,
  brand: brandNav,
  influencer: influencerNav,
};

export function MainSidebar({ userRole }: { userRole: UserRole }) {
  const pathname = usePathname();
  const navigation = navItems[userRole] || [];

  return (
    <div className="hidden border-r bg-muted/40 md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Logo />
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  pathname.startsWith(item.href) && "bg-muted text-primary"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
