import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Instagram, Youtube, Twitter } from "lucide-react";
import { mockUsers } from "@/lib/placeholder-data";

const influencer = mockUsers.find(u => u.role === 'influencer');

const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
    return names[0][0] + names[names.length - 1][0];
    }
    return name.substring(0, 2);
}

export default function InfluencerProfilePage() {
  if (!influencer) return null;

  return (
    <div className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
      <div className="mx-auto grid max-w-4xl flex-1 auto-rows-max gap-4">
        <div className="flex items-center gap-4">
          <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0 font-headline">
            My Profile
          </h1>
          <div className="hidden items-center gap-2 md:ml-auto md:flex">
            <Button variant="outline">Discard Changes</Button>
            <Button>Save Profile</Button>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-[1fr_250px] lg:grid-cols-3 lg:gap-8">
          <div className="grid auto-rows-max items-start gap-4 lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Update your public profile details.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input id="displayName" defaultValue={influencer.displayName} />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="bio">Biography</Label>
                  <Textarea id="bio" placeholder="Tell brands a little about yourself and your content." defaultValue="I'm a lifestyle and fashion content creator based in NYC. I love working with sustainable brands!" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Social Presence</CardTitle>
                <CardDescription>Link your social media accounts and follower counts.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="grid gap-3">
                        <Label htmlFor="instagram">Instagram Handle</Label>
                        <div className="relative">
                            <Instagram className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input id="instagram" defaultValue={influencer.socials?.instagram} className="pl-8"/>
                        </div>
                    </div>
                     <div className="grid gap-3">
                        <Label htmlFor="instagram-followers">Instagram Followers</Label>
                        <Input id="instagram-followers" type="number" defaultValue={influencer.followers?.instagram}/>
                    </div>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="grid gap-3">
                        <Label htmlFor="youtube">YouTube Channel ID</Label>
                        <div className="relative">
                            <Youtube className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input id="youtube" defaultValue={influencer.socials?.youtube} className="pl-8"/>
                        </div>
                    </div>
                     <div className="grid gap-3">
                        <Label htmlFor="youtube-followers">YouTube Subscribers</Label>
                        <Input id="youtube-followers" type="number" defaultValue={influencer.followers?.youtube}/>
                    </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
             <Card className="overflow-hidden">
                <CardHeader>
                    <CardTitle>Profile Picture</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-4">
                    <Avatar className="h-32 w-32">
                        <AvatarImage src={influencer.profileImageURL} />
                        <AvatarFallback>{getInitials(influencer.displayName)}</AvatarFallback>
                    </Avatar>
                    <Button variant="outline">Change Picture</Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Audience Demographics</CardTitle>
                    <CardDescription>Help brands understand your followers.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3">
                    <div className="grid gap-2">
                        <Label htmlFor="age-range">Age Range</Label>
                        <Input id="age-range" defaultValue={influencer.audience?.ageRange} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="gender">Gender Split</Label>
                        <Input id="gender" defaultValue={influencer.audience?.gender} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="location">Top Location</Label>
                        <Input id="location" defaultValue={influencer.audience?.location} />
                    </div>
                </CardContent>
            </Card>
          </div>
        </div>
         <div className="flex items-center justify-center gap-2 md:hidden">
            <Button variant="outline">Discard</Button>
            <Button>Save Profile</Button>
          </div>
      </div>
    </div>
  );
}
