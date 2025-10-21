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
import { DollarSign, CheckCircle, Clock, BarChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockCampaigns, mockTasks } from "@/lib/placeholder-data";

export default function InfluencerDashboard() {
  const earnings = 7250.50; // Mock data
  const activeCollaborations = 3; // Mock data
  const pendingTasks = mockTasks.filter(t => t.status === 'pending').length;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold font-headline">My Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
        <Card className="animate-in fade-in slide-in-from-bottom-4 duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${earnings.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Lifetime earnings</p>
          </CardContent>
        </Card>
        <Card className="animate-in fade-in slide-in-from-bottom-4 duration-300 delay-100">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Collaborations</CardTitle>
            <BarChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeCollaborations}</div>
            <p className="text-xs text-muted-foreground">Campaigns in progress</p>
          </CardContent>
        </Card>
        <Card className="animate-in fade-in slide-in-from-bottom-4 duration-300 delay-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingTasks}</div>
            <p className="text-xs text-muted-foreground">Tasks awaiting your action</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="animate-in fade-in slide-in-from-bottom-4 duration-300 delay-300">
          <CardHeader>
            <CardTitle>Upcoming Tasks</CardTitle>
            <CardDescription>Your to-do list for current campaigns.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Task</TableHead>
                    <TableHead>Campaign</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockTasks.map(task => (
                    <TableRow key={task.id}>
                      <TableCell className="font-medium">{task.title}</TableCell>
                      <TableCell>{mockCampaigns[0].title}</TableCell>
                      <TableCell>
                        <Badge variant={task.status === 'approved' ? 'default' : 'secondary'} className={
                          task.status === 'approved' ? 'bg-green-500' : 
                          task.status === 'submitted' ? 'bg-blue-500 text-white' : 
                          task.status === 'revision' ? 'bg-yellow-500' : ''
                        }>
                          {task.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {task.status === 'pending' && <Button size="sm">Submit</Button>}
                        {task.status === 'submitted' && <Button size="sm" variant="outline" disabled>Reviewing</Button>}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card className="animate-in fade-in slide-in-from-bottom-4 duration-300 delay-400">
          <CardHeader>
            <CardTitle>Recent Proposals & Invites</CardTitle>
            <CardDescription>Opportunities from brands.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                        <p className="font-medium">Invite: {mockCampaigns[1].title}</p>
                        <p className="text-sm text-muted-foreground">{mockCampaigns[1].brandName}</p>
                    </div>
                    <div className="flex gap-2 self-end sm:self-center">
                        <Button size="sm" variant="outline">Decline</Button>
                        <Button size="sm">Accept</Button>
                    </div>
                </div>
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-medium">Applied: {mockCampaigns[0].title}</p>
                        <p className="text-sm text-muted-foreground">{mockCampaigns[0].brandName}</p>
                    </div>
                    <Badge variant="secondary">Pending</Badge>
                </div>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
