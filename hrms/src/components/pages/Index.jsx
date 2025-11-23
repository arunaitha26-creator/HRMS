
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Users, Building2, UserPlus, ArrowRight } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-2xl mb-8 shadow-elevated">
            <Users className="w-10 h-10 text-primary-foreground" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            HR Management System
          </h1>
          
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Streamline your workforce management with our modern, intuitive platform. 
            Manage employees, track performance, and grow your organization effortlessly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <Link to="/register">
              <Button size="lg" className="w-full sm:w-auto shadow-medium hover:shadow-elevated transition-all">
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Sign In
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-20">
            <div className="p-6 bg-card rounded-xl border shadow-soft hover:shadow-medium transition-all">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Organization Management</h3>
              <p className="text-sm text-muted-foreground">
                Create and manage your organization structure with ease
              </p>
            </div>

            <div className="p-6 bg-card rounded-xl border shadow-soft hover:shadow-medium transition-all">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <UserPlus className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Employee Management</h3>
              <p className="text-sm text-muted-foreground">
                Add, update, and manage employee records seamlessly
              </p>
            </div>

            <div className="p-6 bg-card rounded-xl border shadow-soft hover:shadow-medium transition-all">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Team Collaboration</h3>
              <p className="text-sm text-muted-foreground">
                Foster collaboration and track team performance
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
