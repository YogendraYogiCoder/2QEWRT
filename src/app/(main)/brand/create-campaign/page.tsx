import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DollarSign, Upload } from "lucide-react";

export default function CreateCampaignPage() {
  return (
    <div className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
      <div className="mx-auto grid max-w-4xl flex-1 auto-rows-max gap-4">
        <div className="flex items-center gap-4">
          <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0 font-headline">
            Create a New Campaign
          </h1>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="grid auto-rows-max items-start gap-4 lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle>Campaign Details</CardTitle>
                <CardDescription>
                  Fill in the essential details for your new campaign.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="title">Campaign Title</Label>
                  <Input id="title" type="text" className="w-full" placeholder="e.g., Summer Fashion Launch" />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your campaign goals, key messages, and what you're looking for in an influencer."
                    className="min-h-32"
                  />
                </div>
                 <div className="grid gap-3">
                  <Label htmlFor="image">Campaign Image</Label>
                  <Input id="image" type="file" className="w-full" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Budget & Deliverables</CardTitle>
                <CardDescription>
                  Define the financial scope and required content.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 md:grid-cols-2">
                <div className="grid gap-3">
                  <Label htmlFor="budget">Total Budget</Label>
                   <div className="relative">
                    <DollarSign className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input id="budget" type="number" placeholder="0.00" className="pl-8" />
                  </div>
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="deliverables">Deliverables</Label>
                  <Textarea
                    id="deliverables"
                    placeholder="List the required content, e.g., 2 Instagram Posts, 1 YouTube video..."
                    className="min-h-24"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Target Audience</CardTitle>
                    <CardDescription>Describe the audience you want to reach.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-3">
                    <div className="grid gap-3">
                        <Label htmlFor="age">Age Range</Label>
                        <Input id="age" placeholder="e.g., 18-25" />
                    </div>
                    <div className="grid gap-3">
                        <Label htmlFor="gender">Gender</Label>
                        <Input id="gender" placeholder="e.g., Female" />
                    </div>
                    <div className="grid gap-3">
                        <Label htmlFor="interests">Interests</Label>
                        <Input id="interests" placeholder="e.g., Fashion, Gaming" />
                    </div>
                </CardContent>
            </Card>

            <div className="flex items-center justify-end gap-2">
              <Button variant="outline">Save as Draft</Button>
              <Button>Publish Campaign</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
