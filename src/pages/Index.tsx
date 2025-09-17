import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, TrendingUp, FileSpreadsheet, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto p-6">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-6">
            Buyer Leads Manager
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Streamline your real estate business with our comprehensive buyer leads management system. 
            Track, manage, and convert leads efficiently.
          </p>
          <Link to="/buyers">
            <Button size="lg" className="bg-gradient-primary shadow-elegant hover:shadow-glow transition-all duration-300">
              <Users className="h-5 w-5 mr-2" />
              Get Started
            </Button>
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <Card className="shadow-elegant hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Lead Management
              </CardTitle>
              <CardDescription>
                Capture and organize buyer information with detailed forms and validation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Complete buyer profiles</li>
                <li>• Property requirements tracking</li>
                <li>• Budget range management</li>
                <li>• Timeline preferences</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-elegant hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Status Tracking
              </CardTitle>
              <CardDescription>
                Monitor lead progress from initial contact to closure
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Lead status updates</li>
                <li>• Contact history</li>
                <li>• Follow-up reminders</li>
                <li>• Conversion tracking</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-elegant hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileSpreadsheet className="h-5 w-5 text-primary" />
                Data Management
              </CardTitle>
              <CardDescription>
                Import and export leads with powerful filtering and search
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• CSV import/export</li>
                <li>• Advanced filtering</li>
                <li>• Search functionality</li>
                <li>• Data validation</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Stats Section */}
        <Card className="shadow-elegant bg-gradient-primary text-primary-foreground">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-center justify-center">
              <BarChart3 className="h-6 w-6" />
              Ready to Transform Your Lead Management?
            </CardTitle>
            <CardDescription className="text-primary-foreground/80 text-center">
              Join real estate professionals who are already using our system to manage their buyer leads effectively
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
              <div>
                <div className="text-3xl font-bold mb-2">500+</div>
                <div className="text-primary-foreground/80">Leads Managed</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">85%</div>
                <div className="text-primary-foreground/80">Conversion Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">24/7</div>
                <div className="text-primary-foreground/80">Access</div>
              </div>
            </div>
            <Link to="/buyers">
              <Button variant="secondary" size="lg" className="shadow-elegant">
                Start Managing Leads
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Index;
