import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DollarSign, BarChart, Users, Eye, ThumbsUp, MessageSquare } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { mockCampaigns } from "@/lib/placeholder-data";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function BrandDashboard() {
  const activeCampaigns = mockCampaigns.filter((c) => c.status === "active");
  const totalBudget = mockCampaigns.reduce((sum, c) => sum + c.budget, 0);
  const spentBudget = totalBudget * 0.45; // Mock data

  return (
    <div className="flex flex-col gap-6">
       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold font-headline">Brand Dashboard</h1>
        <Button asChild>
          <Link href="/brand/create-campaign">Create Campaign</Link>
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="animate-in fade-in slide-in-from-bottom-4 duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalBudget.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across all campaigns</p>
          </CardContent>
        </Card>
        <Card className="animate-in fade-in slide-in-from-bottom-4 duration-300 delay-100">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${spentBudget.toLocaleString()}</div>
            <Progress value={(spentBudget / totalBudget) * 100} className="mt-2 h-2" />
          </CardContent>
        </Card>
        <Card className="animate-in fade-in slide-in-from-bottom-4 duration-300 delay-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
            <BarChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeCampaigns.length}</div>
            <p className="text-xs text-muted-foreground">Currently running</p>
          </CardContent>
        </Card>
      </div>
      <Card className="animate-in fade-in slide-in-from-bottom-4 duration-300 delay-300">
        <CardHeader>
          <CardTitle>Active Campaigns Overview</CardTitle>
          <CardDescription>
            A summary of your currently active campaigns and their performance.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Campaign</TableHead>
                  <TableHead>Budget</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Performance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activeCampaigns.map((campaign) => (
                  <TableRow key={campaign.id}>
                    <TableCell className="font-medium">
                      <Link href="#" className="hover:underline">{campaign.title}</Link>
                    </TableCell>
                    <TableCell>${campaign.budget.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        {campaign.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2 sm:gap-4">
                        <div className="flex items-center gap-1">
                          <Eye className="h-4 w-4 text-muted-foreground" /> 
                          <span className="text-sm">1.2M</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <ThumbsUp className="h-4 w-4 text-muted-foreground" /> 
                          <span className="text-sm">85k</span>
                        </div>
                         <div className="flex items-center gap-1">
                          <MessageSquare className="h-4 w-4 text-muted-foreground" /> 
                          <span className="text-sm">5k</span>
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
