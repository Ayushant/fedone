import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { UserPlus } from "lucide-react";
import Swal from "sweetalert2";
import { useAuth } from "../contexts/AuthContext";

interface AddStudentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddStudent?: (studentData: any) => void;
}

export const AddStudentDialog: React.FC<AddStudentDialogProps> = ({
  open,
  onOpenChange,
  onAddStudent,
}) => {
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    pass: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";
    if (!formData.pass) newErrors.pass = "Confirm password is required";
    if (
      formData.password &&
      formData.pass &&
      formData.password !== formData.pass
    ) {
      newErrors.pass = "Passwords do not match";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddStudent = async () => {
    if (!validate()) return;

    try {
      const universityId = user?.id; // from AuthContext
      const API_URL = import.meta.env.VITE_API_URL;

      const res = await fetch(`${API_URL}/api/students`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("mars_token")}`,
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          universityId,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        // backend error
        throw new Error(data.message || "Failed to create student");
      }

      // ✅ Success SweetAlert
      Swal.fire({
        icon: "success",
        title: "Student Created",
        text:
          data.message ||
          "The student was successfully added to the university.",
        confirmButtonText: "OK",
      }).then(() => {
        // ✅ Close dialog AFTER user clicks OK
        onAddStudent?.(data.student);
        setFormData({ name: "", email: "", password: "", pass: "" });
        onOpenChange(false);
      });
      // ✅ Pass only student object to parent
      onAddStudent?.(data.student);

      // Reset form & close
      setFormData({ name: "", email: "", password: "", pass: "" });
      onOpenChange(false);
    } catch (err) {
      // Ensure we extract a proper message
      let msg = "Something went wrong";
      if (err instanceof Error) {
        msg = err.message;
      } else if (typeof err === "string") {
        msg = err;
      }

      Swal.fire({
        icon: "error",
        title: "Error",
        text: msg,
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="w-5 h-5" />
            Add Student
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="Enter name"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">User ID / Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
            />
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="pass">Confirm Password</Label>
            <Input
              id="pass"
              type="password"
              placeholder="Confirm password"
              value={formData.pass}
              onChange={(e) => handleInputChange("pass", e.target.value)}
            />
            {errors.pass && (
              <p className="text-sm text-red-500">{errors.pass}</p>
            )}
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button onClick={handleAddStudent} className="w-full">
            Add Student
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
