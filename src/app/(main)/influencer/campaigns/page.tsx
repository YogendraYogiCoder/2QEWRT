import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { DollarSign, Search } from "lucide-react";
import { mockCampaigns } from "@/lib/placeholder-data";

export default function InfluencerCampaignsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold font-headline">Find Campaigns</h1>
      </div>
      <Card>
        <CardHeader>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search campaigns by title or brand..." className="pl-8" />
          </div>
        </CardHeader>
      </Card>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockCampaigns.filter(c => c.status === 'active').map((campaign, i) => (
          <Card key={campaign.id} className="flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${i * 100}ms`}}>
            <CardHeader className="p-0">
              {campaign.imageUrl &&
                <div className="relative aspect-video">
                  <Image
                    src={campaign.imageUrl}
                    alt={campaign.title}
                    fill
                    className="rounded-t-lg object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              }
              <div className="p-6">
                <CardTitle>{campaign.title}</CardTitle>
                <CardDescription>{campaign.brandName}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground line-clamp-3">
                {campaign.description}
              </p>
              <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary">
                <DollarSign className="h-4 w-4" />
                <span>Up to ${campaign.budget.toLocaleString()}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {campaign.targetAudience.interests.map(interest => (
                    <Badge key={interest} variant="secondary">{interest}</Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>Apply Now</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
