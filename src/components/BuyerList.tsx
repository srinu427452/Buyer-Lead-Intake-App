import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Buyer, BuyerFilters } from "@/types/buyer";
import { Search, Filter, Download, Upload, Eye, Edit, Phone, Mail, MapPin, IndianRupee, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BuyerListProps {
  buyers: Buyer[];
  onEdit?: (buyer: Buyer) => void;
  onView?: (buyer: Buyer) => void;
  onExport?: () => void;
  onImport?: (file: File) => void;
  isLoading?: boolean;
}

const statusColors = {
  new: "bg-blue-100 text-blue-800 border-blue-200",
  contacted: "bg-yellow-100 text-yellow-800 border-yellow-200", 
  interested: "bg-green-100 text-green-800 border-green-200",
  "not-interested": "bg-red-100 text-red-800 border-red-200",
  closed: "bg-gray-100 text-gray-800 border-gray-200"
};

const timelineLabels = {
  immediate: "Immediate",
  "1-3months": "1-3 months", 
  "3-6months": "3-6 months",
  "6-12months": "6-12 months",
  flexible: "Flexible"
};

export function BuyerList({ buyers, onEdit, onView, onExport, onImport, isLoading }: BuyerListProps) {
  const { toast } = useToast();
  const [filters, setFilters] = useState<BuyerFilters>({});
  const [searchTerm, setSearchTerm] = useState("");

  const filteredBuyers = useMemo(() => {
    return buyers.filter(buyer => {
      // Search filter
      if (searchTerm) {
        const search = searchTerm.toLowerCase();
        const matchesSearch = 
          buyer.fullName.toLowerCase().includes(search) ||
          buyer.phone.includes(search) ||
          buyer.email?.toLowerCase().includes(search) ||
          buyer.city.toLowerCase().includes(search);
        if (!matchesSearch) return false;
      }

      // Other filters
      if (filters.city && buyer.city !== filters.city) return false;
      if (filters.propertyType && buyer.propertyType !== filters.propertyType) return false;
      if (filters.status && buyer.status !== filters.status) return false;
      if (filters.timeline && buyer.timeline !== filters.timeline) return false;

      return true;
    });
  }, [buyers, filters, searchTerm]);

  const handleImportClick = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file && onImport) {
        onImport(file);
      }
    };
    input.click();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-elegant">
        <CardHeader className="bg-gradient-primary text-primary-foreground">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Buyer Leads ({filteredBuyers.length})
            </div>
            <div className="flex gap-2">
              <Button 
                variant="secondary" 
                size="sm"
                onClick={onExport}
                className="bg-white/20 hover:bg-white/30 border-white/30"
              >
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
              <Button 
                variant="secondary" 
                size="sm"
                onClick={handleImportClick}
                className="bg-white/20 hover:bg-white/30 border-white/30"
              >
                <Upload className="h-4 w-4 mr-2" />
                Import CSV
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1">
              <Input
                placeholder="Search by name, phone, email, or city..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Select onValueChange={(value) => setFilters(prev => ({ ...prev, city: value === "all" ? undefined : value }))}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All Cities" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cities</SelectItem>
                  {Array.from(new Set(buyers.map(b => b.city))).map(city => (
                    <SelectItem key={city} value={city}>{city}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select onValueChange={(value) => setFilters(prev => ({ ...prev, propertyType: value === "all" ? undefined : value }))}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="plot">Plot</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                </SelectContent>
              </Select>

              <Select onValueChange={(value) => setFilters(prev => ({ ...prev, status: value === "all" ? undefined : value }))}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="contacted">Contacted</SelectItem>
                  <SelectItem value="interested">Interested</SelectItem>
                  <SelectItem value="not-interested">Not Interested</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>

              <Select onValueChange={(value) => setFilters(prev => ({ ...prev, timeline: value === "all" ? undefined : value }))}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Timeline" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Timeline</SelectItem>
                  <SelectItem value="immediate">Immediate</SelectItem>
                  <SelectItem value="1-3months">1-3 months</SelectItem>
                  <SelectItem value="3-6months">3-6 months</SelectItem>
                  <SelectItem value="6-12months">6-12 months</SelectItem>
                  <SelectItem value="flexible">Flexible</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Table */}
          <div className="rounded-md border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-accent/50">
                  <TableHead>Buyer Details</TableHead>
                  <TableHead>Property Requirements</TableHead>
                  <TableHead>Budget Range</TableHead>
                  <TableHead>Timeline</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBuyers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      {isLoading ? "Loading buyers..." : "No buyers found"}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredBuyers.map((buyer) => (
                    <TableRow key={buyer.id} className="hover:bg-accent/20">
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">{buyer.fullName}</div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Phone className="h-3 w-3" />
                            {buyer.phone}
                          </div>
                          {buyer.email && (
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Mail className="h-3 w-3" />
                              {buyer.email}
                            </div>
                          )}
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {buyer.city}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium capitalize">{buyer.propertyType}</div>
                          {buyer.bhk && (
                            <Badge variant="outline" className="text-xs">
                              {buyer.bhk}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 font-medium">
                          <IndianRupee className="h-3 w-3" />
                          <span className="text-sm">
                            {formatCurrency(buyer.budgetMin)} - {formatCurrency(buyer.budgetMax)}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{timelineLabels[buyer.timeline]}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={statusColors[buyer.status]} variant="outline">
                          {buyer.status.replace('-', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onView?.(buyer)}
                            className="h-8 w-8 p-0"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onEdit?.(buyer)}
                            className="h-8 w-8 p-0"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
