import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { AppSidebar } from '@/components/AppSidebar';
import { SidebarProvider } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { useComplaints } from '@/contexts/ComplaintContext';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Upload, MapPin } from 'lucide-react';

const SubmitComplaint = () => {
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('road-damage');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [priority, setPriority] = useState('medium');
  const { addComplaint } = useComplaints();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!user) return;

    addComplaint({
      title,
      category,
      description,
      location,
      priority,
      status: 'pending',
      citizenId: user.id,
      citizenName: user.name,
    });

    toast({
      title: 'Complaint Submitted',
      description: 'Your complaint has been registered successfully.',
    });

    navigate('/dashboard');
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <main className="flex-1 p-6">
            <div className="max-w-3xl mx-auto">
              <div className="mb-6">
                <h1 className="text-3xl font-bold">Submit New Complaint</h1>
                <p className="text-muted-foreground">Fill out the form to register your civic complaint</p>
              </div>

              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span>Step {step} of {totalSteps}</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} />
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>
                    {step === 1 && 'Basic Information'}
                    {step === 2 && 'Complaint Details'}
                    {step === 3 && 'Additional Information'}
                  </CardTitle>
                  <CardDescription>
                    {step === 1 && 'Provide basic details about your complaint'}
                    {step === 2 && 'Describe the issue in detail'}
                    {step === 3 && 'Add location and priority information'}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {step === 1 && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="title">Complaint Title *</Label>
                          <Input
                            id="title"
                            placeholder="Brief title for your complaint"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="category">Category *</Label>
                          <Select value={category} onValueChange={(v) => setCategory(v)}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="road-damage">Road Damage</SelectItem>
                              <SelectItem value="water-supply">Water Supply</SelectItem>
                              <SelectItem value="streetlight">Street Light</SelectItem>
                              <SelectItem value="garbage">Garbage Collection</SelectItem>
                              <SelectItem value="drainage">Drainage</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="description">Description *</Label>
                          <Textarea
                            id="description"
                            placeholder="Provide detailed description of the issue"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={6}
                            required
                          />
                          <p className="text-xs text-muted-foreground">
                            Describe the issue clearly with relevant details
                          </p>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="images">Upload Evidence (Optional)</Label>
                          <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                            <Upload className="h-10 w-10 mx-auto mb-2 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">
                              Click to upload images (Max 5MB)
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="location">Location *</Label>
                          <div className="relative">
                            <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="location"
                              placeholder="Street address or landmark"
                              value={location}
                              onChange={(e) => setLocation(e.target.value)}
                              className="pl-10"
                              required
                            />
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Provide accurate location for quick resolution
                          </p>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="priority">Priority Level *</Label>
                          <Select value={priority} onValueChange={(v) => setPriority(v)}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="high">High - Urgent attention needed</SelectItem>
                              <SelectItem value="medium">Medium - Important but not urgent</SelectItem>
                              <SelectItem value="low">Low - Can be addressed later</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}

                    <div className="flex justify-between pt-4">
                      {step > 1 && (
                        <Button type="button" variant="outline" onClick={handleBack}>
                          Back
                        </Button>
                      )}
                      {step < totalSteps ? (
                        <Button type="button" onClick={handleNext} className="ml-auto">
                          Next
                        </Button>
                      ) : (
                        <Button type="submit" className="ml-auto">
                          Submit Complaint
                        </Button>
                      )}
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default SubmitComplaint;
