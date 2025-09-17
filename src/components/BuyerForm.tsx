import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { BuyerFormData } from "@/types/buyer";
import { User, Phone, Mail, MapPin, Home, IndianRupee, Calendar, FileText } from "lucide-react";

interface BuyerFormProps {
  initialData?: Partial<BuyerFormData>;
  onSubmit: (data: BuyerFormData) => void;
  isLoading?: boolean;
  mode?: 'create' | 'edit';
}

export function BuyerForm({ initialData, onSubmit, isLoading = false, mode = 'create' }: BuyerFormProps) {
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<BuyerFormData>({
    defaultValues: {
      fullName: initialData?.fullName || '',
      phone: initialData?.phone || '',
      email: initialData?.email || '',
      city: initialData?.city || '',
      propertyType: initialData?.propertyType || 'apartment',
      bhk: initialData?.bhk || undefined,
      budgetMin: initialData?.budgetMin || '',
      budgetMax: initialData?.budgetMax || '',
      timeline: initialData?.timeline || 'flexible',
      status: initialData?.status || 'new',
      notes: initialData?.notes || '',
    }
  });

  const propertyType = watch('propertyType');

  const validateForm = (data: BuyerFormData) => {
    const budgetMin = parseFloat(data.budgetMin);
    const budgetMax = parseFloat(data.budgetMax);
    
    if (budgetMax < budgetMin) {
      toast({
        title: "Validation Error",
        description: "Maximum budget must be greater than or equal to minimum budget",
        variant: "destructive"
      });
      return false;
    }
    
    if (['apartment', 'villa'].includes(data.propertyType) && !data.bhk) {
      toast({
        title: "Validation Error", 
        description: "BHK is required for apartments and villas",
        variant: "destructive"
      });
      return false;
    }
    
    return true;
  };

  const handleFormSubmit = (data: BuyerFormData) => {
    if (validateForm(data)) {
      onSubmit(data);
    }
  };

  return (
    <Card className="shadow-elegant">
      <CardHeader className="bg-gradient-primary text-primary-foreground rounded-t-lg">
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5" />
          {mode === 'create' ? 'Add New Buyer Lead' : 'Edit Buyer Lead'}
        </CardTitle>
        <CardDescription className="text-primary-foreground/80">
          {mode === 'create' 
            ? 'Fill in the buyer details to create a new lead'
            : 'Update the buyer information below'
          }
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div className="space-y-2">
              <Label htmlFor="fullName" className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Full Name *
              </Label>
              <Input
                id="fullName"
                {...register('fullName', { 
                  required: 'Full name is required',
                  minLength: { value: 2, message: 'Name must be at least 2 characters' },
                  maxLength: { value: 100, message: 'Name must be less than 100 characters' }
                })}
                placeholder="Enter full name"
                className={errors.fullName ? 'border-destructive' : ''}
              />
              {errors.fullName && (
                <p className="text-sm text-destructive">{errors.fullName.message}</p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Phone Number *
              </Label>
              <Input
                id="phone"
                {...register('phone', {
                  required: 'Phone number is required',
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: 'Phone number must be 10 digits'
                  }
                })}
                placeholder="10-digit phone number"
                className={errors.phone ? 'border-destructive' : ''}
              />
              {errors.phone && (
                <p className="text-sm text-destructive">{errors.phone.message}</p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Email
              </Label>
              <Input
                id="email"
                type="email"
                {...register('email')}
                placeholder="email@example.com"
              />
            </div>

            {/* City */}
            <div className="space-y-2">
              <Label htmlFor="city" className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                City *
              </Label>
              <Input
                id="city"
                {...register('city', { required: 'City is required' })}
                placeholder="Enter city"
                className={errors.city ? 'border-destructive' : ''}
              />
              {errors.city && (
                <p className="text-sm text-destructive">{errors.city.message}</p>
              )}
            </div>

            {/* Property Type */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Home className="h-4 w-4" />
                Property Type *
              </Label>
              <Select
                onValueChange={(value) => setValue('propertyType', value as any)}
                defaultValue={watch('propertyType')}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select property type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="plot">Plot</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* BHK - Show only for apartment/villa */}
            {['apartment', 'villa'].includes(propertyType) && (
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Home className="h-4 w-4" />
                  BHK *
                </Label>
                <Select
                  onValueChange={(value) => setValue('bhk', value as any)}
                  defaultValue={watch('bhk')}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select BHK" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1BHK">1 BHK</SelectItem>
                    <SelectItem value="2BHK">2 BHK</SelectItem>
                    <SelectItem value="3BHK">3 BHK</SelectItem>
                    <SelectItem value="4BHK">4 BHK</SelectItem>
                    <SelectItem value="5BHK+">5+ BHK</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Budget Min */}
            <div className="space-y-2">
              <Label htmlFor="budgetMin" className="flex items-center gap-2">
                <IndianRupee className="h-4 w-4" />
                Minimum Budget *
              </Label>
              <Input
                id="budgetMin"
                type="number"
                {...register('budgetMin', { 
                  required: 'Minimum budget is required',
                  min: { value: 0, message: 'Budget must be positive' }
                })}
                placeholder="Enter minimum budget"
                className={errors.budgetMin ? 'border-destructive' : ''}
              />
              {errors.budgetMin && (
                <p className="text-sm text-destructive">{errors.budgetMin.message}</p>
              )}
            </div>

            {/* Budget Max */}
            <div className="space-y-2">
              <Label htmlFor="budgetMax" className="flex items-center gap-2">
                <IndianRupee className="h-4 w-4" />
                Maximum Budget *
              </Label>
              <Input
                id="budgetMax"
                type="number"
                {...register('budgetMax', { 
                  required: 'Maximum budget is required',
                  min: { value: 0, message: 'Budget must be positive' }
                })}
                placeholder="Enter maximum budget"
                className={errors.budgetMax ? 'border-destructive' : ''}
              />
              {errors.budgetMax && (
                <p className="text-sm text-destructive">{errors.budgetMax.message}</p>
              )}
            </div>

            {/* Timeline */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Timeline
              </Label>
              <Select
                onValueChange={(value) => setValue('timeline', value as any)}
                defaultValue={watch('timeline')}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select timeline" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="immediate">Immediate</SelectItem>
                  <SelectItem value="1-3months">1-3 months</SelectItem>
                  <SelectItem value="3-6months">3-6 months</SelectItem>
                  <SelectItem value="6-12months">6-12 months</SelectItem>
                  <SelectItem value="flexible">Flexible</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Status */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Status</Label>
              <Select
                onValueChange={(value) => setValue('status', value as any)}
                defaultValue={watch('status')}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="contacted">Contacted</SelectItem>
                  <SelectItem value="interested">Interested</SelectItem>
                  <SelectItem value="not-interested">Not Interested</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Notes
            </Label>
            <Textarea
              id="notes"
              {...register('notes')}
              placeholder="Additional notes about the buyer..."
              rows={3}
            />
          </div>

          <div className="flex gap-4 pt-4">
            <Button 
              type="submit" 
              disabled={isLoading}
              className="bg-gradient-primary shadow-elegant hover:shadow-glow transition-all duration-300"
            >
              {isLoading ? 'Saving...' : mode === 'create' ? 'Create Lead' : 'Update Lead'}
            </Button>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}