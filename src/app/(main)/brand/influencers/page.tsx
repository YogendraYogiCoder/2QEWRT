import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Instagram, Youtube, Twitter, Users } from "lucide-react";
import { mockUsers } from "@/lib/placeholder-data";
import { AppUser } from "@/lib/types";

const influencers = mockUsers.filter(u => u.role === 'influencer');

const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
    return names[0][0] + names[names.length - 1][0];
    }
    return name.substring(0, 2);
}

function formatFollowers(num?: number) {
    if (!num) return 'N/A';
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(0) + 'K';
    return num;
}

export default function FindInfluencersPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold font-headline">Find Influencers</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Filter Influencers</CardTitle>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4">
            <Input placeholder="Search by name..." />
            <Input placeholder="Niche (e.g., Fashion)" />
            <Input placeholder="Follower count (e.g., >100k)" />
            <Input placeholder="Location (e.g., USA)" />
          </div>
        </CardHeader>
      </Card>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {influencers.map((influencer: AppUser) => (
          <Card key={influencer.uid} className="flex flex-col">
            <CardHeader className="items-center text-center">
              <Avatar className="h-24 w-24 mb-2">
                <AvatarImage src={influencer.profileImageURL} />
                <AvatarFallback>{getInitials(influencer.displayName)}</AvatarFallback>
              </Avatar>
              <CardTitle>{influencer.displayName}</CardTitle>
              <div className="flex gap-2 text-muted-foreground">
                {influencer.socials?.instagram && <Instagram className="h-5 w-5" />}
                {influencer.socials?.youtube && <Youtube className="h-5 w-5" />}
                {influencer.socials?.twitter && <Twitter className="h-5 w-5" />}
              </div>
            </CardHeader>
            <CardContent className="flex-grow text-sm">
              <div className="flex justify-around text-center">
                <div>
                  <p className="font-bold text-lg">{formatFollowers(influencer.followers?.instagram)}</p>
                  <p className="text-xs text-muted-foreground">Instagram</p>
                </div>
                <div>
                  <p className="font-bold text-lg">{formatFollowers(influencer.followers?.youtube)}</p>
                  <p className="text-xs text-muted-foreground">YouTube</p>
                </div>
                <div>
                  <p className="font-bold text-lg">{formatFollowers(influencer.followers?.tiktok)}</p>
                  <p className="text-xs text-muted-foreground">TikTok</p>
                </div>
              </div>
              <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                <h4 className="font-semibold flex items-center gap-2 mb-2"><Users className="h-4 w-4" /> Audience</h4>
                <p><strong>Age:</strong> {influencer.audience?.ageRange}</p>
                <p><strong>Gender:</strong> {influencer.audience?.gender}</p>
                <p><strong>Location:</strong> {influencer.audience?.location}</p>
              </div>
            </CardContent>
            <CardFooter className="flex justify-center">
              <Button>Send Proposal</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
