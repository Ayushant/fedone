import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { useAuth } from "../contexts/AuthContext";
import axios from "axios";
import {
  Shield,
  Users,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Clock,
  BookOpen,
  Award,
  Building2,
} from "lucide-react";
import { License, Quiz } from "../types";
import { AddLicenseDialog } from "./AddLicenseDialog";
import { EditLicenseDialog } from "./EditLicenseDialog";

export const SuperAdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [isAddLicenseOpen, setIsAddLicenseOpen] = useState(false);
  const [licenses, setLicenses] = useState<License[]>([]);
  const [isEditLicenseOpen, setIsEditLicenseOpen] = useState(false);
  const [selectedLicense, setSelectedLicense] = useState<any | null>(null);
  const [collegeCounts, setCollegeCounts] = useState<
    { collegeName: string; usedLicenses: number; totalLicenses: number }[]
  >([]);

  const [quizzes] = useState<Quiz[]>([
    {
      id: "1",
      title: "Area Manager Fundamentals",
      description: "Basic concepts and principles",
      duration: 20,
      questions: [],
      created_at: "2024-01-15",
      created_by: "Super Admin",
      is_active: true,
    },
    {
      id: "2",
      title: "Advanced Decision Making",
      description: "Complex scenarios and strategic thinking",
      duration: 20,
      questions: [],
      created_at: "2024-01-20",
      created_by: "Super Admin",
      is_active: true,
    },
  ]);

  //fetch license
  useEffect(() => {
    const fetchLicenses = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL;

        const res = await axios.get(`${API_URL}/license`);
        const mapped = res.data.map((l) => ({
          id: l._id,
          college_name: l.collegeName,
          email: l.email,
          current_students: 0,
          max_students: l.totalLicenses,
          expires_at: l.expiryDate,
          is_active: new Date(l.expiryDate) > new Date(),
        }));
        setLicenses(mapped);
      } catch (err) {
        console.error("Error fetching licenses:", err);
      }
    };
    fetchLicenses();
  }, []);

  // Handle editing a license
  const handleEditLicense = (licenseId: string) => {
    console.log("licenseId0", licenseId);
    const license = licenses.find((l) => l.id === licenseId);
    console.log("license", license);
    if (license) {
      setSelectedLicense({
        _id: license.id,
        collegeName: license.college_name,
        email: license.email,
        totalLicenses: license.max_students,
        expiryDate: license.expires_at,
      });
      setIsEditLicenseOpen(true);
    }
  };

  const handleLicenseUpdated = (updated: any) => {
    setLicenses((prev) =>
      prev.map((l) => (l.id === updated._id ? { ...l, ...updated } : l))
    );
  };

  // Handle deleting a license
  const handleDeleteLicense = async (licenseId: string) => {
    try {
      const result = await Swal.fire({
        title: "Are you sure?",
        text: "This will permanently delete the license.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, delete it!",
      });

      if (result.isConfirmed) {
        // Proceed with the deletion
        const API_URL = import.meta.env.VITE_API_URL;
        await axios.delete(`${API_URL}/license/${licenseId}`);
        setLicenses((prev) => prev.filter((l) => l.id !== licenseId));
        Swal.fire("Deleted!", "The license has been deleted.", "success");
      }
    } catch (err) {
      console.error("Error deleting license:", err);
      Swal.fire(
        "Error!",
        "An error occurred while deleting the license.",
        "error"
      );
    }
  };

  const systemStats = {
    totalLicenses: licenses.length,
    totalStudents: licenses.reduce((sum, l) => sum + l.current_students, 0),
    activeQuizzes: quizzes.filter((q) => q.is_active).length,
    systemUptime: "99.9%",
  };

  const handleAddLicense = async (licenseData: {
    collegeName: string;
    email: string;
    password: string;
    totalLicenses: string;
    expiryDate: Date | undefined;
  }) => {
    try {
      const API_URL = import.meta.env.VITE_API_URL;

      const res = await axios.post(`${API_URL}/license`, {
        collegeName: licenseData.collegeName,
        email: licenseData.email,
        password: licenseData.password,
        totalLicenses: licenseData.totalLicenses,
        expiryDate: licenseData.expiryDate,
      });

      // Append the new license to state
      setLicenses((prev) => [...prev, res.data.license]);
    } catch (err) {
      console.error("Error adding license:", err);
    }
  };

  // Fetch student count from the backend API
  // Fetch student count from the backend API
  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL;
        const res = await fetch(`${API_URL}/api/students/counts`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("mars_token")}`,
          },
        });
        const data = await res.json(); // [{ collegeName, usedLicenses, totalLicenses }]

        // Merge with licenses
        setLicenses((prev) =>
          prev.map((l) => {
            const match = data.find(
              (c: any) => c.collegeName === l.college_name
            );
            return match
              ? {
                  ...l,
                  current_students: match.usedLicenses,
                  max_students: match.totalLicenses,
                }
              : l;
          })
        );
      } catch (error) {
        console.error("Error fetching college counts:", error);
      }
    };

    fetchCounts();
  }, []);

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Licenses
              </p>
              <p className="text-3xl font-bold text-gray-900">
                {systemStats.totalLicenses}
              </p>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Students
              </p>
              <p className="text-3xl font-bold text-gray-900">
                {systemStats.totalStudents}
              </p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <Users className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Active Quizzes
              </p>
              <p className="text-3xl font-bold text-gray-900">
                {systemStats.activeQuizzes}
              </p>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <BookOpen className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">System Uptime</p>
              <p className="text-3xl font-bold text-gray-900">
                {systemStats.systemUptime}
              </p>
            </div>
            <div className="bg-orange-50 p-3 rounded-lg">
              <Award className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold mb-4">Recent System Activity</h3>
        <div className="space-y-3">
          {[
            {
              action: "New license created for MIT",
              time: "2 hours ago",
              type: "success",
            },
            {
              action:
                'Quiz "Advanced Decision Making" completed by 23 students',
              time: "4 hours ago",
              type: "info",
            },
            {
              action: "System backup completed successfully",
              time: "1 day ago",
              type: "success",
            },
            {
              action: "License renewal reminder sent to Stanford",
              time: "2 days ago",
              type: "warning",
            },
          ].map((activity, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
            >
              <div
                className={`w-2 h-2 rounded-full ${
                  activity.type === "success"
                    ? "bg-green-500"
                    : activity.type === "warning"
                    ? "bg-yellow-500"
                    : "bg-blue-500"
                }`}
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  {activity.action}
                </p>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderLicenseManagement = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">License Management</h3>
        <button
          onClick={() => setIsAddLicenseOpen(true)}
          className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add License
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  College
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Students
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Expires
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {licenses.map((license) => (
                <tr key={license.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Building2 className="w-5 h-5 text-gray-400 mr-3" />
                      <div className="text-sm font-medium text-gray-900">
                        {license.college_name}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {license.current_students} / {license.max_students}
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div
                        className="bg-orange-600 h-2 rounded-full"
                        style={{
                          width: `${
                            license.max_students > 0
                              ? (license.current_students /
                                  license.max_students) *
                                100
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(license.expires_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        license.is_active
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {license.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        className="text-orange-600 hover:text-orange-900"
                        onClick={() => handleEditLicense(license.id)}
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="text-blue-600 hover:text-blue-900">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        className="text-red-600 hover:text-red-900"
                        onClick={() => handleDeleteLicense(license.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderQuizManagement = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Quiz Management</h3>
        <button className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Create Quiz
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quizzes.map((quiz) => (
          <div
            key={quiz.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="text-lg font-medium text-gray-900">
                  {quiz.title}
                </h4>
                <p className="text-sm text-gray-600 mt-1">{quiz.description}</p>
              </div>
              <span
                className={`px-2 py-1 text-xs rounded-full ${
                  quiz.is_active
                    ? "bg-green-100 text-green-800"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {quiz.is_active ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>{quiz.duration} minutes</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <FileText className="w-4 h-4" />
                <span>{quiz.questions.length} questions</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 bg-orange-600 text-white px-3 py-2 rounded-lg hover:bg-orange-700 transition-colors text-sm">
                Edit
              </button>
              <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                <Eye className="w-4 h-4" />
              </button>
              <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "licenses", label: "Licenses", icon: Building2 },
    { id: "quizzes", label: "Quizzes", icon: BookOpen },
    { id: "reports", label: "Reports", icon: FileText },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="bg-orange-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Super Admin</h1>
                <p className="text-sm text-gray-600">
                  Area Manager Simulation System Control
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">Welcome back</p>
                <p className="font-medium text-gray-900">{user?.full_name}</p>
              </div>
              <button
                onClick={logout}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-1 py-4 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? "border-orange-600 text-orange-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "overview" && renderOverview()}
        {activeTab === "licenses" && renderLicenseManagement()}
        {activeTab === "quizzes" && renderQuizManagement()}
        {activeTab === "reports" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Reports & Analytics
            </h3>
            <p className="text-gray-600">
              Comprehensive reporting dashboard coming soon.
            </p>
          </div>
        )}
        {activeTab === "settings" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
            <Settings className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              System Settings
            </h3>
            <p className="text-gray-600">
              System configuration and preferences.
            </p>
          </div>
        )}
      </div>

      {/* Add License Dialog */}
      <AddLicenseDialog
        open={isAddLicenseOpen}
        onOpenChange={setIsAddLicenseOpen}
        onAddLicense={handleAddLicense}
      />

      <EditLicenseDialog
        open={isEditLicenseOpen}
        onOpenChange={setIsEditLicenseOpen}
        licenseData={selectedLicense}
        onLicenseUpdated={handleLicenseUpdated}
      />
    </div>
  );
};
