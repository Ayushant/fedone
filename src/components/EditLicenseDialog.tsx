import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/dialog";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface EditLicenseDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  licenseData: {
    _id: string;
    collegeName: string;
    email: string;
    totalLicenses: string;
    expiryDate: string;
  } | null;
  onLicenseUpdated: (updated: any) => void;
}

export const EditLicenseDialog: React.FC<EditLicenseDialogProps> = ({
  open,
  onOpenChange,
  licenseData,
  onLicenseUpdated,
}) => {
  const [formData, setFormData] = useState({
    collegeName: "",
    email: "",
    password: "",
    totalLicenses: "",
    expiryDate: undefined as Date | undefined,
  });

  // Prefill form when licenseData changes
  useEffect(() => {
    if (licenseData) {
      setFormData({
        collegeName: licenseData.collegeName || "",
        email: licenseData.email || "",
        password: "",
        totalLicenses: licenseData.totalLicenses || "",
        expiryDate: licenseData.expiryDate
          ? new Date(licenseData.expiryDate)
          : undefined,
      });
    }
  }, [licenseData]);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleDateSelect = (date: Date | undefined) => {
    setFormData((prev) => ({
      ...prev,
      expiryDate: date,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!licenseData?._id) return;

    try {
      const API_URL = import.meta.env.VITE_API_URL;

      const res = await axios.put(`${API_URL}/license/${licenseData._id}`, {
        collegeName: formData.collegeName,
        email: formData.email,
        password: formData.password || undefined, // optional: update only if entered
        totalLicenses: formData.totalLicenses,
        expiryDate: formData.expiryDate,
      });

      // ✅ Update parent list
      onLicenseUpdated(res.data.license);

      Swal.fire({
        icon: "success",
        title: "License Updated",
        text: "The license has been successfully updated!",
        confirmButtonColor: "#f97316",
      });

      onOpenChange(false);
    } catch (err: any) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.message || "Something went wrong",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit License</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="college-name">College/University Name</Label>
            <Input
              id="college-name"
              type="text"
              value={formData.collegeName}
              onChange={(e) => handleInputChange("collegeName", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password (leave blank to keep same)</Label>
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              placeholder="Enter new password (optional)"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="total-licenses">Total Licenses/Students</Label>
            <Input
              id="total-licenses"
              type="number"
              min="1"
              value={formData.totalLicenses}
              onChange={(e) =>
                handleInputChange("totalLicenses", e.target.value)
              }
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Expiry Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !formData.expiryDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {formData.expiryDate ? (
                    format(formData.expiryDate, "PPP")
                  ) : (
                    <span>Pick an expiry date</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={formData.expiryDate}
                  onSelect={handleDateSelect}
                  disabled={(date) => date < new Date()}
                  initialFocus
                  className={cn("p-3 pointer-events-auto")}
                />
              </PopoverContent>
            </Popover>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="bg-orange-600 hover:bg-orange-700">
              Update License
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
