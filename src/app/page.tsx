
"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Briefcase, Megaphone } from "lucide-react";
import Link from "next/link";

// A simple function to set a cookie for role-playing.
function setCookie(name: string, value: string, days: number) {
  let expires = "";
  if (days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    expires = "; expires=" + date.toUTCString();
  }
  if (typeof document !== 'undefined') {
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
  }
}

export default function RoleSelectionPage() {
  const router = useRouter();

  const handleRoleClick = (role: 'admin' | 'brand' | 'influencer') => {
     setCookie("auth_role", role, 1);
     router.refresh();
  };


  return (
    <div className="flex items-center justify-center min-h-screen bg-muted/40">
      <div className="w-full max-w-4xl mx-auto p-4 md:p-8">
        <div className="flex justify-center mb-8">
          <Logo />
        </div>
        <Card className="text-center animate-in fade-in-50 duration-500">
            <CardHeader>
                <CardTitle className="text-3xl font-headline">Welcome to AdSphere</CardTitle>
                <CardDescription className="text-lg">Select a role to explore the platform.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-6 p-6">
                <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="items-center">
                        <div className="p-4 bg-primary/10 rounded-full">
                           <Shield className="h-8 w-8 text-primary" />
                        </div>
                        <CardTitle>Admin</CardTitle>
                        <CardDescription>Manage users and oversee the platform.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button className="w-full" asChild onClick={() => handleRoleClick('admin')}>
                           <Link href="/admin/dashboard">View as Admin</Link>
                        </Button>
                    </CardContent>
                </Card>
                 <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="items-center">
                        <div className="p-4 bg-primary/10 rounded-full">
                           <Briefcase className="h-8 w-8 text-primary" />
                        </div>
                        <CardTitle>Brand</CardTitle>
                        <CardDescription>Create campaigns and find influencers.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button className="w-full" asChild onClick={() => handleRoleClick('brand')}>
                            <Link href="/brand/dashboard">View as Brand</Link>
                        </Button>
                    </CardContent>
                </Card>
                 <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="items-center">
                        <div className="p-4 bg-primary/10 rounded-full">
                           <Megaphone className="h-8 w-8 text-primary" />
                        </div>
                        <CardTitle>Influencer</CardTitle>
                        <CardDescription>Find campaigns and collaborate with brands.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button className="w-full" asChild onClick={() => handleRoleClick('influencer')}>
                           <Link href="/influencer/dashboard">View as Influencer</Link>
                        </Button>
                    </CardContent>
                </Card>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
