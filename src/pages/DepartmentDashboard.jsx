import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { AppSidebar } from '@/components/AppSidebar';
import { StatsCard } from '@/components/StatsCard';
import { SidebarProvider } from '@/components/ui/sidebar';
import { useComplaints } from '@/contexts/ComplaintContext';
import { FileText, Clock, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const DepartmentDashboard = () => {
  const { complaints, updateComplaintStatus } = useComplaints();
  const { toast } = useToast();
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [newStatus, setNewStatus] = useState('in-progress');
  const [updateMessage, setUpdateMessage] = useState('');

  // Filter complaints assigned to department
  const assignedComplaints = complaints.filter(c => c.departmentId);
  const stats = {
    total: assignedComplaints.length,
    inProgress: assignedComplaints.filter(c => c.status === 'in-progress' || c.status === 'assigned').length,
    resolved: assignedComplaints.filter(c => c.status === 'resolved').length,
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    assigned: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    resolved: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  };

  const handleUpdateStatus = () => {
    if (!selectedComplaint || !updateMessage) {
      toast({
        title: 'Error',
        description: 'Please provide an update message',
        variant: 'destructive',
      });
      return;
    }

    updateComplaintStatus(selectedComplaint, newStatus, updateMessage);
    toast({
      title: 'Status Updated',
      description: 'Complaint status has been updated successfully',
    });
    setSelectedComplaint(null);
    setUpdateMessage('');
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <main className="flex-1 p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold">Department Dashboard</h1>
              <p className="text-muted-foreground">Manage your assigned complaints</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <StatsCard
                title="Assigned Complaints"
                value={stats.total}
                icon={FileText}
                variant="default"
              />
              <StatsCard
                title="In Progress"
                value={stats.inProgress}
                icon={Clock}
                variant="default"
              />
              <StatsCard
                title="Resolved"
                value={stats.resolved}
                icon={CheckCircle2}
                variant="success"
              />
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Assigned Complaints</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Officer</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {assignedComplaints.map((complaint) => (
                      <TableRow key={complaint.id}>
                        <TableCell>#{complaint.id}</TableCell>
                        <TableCell className="font-medium">{complaint.title}</TableCell>
                        <TableCell>{complaint.location}</TableCell>
                        <TableCell className="capitalize">{complaint.priority}</TableCell>
                        <TableCell>
                          <Badge className={statusColors[complaint.status]}>
                            {complaint.status.replace('-', ' ')}
                          </Badge>
                        </TableCell>
                        <TableCell>{complaint.assignedOfficer || 'Unassigned'}</TableCell>
                        <TableCell>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setSelectedComplaint(complaint.id)}
                              >
                                Update
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Update Complaint Status</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                  <label className="text-sm font-medium">New Status</label>
                                  <Select value={newStatus} onValueChange={(v) => setNewStatus(v)}>
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="assigned">Assigned</SelectItem>
                                      <SelectItem value="in-progress">In Progress</SelectItem>
                                      <SelectItem value="resolved">Resolved</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div className="space-y-2">
                                  <label className="text-sm font-medium">Update Message</label>
                                  <Textarea
                                    placeholder="Describe the update..."
                                    value={updateMessage}
                                    onChange={(e) => setUpdateMessage(e.target.value)}
                                    rows={4}
                                  />
                                </div>
                                <Button onClick={handleUpdateStatus} className="w-full">
                                  Update Status
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default DepartmentDashboard;
