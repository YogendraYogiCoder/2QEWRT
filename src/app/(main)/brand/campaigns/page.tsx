import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { PlusCircle } from "lucide-react";
import { mockCampaigns } from "@/lib/placeholder-data";

export default function BrandCampaignsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold font-headline">My Campaigns</h1>
        <Button asChild>
          <Link href="/brand/create-campaign">
            <PlusCircle className="mr-2 h-4 w-4" /> Create New Campaign
          </Link>
        </Button>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {mockCampaigns.map((campaign, i) => (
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
              <div className="mt-4">
                <p className="text-sm font-medium">Budget: ${campaign.budget.toLocaleString()}</p>
                <Progress value={65} className="mt-1 h-2" />
                <p className="text-xs text-muted-foreground mt-1">65% of budget spent</p>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
              <Badge variant={campaign.status === "active" ? "default" : "outline"} className={
                campaign.status === 'active' ? 'bg-green-600 text-white' : ''
              }>
                {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
              </Badge>
              <Button asChild variant="secondary">
                <Link href="#">View Details</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
