import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { AppSidebar } from '@/components/AppSidebar';
import { StarRating } from '@/components/StarRating';
import { SidebarProvider } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useComplaints } from '@/contexts/ComplaintContext';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Send } from 'lucide-react';

const FeedbackPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getComplaintById } = useComplaints();
  const { toast } = useToast();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const complaint = getComplaintById(id || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (rating === 0) {
      toast({
        title: 'Rating Required',
        description: 'Please provide a rating before submitting',
        variant: 'destructive',
      });
      return;
    }

    // Mock feedback submission
    toast({
      title: 'Feedback Submitted',
      description: 'Thank you for your feedback!',
    });

    navigate('/dashboard');
  };

  if (!complaint || complaint.status !== 'resolved') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Cannot Submit Feedback</h1>
          <p className="text-muted-foreground mb-4">This complaint is not yet resolved</p>
          <Button onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <main className="flex-1 p-6">
            <div className="max-w-2xl mx-auto">
              <div className="flex items-center gap-4 mb-6">
                <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                  <ArrowLeft className="h-5 w-5" />
                </Button>
                <div>
                  <h1 className="text-3xl font-bold">Provide Feedback</h1>
                  <p className="text-muted-foreground">Complaint: {complaint.title}</p>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Rate Your Experience</CardTitle>
                  <CardDescription>
                    Help us improve by rating the resolution service
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Service Rating *</label>
                      <div className="flex justify-center p-4">
                        <StarRating
                          rating={rating}
                          onRatingChange={setRating}
                          size="lg"
                        />
                      </div>
                      <p className="text-center text-sm text-muted-foreground">
                        {rating === 0 && 'Click to rate'}
                        {rating === 1 && 'Poor'}
                        {rating === 2 && 'Fair'}
                        {rating === 3 && 'Good'}
                        {rating === 4 && 'Very Good'}
                        {rating === 5 && 'Excellent'}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        Additional Comments (Optional)
                      </label>
                      <Textarea
                        placeholder="Share your experience or suggestions for improvement..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        rows={6}
                      />
                    </div>

                    <Button type="submit" className="w-full">
                      <Send className="h-4 w-4 mr-2" />
                      Submit Feedback
                    </Button>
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

export default FeedbackPage;
