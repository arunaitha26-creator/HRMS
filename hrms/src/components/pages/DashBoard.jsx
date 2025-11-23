
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { EmployeeList } from '@/components/EmployeeList';
import { EmployeeForm } from '@/components/EmployeeForm';
import { LogOut, Plus, Users, UserCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

const Dashboard = () => {
  const { user, organization, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (user?.orgId) {
      const storedEmployees = JSON.parse(localStorage.getItem('employees') || '[]');
      const orgEmployees = storedEmployees.filter((emp) => emp.orgId === user.orgId);
      setEmployees(orgEmployees);
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleAddEmployee = (employee) => {
    const newEmployee = {
      ...employee,
      id: crypto.randomUUID(),
      orgId: user?.orgId || '',
    };
    
    const storedEmployees = JSON.parse(localStorage.getItem('employees') || '[]');
    storedEmployees.push(newEmployee);
    localStorage.setItem('employees', JSON.stringify(storedEmployees));
    
    setEmployees([...employees, newEmployee]);
    setDialogOpen(false);
  };

  const handleUpdateEmployee = (employee) => {
    if (!editingEmployee) return;

    const updatedEmployee = {
      ...employee,
      id: editingEmployee.id,
      orgId: editingEmployee.orgId,
    };

    const storedEmployees = JSON.parse(localStorage.getItem('employees') || '[]');
    const updatedEmployees = storedEmployees.map((emp) =>
      emp.id === editingEmployee.id ? updatedEmployee : emp
    );
    localStorage.setItem('employees', JSON.stringify(updatedEmployees));

    setEmployees(employees.map((emp) => (emp.id === editingEmployee.id ? updatedEmployee : emp)));
    setDialogOpen(false);
    setEditingEmployee(null);
  };

  const handleDeleteEmployee = (id) => {
    const storedEmployees = JSON.parse(localStorage.getItem('employees') || '[]');
    const updatedEmployees = storedEmployees.filter((emp) => emp.id !== id);
    localStorage.setItem('employees', JSON.stringify(updatedEmployees));
    
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee);
    setDialogOpen(true);
  };

  const handleDialogClose = (open) => {
    setDialogOpen(open);
    if (!open) {
      setEditingEmployee(null);
    }
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card shadow-soft">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">{organization?.name || 'HR Management'}</h1>
              <p className="text-sm text-muted-foreground">Employee Management System</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-muted rounded-lg">
              <UserCircle className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium">{user.name}</span>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Card className="shadow-medium">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle>Employees</CardTitle>
                <CardDescription>Manage your organization's team members</CardDescription>
              </div>
              <Dialog open={dialogOpen} onOpenChange={handleDialogClose}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Employee
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>
                      {editingEmployee ? 'Edit Employee' : 'Add New Employee'}
                    </DialogTitle>
                  </DialogHeader>
                  <EmployeeForm
                    onSubmit={editingEmployee ? handleUpdateEmployee : handleAddEmployee}
                    initialData={editingEmployee || undefined}
                  />
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <EmployeeList
                employees={employees}
                onEdit={handleEditEmployee}
                onDelete={handleDeleteEmployee}
              />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
