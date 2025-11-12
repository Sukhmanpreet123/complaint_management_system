import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { AppSidebar } from '@/components/AppSidebar';
import { ComplaintTimeline } from '@/components/ComplaintTimeline';
import { SidebarProvider } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useComplaints } from '@/contexts/ComplaintContext';
import { ArrowLeft, MapPin, Calendar, User, Building2, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

const ComplaintDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getComplaintById } = useComplaints();
  const { toast } = useToast();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch complaint details from backend
  useEffect(() => {
    const fetchComplaint = async () => {
      try {
        const data = await getComplaintById(id);
        if (data) {
          setComplaint(data);
        } else {
          toast({
            title: 'Complaint Not Found',
            description: 'The complaint does not exist or you do not have access.',
            variant: 'destructive',
          });
          navigate('/dashboard');
        }
      } catch (error) {
        toast({
          title: 'Error Fetching Complaint',
          description: 'Unable to load complaint details.',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchComplaint();
  }, [id, getComplaintById, toast, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted-foreground">
        Loading complaint details...
      </div>
    );
  }

  if (!complaint) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Complaint Not Found</h1>
          <Button onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
        </div>
      </div>
    );
  }

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    assigned: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    resolved: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  };

  const priorityColors = {
    high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    medium: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
    low: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300',
  };

  const categoryLabels = {
    'road-damage': 'Road Damage',
    'water-supply': 'Water Supply',
    'streetlight': 'Street Light',
    'garbage': 'Garbage',
    'drainage': 'Drainage',
    'other': 'Other',
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <main className="flex-1 p-6 space-y-6">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-3xl font-bold">Complaint Details</h1>
                <p className="text-muted-foreground">Complaint ID: #{complaint.id}</p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="md:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-2xl mb-2">{complaint.title}</CardTitle>
                        <div className="flex flex-wrap gap-2">
                          <Badge className={statusColors[complaint.status]}>
                            {complaint.status?.replace('-', ' ').toUpperCase()}
                          </Badge>
                          <Badge className={priorityColors[complaint.priority]}>
                            <AlertCircle className="h-3 w-3 mr-1" />
                            {complaint.priority?.toUpperCase()} PRIORITY
                          </Badge>
                          <Badge variant="outline">
                            {categoryLabels[complaint.category] || 'Other'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">Description</h3>
                      <p className="text-muted-foreground">{complaint.description}</p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">Location</p>
                          <p className="text-sm text-muted-foreground">{complaint.location}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">Submitted On</p>
                          <p className="text-sm text-muted-foreground">
                            {format(new Date(complaint.created_at), 'MMM dd, yyyy')}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {complaint.updates && complaint.updates.length > 0 && (
                  <ComplaintTimeline updates={complaint.updates} />
                )}
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Complaint Info</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <p className="text-sm font-medium">Citizen</p>
                      </div>
                      <p className="text-sm text-muted-foreground pl-6">{complaint.citizen_name}</p>
                    </div>

                    {complaint.department_name && (
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Building2 className="h-4 w-4 text-muted-foreground" />
                          <p className="text-sm font-medium">Assigned Department</p>
                        </div>
                        <p className="text-sm text-muted-foreground pl-6">{complaint.department_name}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {complaint.status === 'resolved' && (
                  <Card>
                    <CardContent className="pt-6">
                      <Button
                        className="w-full"
                        onClick={() => navigate(`/feedback/${complaint.id}`)}
                      >
                        Provide Feedback
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default ComplaintDetails;
