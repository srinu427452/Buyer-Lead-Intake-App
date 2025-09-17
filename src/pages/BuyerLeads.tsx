import { useState } from "react";
import { Button } from "@/components/ui/button";
import { BuyerForm } from "@/components/BuyerForm";
import { BuyerList } from "@/components/BuyerList";
import { Buyer, BuyerFormData } from "@/types/buyer";
import { useToast } from "@/hooks/use-toast";
import { Plus, ArrowLeft, Users } from "lucide-react";

// Mock data for demonstration
const mockBuyers: Buyer[] = [
  {
    id: "1",
    fullName: "Rajesh Kumar",
    phone: "9876543210",
    email: "rajesh@email.com",
    city: "Mumbai",
    propertyType: "apartment",
    bhk: "2BHK",
    budgetMin: 5000000,
    budgetMax: 7000000,
    timeline: "immediate",
    status: "new",
    notes: "Looking for apartment near Bandra",
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-15T10:30:00Z",
    ownerId: "user1"
  },
  {
    id: "2", 
    fullName: "Priya Sharma",
    phone: "9123456789",
    email: "priya.sharma@email.com",
    city: "Delhi",
    propertyType: "villa",
    bhk: "4BHK",
    budgetMin: 15000000,
    budgetMax: 20000000,
    timeline: "3-6months",
    status: "contacted",
    notes: "Interested in Gurgaon area",
    createdAt: "2024-01-14T14:20:00Z",
    updatedAt: "2024-01-16T09:15:00Z",
    ownerId: "user1"
  },
  {
    id: "3",
    fullName: "Amit Patel",
    phone: "9988776655",
    city: "Bangalore",
    propertyType: "plot",
    budgetMin: 2000000,
    budgetMax: 3000000,
    timeline: "6-12months",
    status: "interested",
    notes: "Looking for residential plot",
    createdAt: "2024-01-13T16:45:00Z",
    updatedAt: "2024-01-17T11:30:00Z",
    ownerId: "user1"
  }
];

type ViewMode = 'list' | 'create' | 'edit';

export default function BuyerLeads() {
  const { toast } = useToast();
  const [buyers, setBuyers] = useState<Buyer[]>(mockBuyers);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [editingBuyer, setEditingBuyer] = useState<Buyer | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCreateBuyer = async (data: BuyerFormData) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newBuyer: Buyer = {
        id: Date.now().toString(),
        ...data,
        budgetMin: parseFloat(data.budgetMin),
        budgetMax: parseFloat(data.budgetMax),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        ownerId: "current-user"
      };
      
      setBuyers(prev => [newBuyer, ...prev]);
      setViewMode('list');
      
      toast({
        title: "Success!",
        description: "Buyer lead created successfully",
        variant: "default"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create buyer lead",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditBuyer = async (data: BuyerFormData) => {
    if (!editingBuyer) return;
    
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const updatedBuyer: Buyer = {
        ...editingBuyer,
        ...data,
        budgetMin: parseFloat(data.budgetMin),
        budgetMax: parseFloat(data.budgetMax),
        updatedAt: new Date().toISOString()
      };
      
      setBuyers(prev => prev.map(buyer => 
        buyer.id === editingBuyer.id ? updatedBuyer : buyer
      ));
      
      setViewMode('list');
      setEditingBuyer(null);
      
      toast({
        title: "Success!",
        description: "Buyer lead updated successfully",
        variant: "default"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update buyer lead",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (buyer: Buyer) => {
    setEditingBuyer(buyer);
    setViewMode('edit');
  };

  const handleView = (buyer: Buyer) => {
    // For now, just switch to edit mode
    handleEdit(buyer);
  };

  const handleExport = () => {
    // Simulate CSV export
    toast({
      title: "Export Started",
      description: "Your CSV file will be downloaded shortly",
      variant: "default"
    });
  };

  const handleImport = (file: File) => {
    // Simulate CSV import
    toast({
      title: "Import Started",
      description: `Processing ${file.name}...`,
      variant: "default"
    });
  };

  const renderBackButton = () => (
    <Button
      variant="ghost"
      onClick={() => {
        setViewMode('list');
        setEditingBuyer(null);
      }}
      className="mb-4"
    >
      <ArrowLeft className="h-4 w-4 mr-2" />
      Back to List
    </Button>
  );

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto p-6">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                Buyer Leads Management
              </h1>
              <p className="text-muted-foreground mt-2">
                Manage your real estate buyer leads efficiently
              </p>
            </div>
            {viewMode === 'list' && (
              <Button 
                onClick={() => setViewMode('create')}
                className="bg-gradient-primary shadow-elegant hover:shadow-glow transition-all duration-300"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add New Lead
              </Button>
            )}
          </div>
        </div>

        {viewMode === 'list' && (
          <BuyerList
            buyers={buyers}
            onEdit={handleEdit}
            onView={handleView}
            onExport={handleExport}
            onImport={handleImport}
            isLoading={isLoading}
          />
        )}

        {viewMode === 'create' && (
          <div>
            {renderBackButton()}
            <BuyerForm
              onSubmit={handleCreateBuyer}
              isLoading={isLoading}
              mode="create"
            />
          </div>
        )}

        {viewMode === 'edit' && editingBuyer && (
          <div>
            {renderBackButton()}
            <BuyerForm
              initialData={{
                fullName: editingBuyer.fullName,
                phone: editingBuyer.phone,
                email: editingBuyer.email,
                city: editingBuyer.city,
                propertyType: editingBuyer.propertyType,
                bhk: editingBuyer.bhk,
                budgetMin: editingBuyer.budgetMin.toString(),
                budgetMax: editingBuyer.budgetMax.toString(),
                timeline: editingBuyer.timeline,
                status: editingBuyer.status,
                notes: editingBuyer.notes
              }}
              onSubmit={handleEditBuyer}
              isLoading={isLoading}
              mode="edit"
            />
          </div>
        )}
      </div>
    </div>
  );
}