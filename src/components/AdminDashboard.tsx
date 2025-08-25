import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import {
  Users,
  Activity,
  CheckCircle,
  TrendingUp,
  LogOut,
  Download,
  Plus,
  Play,
  Square,
  BarChart3,
  MessageSquare,
  ArrowUpDown,
  Filter,
} from "lucide-react";
import { AdminAnalytics, SimulationSession, StudentScore, StudentResponse } from "../types";
import { AddStudentDialog } from "./AddStudentDialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Badge } from "./ui/badge";
import Swal from "sweetalert2";
interface Student {
  id: string;
  email: string;
  full_name: string;
  created_at: string;
}

export const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [analytics, setAnalytics] = useState<AdminAnalytics>({
    totalStudents: 0,
    activeSessions: 0,
    completedSessions: 0,
    averageScore: 0,
  });
  const [recentSessions, setRecentSessions] = useState<SimulationSession[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [studentScores, setStudentScores] = useState<StudentScore[]>([]);
  const [studentResponses, setStudentResponses] = useState<StudentResponse[]>([]);
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const [isUniversalQuizActive, setIsUniversalQuizActive] = useState(false);
  const [studentCount, setStudentCount] = useState(null);
  const [collegeCounts, setCollegeCounts] = useState<
  { collegeName: string; usedLicenses: number; totalLicenses: number }[]
>([]);
  const [scoresSortConfig, setScoresSortConfig] = useState<{key: keyof StudentScore; direction: 'asc' | 'desc'} | null>(null);
  const [responsesFilterQuestion, setResponsesFilterQuestion] = useState<number | null>(null);
  const [responsesFilterStudent, setResponsesFilterStudent] = useState<string>('');
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [showStudentDetail, setShowStudentDetail] = useState(false);

  useEffect(() => {
    loadAnalytics();
    loadStudents();
    loadStudentScores();
    loadStudentResponses();
  }, []);

  const loadAnalytics = () => {
    // Simulate analytics data - will be updated when students are added
    const mockAnalytics: AdminAnalytics = {
      totalStudents: students.length,
      activeSessions: 23,
      completedSessions: 89,
      averageScore: 76.5,
    };
    setAnalytics(mockAnalytics);

    const mockSessions: SimulationSession[] = [
      {
        id: "1",
        user_id: "user1",
        session_name: "Area Manager Simulation",
        start_time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        current_decision: 3,
        is_completed: true,
        total_score: 85,
        created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "2",
        user_id: "user2",
        session_name: "Area Manager Simulation",
        start_time: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        current_decision: 2,
        is_completed: false,
        total_score: 35,
        created_at: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "3",
        user_id: "user3",
        session_name: "Area Manager Simulation",
        start_time: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        current_decision: 3,
        is_completed: true,
        total_score: 92,
        created_at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      },
    ];
    setRecentSessions(mockSessions);
  };

  const loadStudents = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const res = await fetch(
        `${API_URL}/api/students?universityId=${user?.id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("mars_token")}`,
          },
        }
      );

      if (!res.ok) throw new Error("Failed to load students");

      const data = await res.json();

      // Map backend fields to match your Student interface
      const formattedStudents: Student[] = data.map((student: any) => ({
        id: student._id,
        email: student.email,
        full_name: student.name,
        created_at: student.createdAt,
      }));

      setStudents(formattedStudents);
    } catch (err) {
      console.error("Error loading students:", err);

      // Fallback mock data if API fails
      const mockStudents: Student[] = [
        {
          id: "1",
          email: "john.doe@university.edu",
          full_name: "John Doe",
          created_at: new Date().toISOString(),
        },
        {
          id: "2",
          email: "jane.smith@university.edu",
          full_name: "Jane Smith",
          created_at: new Date().toISOString(),
        },
      ];
      setStudents(mockStudents);
    }
  };

  const loadStudentScores = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const res = await fetch(
        `${API_URL}/api/scores?universityId=${user?.id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("mars_token")}`,
          },
        }
      );

      if (!res.ok) throw new Error("Failed to load student scores");

      const data = await res.json();
      setStudentScores(data);
    } catch (err) {
      console.error("Error loading student scores:", err);

      // Fallback mock data if API fails
      const mockScores: StudentScore[] = [
        {
          id: "1",
          student_id: "1",
          student_name: "John Doe",
          student_email: "john.doe@university.edu",
          total_score: 85,
          instructor_score: 78,
          created_at: new Date().toISOString(),
          status: 'completed',
        },
        {
          id: "2",
          student_id: "2",
          student_name: "Jane Smith",
          student_email: "jane.smith@university.edu",
          total_score: 92,
          instructor_score: 88,
          created_at: new Date().toISOString(),
          status: 'completed',
        },
        {
          id: "3",
          student_id: "3",
          student_name: "Mike Johnson",
          student_email: "mike.johnson@university.edu",
          total_score: 67,
          instructor_score: 72,
          created_at: new Date().toISOString(),
          status: 'in-progress',
        },
        {
          id: "4",
          student_id: "4",
          student_name: "Sarah Wilson",
          student_email: "sarah.wilson@university.edu",
          total_score: 0,
          instructor_score: 0,
          created_at: new Date().toISOString(),
          status: 'not-started',
        },
      ];
      setStudentScores(mockScores);
    }
  };

  const loadStudentResponses = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const res = await fetch(
        `${API_URL}/api/responses?universityId=${user?.id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("mars_token")}`,
          },
        }
      );

      if (!res.ok) throw new Error("Failed to load student responses");

      const data = await res.json();
      setStudentResponses(data);
    } catch (err) {
      console.error("Error loading student responses:", err);

      // Fallback mock data if API fails - 8 questions with student responses
      const questions = [
        "Cover the top confectionary, bakery, supermarkets across NCR numbering 1500 in 3 to 6 months.",
        "Appoint 1 or preferably 2 distributors in all the clusters in the quarter.",
        "The distributor appointed by you has invested 1.5 lacs in making the infrastructure required to maintain the quality of chocolates.",
        "The availability gained by you over the last 6 months with rigorous efforts is under threat because of the approaching scorching summer.",
        "It is Diwali time and the company has launched its first ever Gift Pack 'Galaxy Shubh Avsar' to compete with Cadbury's Celebrations.",
        "Metro Cash & Carry & Walmart Cash & Carry had taken a lot inventory on outright sales basis at very high discounts.",
        "Sunshine Pvt Ltd is the biggest distributor for the company in Delhi NCR and has stopped supplies to Convenios.",
        "The company has had a bad quarter. The gift pack 'Galaxy Shubh Avsar' did not take off at all.",
      ];

      const students = ["John Doe", "Jane Smith", "Mike Johnson", "Sarah Wilson"];
      const options = ["Option A", "Option B", "Option C", "Option D"];
      const optionLetters = ["A", "B", "C", "D"];

      const mockResponses: StudentResponse[] = [];
      
      students.forEach((student, studentIndex) => {
        questions.forEach((question, questionIndex) => {
          const selectedIndex = Math.floor(Math.random() * 4);
          mockResponses.push({
            id: `${studentIndex + 1}-${questionIndex + 1}`,
            student_id: `${studentIndex + 1}`,
            student_name: student,
            question_id: questionIndex + 1,
            question_text: question,
            selected_option: options[selectedIndex],
            option_letter: optionLetters[selectedIndex],
            created_at: new Date().toISOString(),
          });
        });
      });

      setStudentResponses(mockResponses);
    }
  };

  const handleAddStudent = (studentData: {
    email: string;
    password: string;
    pass: string;
  }) => {
    const newStudent: Student = {
      id: Date.now().toString(),
      email: studentData.email,
      full_name: studentData.email
        .split("@")[0]
        .replace(".", " ")
        .replace(/\b\w/g, (l) => l.toUpperCase()),
      created_at: new Date().toISOString(),
    };

    setStudents((prev) => [...prev, newStudent]);

    // Update analytics to reflect new student count
    setAnalytics((prev) => ({
      ...prev,
      totalStudents: prev.totalStudents + 1,
    }));

    console.log("New student added:", newStudent);
  };

  const exportData = () => {
    // Simulate data export
    const csvData = recentSessions.map((session) => ({
      "Session ID": session.id,
      Student: `Student ${session.user_id}`,
      College: "Demo College",
      Status: session.is_completed ? "Completed" : "In Progress",
      Score: session.total_score,
      Started: new Date(session.start_time).toLocaleString(),
      Completed: session.end_time
        ? new Date(session.end_time).toLocaleString()
        : "N/A",
    }));

    const csv = [
      Object.keys(csvData[0]).join(","),
      ...csvData.map((row) => Object.values(row).join(",")),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "simulation-data.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleUniversalStartQuiz = async () => {
    console.log("start clicked");
    if (!user?.id) return; // make sure user is logged in

    try {

      const API_URL = import.meta.env.VITE_API_URL;

      const res = await fetch(`${API_URL}/api/quiz/start`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("mars_token")}`,
        },
        body: JSON.stringify({ universityId: user.id }), // send university ID
      });

      const data = await res.json();
      if (res.ok) {
        console.log("Quiz started:", data);
        setIsUniversalQuizActive(true);

        // SweetAlert success
        Swal.fire({
          title: "Quiz Started!",
          text: "The quiz has been successfully started for all students.",
          icon: "success",
          confirmButtonText: "OK",
        });
      } else {
        console.error("Failed to start quiz:", data.message);
        Swal.fire({
          title: "Error!",
          text: data.message || "Failed to start quiz.",
          icon: "error",
          confirmButtonText: "OK",
        });
      }
    } catch (error) {
      console.error("Error starting quiz:", error);
      Swal.fire({
        title: "Error!",
        text: "Something went wrong while starting the quiz.",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  const handleUniversalStopQuiz = async () => {
    if (!user?.id) return;

    try {
      const API_URL = import.meta.env.VITE_API_URL;

      const res = await fetch(`${API_URL}/api/quiz/stopAll`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("mars_token")}`,
        },
        body: JSON.stringify({ universityId: user.id }),
      });

      const data = await res.json();

      if (res.ok) {
        console.log("All quizzes stopped:", data);
        setIsUniversalQuizActive(false);

        Swal.fire({
          title: "All Quizzes Stopped!",
          text: `Successfully stopped ${data.modifiedCount} quiz(es).`,
          icon: "success",
          confirmButtonText: "OK",
        });
      } else {
        Swal.fire({
          title: "Error!",
          text: data.message || "Failed to stop quizzes.",
          icon: "error",
          confirmButtonText: "OK",
        });
      }
    } catch (error) {
      console.error("Error stopping quizzes:", error);
      Swal.fire({
        title: "Error!",
        text: "Something went wrong while stopping quizzes.",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  const handleStudentStartQuiz = (studentId: string) => {
    console.log("Starting quiz for student:", studentId);
  };

  const handleStudentStopQuiz = (studentId: string) => {
    console.log("Stopping quiz for student:", studentId);
  };

  // Sorting function for student scores
  const handleScoresSort = (key: keyof StudentScore) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (scoresSortConfig && scoresSortConfig.key === key && scoresSortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setScoresSortConfig({ key, direction });
  };

  // Get sorted student scores
  const getSortedStudentScores = () => {
    if (!scoresSortConfig) return studentScores;
    
    return [...studentScores].sort((a, b) => {
      const aVal = a[scoresSortConfig.key];
      const bVal = b[scoresSortConfig.key];
      
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return scoresSortConfig.direction === 'asc' ? aVal - bVal : bVal - aVal;
      }
      
      const aStr = String(aVal).toLowerCase();
      const bStr = String(bVal).toLowerCase();
      
      if (scoresSortConfig.direction === 'asc') {
        return aStr < bStr ? -1 : aStr > bStr ? 1 : 0;
      } else {
        return aStr > bStr ? -1 : aStr < bStr ? 1 : 0;
      }
    });
  };

  // Get filtered student responses
  const getFilteredStudentResponses = () => {
    let filtered = studentResponses;
    
    if (responsesFilterQuestion !== null) {
      filtered = filtered.filter(response => response.question_id === responsesFilterQuestion);
    }
    
    if (responsesFilterStudent) {
      filtered = filtered.filter(response => 
        response.student_name.toLowerCase().includes(responsesFilterStudent.toLowerCase())
      );
    }
    
    return filtered;
  };

  // Get unique students from responses
  const getUniqueStudents = () => {
    const uniqueStudents = studentResponses.reduce((acc, response) => {
      if (!acc.find(student => student.id === response.student_id)) {
        acc.push({
          id: response.student_id,
          name: response.student_name
        });
      }
      return acc;
    }, [] as {id: string, name: string}[]);
    return uniqueStudents;
  };

  // Get specific student's responses
  const getStudentResponses = (studentId: string) => {
    return studentResponses
      .filter(response => response.student_id === studentId)
      .sort((a, b) => a.question_id - b.question_id);
  };

  // Handle student ID click
  const handleStudentIdClick = (studentId: string) => {
    setSelectedStudentId(studentId);
    setShowStudentDetail(true);
  };

  // Get status badge styling
  const getStatusBadge = (status: StudentScore['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'not-started':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Admin Dashboard
              </h1>
              <p className="text-gray-600">Area Manager Simulation Analytics</p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsAddStudentOpen(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Student
              </button>
              <button
                onClick={exportData}
                className="bg-orange-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-700 transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Export Data
              </button>
              <div className="text-right">
                <p className="text-sm text-gray-600">Logged in as</p>
                <p className="font-semibold text-gray-900">
                  {user?.full_name || "Admin"}
                </p>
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

        {/* Tabbed Interface */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="scores" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Student Scores
            </TabsTrigger>
            <TabsTrigger value="responses" className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Student Responses
            </TabsTrigger>
            <TabsTrigger value="management" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Management
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab Content */}
          <TabsContent value="overview" className="space-y-8">
            {/* Analytics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Students</p>
                    <p className="text-3xl font-bold text-gray-900">
                      {analytics.totalStudents}
                    </p>
                    <p className="text-xs text-green-600 mt-1">
                      ↑ 12% from last month
                    </p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Users className="w-8 h-8 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Active Sessions</p>
                    <p className="text-3xl font-bold text-gray-900">
                      {analytics.activeSessions}
                    </p>
                    <p className="text-xs text-orange-600 mt-1">
                      ↑ 8% from yesterday
                    </p>
                  </div>
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Activity className="w-8 h-8 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Completed</p>
                    <p className="text-3xl font-bold text-gray-900">
                      {analytics.completedSessions}
                    </p>
                    <p className="text-xs text-purple-600 mt-1">↑ 15% this week</p>
                  </div>
                  <div className="bg-purple-100 p-3 rounded-lg">
                    <CheckCircle className="w-8 h-8 text-purple-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Average Score</p>
                    <p className="text-3xl font-bold text-gray-900">
                      {analytics.averageScore.toFixed(1)}
                    </p>
                    <p className="text-xs text-green-600 mt-1">↑ 3.2 points</p>
                  </div>
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <TrendingUp className="w-8 h-8 text-orange-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Sessions Table */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Recent Sessions</h2>
                <div className="text-sm text-gray-600">
                  Showing {recentSessions.length} recent sessions
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left p-4 font-semibold text-gray-700">
                        Student
                      </th>
                      <th className="text-left p-4 font-semibold text-gray-700">
                        College
                      </th>
                      <th className="text-left p-4 font-semibold text-gray-700">
                        Status
                      </th>
                      <th className="text-left p-4 font-semibold text-gray-700">
                        Score
                      </th>
                      <th className="text-left p-4 font-semibold text-gray-700">
                        Progress
                      </th>
                      <th className="text-left p-4 font-semibold text-gray-700">
                        Started
                      </th>
                      <th className="text-left p-4 font-semibold text-gray-700">
                        Quiz Control
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentSessions.map((session, index) => (
                      <tr
                        key={session.id}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                              <span className="text-orange-600 font-semibold text-sm">
                                {`S${index + 1}`}
                              </span>
                            </div>
                            <span className="font-medium text-gray-900">
                              Student {session.user_id}
                            </span>
                          </div>
                        </td>
                        <td className="p-4 text-gray-600">Demo College</td>
                        <td className="p-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              session.is_completed
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {session.is_completed ? "Completed" : "In Progress"}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="font-semibold text-gray-900">
                            {session.total_score}
                          </span>
                          <span className="text-gray-500 text-sm"> / 65</span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-orange-600 h-2 rounded-full"
                                style={{
                                  width: `${(session.current_decision / 8) * 100}%`,
                                }}
                              />
                            </div>
                            <span className="text-sm text-gray-600">
                              {session.current_decision}/8
                            </span>
                          </div>
                        </td>
                        <td className="p-4 text-gray-600">
                          {new Date(session.start_time).toLocaleDateString()}
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() =>
                                handleStudentStartQuiz(session.user_id)
                              }
                              className="bg-green-500 text-white px-3 py-1 rounded text-xs hover:bg-green-600 transition-colors flex items-center gap-1"
                            >
                              <Play className="w-3 h-3" />
                              Start
                            </button>
                            <button
                              onClick={() => handleStudentStopQuiz(session.user_id)}
                              className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600 transition-colors flex items-center gap-1"
                            >
                              <Square className="w-3 h-3" />
                              Stop
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          {/* Student Scores Tab Content */}
          <TabsContent value="scores" className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Student Score Analytics</h2>
                <div className="text-sm text-gray-600">
                  Total Students: {studentScores.length}
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead 
                        className="cursor-pointer hover:bg-gray-50"
                        onClick={() => handleScoresSort('student_name')}
                      >
                        <div className="flex items-center gap-2">
                          Student Name
                          <ArrowUpDown className="w-4 h-4" />
                        </div>
                      </TableHead>
                      <TableHead>Student Email</TableHead>
                      <TableHead 
                        className="cursor-pointer hover:bg-gray-50"
                        onClick={() => handleScoresSort('total_score')}
                      >
                        <div className="flex items-center gap-2">
                          Total Score
                          <ArrowUpDown className="w-4 h-4" />
                        </div>
                      </TableHead>
                      <TableHead 
                        className="cursor-pointer hover:bg-gray-50"
                        onClick={() => handleScoresSort('instructor_score')}
                      >
                        <div className="flex items-center gap-2">
                          Instructor Score
                          <ArrowUpDown className="w-4 h-4" />
                        </div>
                      </TableHead>
                      <TableHead 
                        className="cursor-pointer hover:bg-gray-50"
                        onClick={() => handleScoresSort('status')}
                      >
                        <div className="flex items-center gap-2">
                          Status
                          <ArrowUpDown className="w-4 h-4" />
                        </div>
                      </TableHead>
                      <TableHead>Performance</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getSortedStudentScores().map((score) => (
                      <TableRow key={score.id}>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                              <span className="text-blue-600 font-semibold text-sm">
                                {score.student_name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            {score.student_name}
                          </div>
                        </TableCell>
                        <TableCell className="text-gray-600">{score.student_email}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-900">{score.total_score}</span>
                            <span className="text-gray-500 text-sm">/ 100</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-900">{score.instructor_score}</span>
                            <span className="text-gray-500 text-sm">/ 100</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(score.status)}`}>
                            {score.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${
                                  score.total_score >= 80 ? 'bg-green-500' :
                                  score.total_score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${score.total_score}%` }}
                              />
                            </div>
                            <span className="text-sm text-gray-600">{score.total_score}%</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>

          {/* Student Responses Tab Content */}
          <TabsContent value="responses" className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Student Response Tracking</h2>
                <div className="text-sm text-gray-600">
                  Total Students: {getUniqueStudents().length}
                </div>
              </div>
              
              {/* Student List */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
                {getUniqueStudents().map((student) => (
                  <div 
                    key={student.id} 
                    className="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all cursor-pointer"
                    onClick={() => handleStudentIdClick(student.id)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-semibold text-sm">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{student.name}</p>
                        <p className="text-sm text-blue-600 font-medium">ID: {student.id}</p>
                        <p className="text-xs text-gray-500">
                          {getStudentResponses(student.id).length}/8 responses
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* All Responses Table */}
              <div className="border-t pt-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">All Student Responses</h3>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Filter className="w-4 h-4 text-gray-500" />
                      <select
                        value={responsesFilterQuestion || ''}
                        onChange={(e) => setResponsesFilterQuestion(e.target.value ? Number(e.target.value) : null)}
                        className="border border-gray-300 rounded-md px-3 py-1 text-sm"
                      >
                        <option value="">All Questions</option>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                          <option key={num} value={num}>Question {num}</option>
                        ))}
                      </select>
                    </div>
                    <input
                      type="text"
                      placeholder="Filter by student name..."
                      value={responsesFilterStudent}
                      onChange={(e) => setResponsesFilterStudent(e.target.value)}
                      className="border border-gray-300 rounded-md px-3 py-1 text-sm w-48"
                    />
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Question #</TableHead>
                        <TableHead>Question Text</TableHead>
                        <TableHead>Student Name</TableHead>
                        <TableHead>Selected Option</TableHead>
                        <TableHead>Option Letter</TableHead>
                        <TableHead>Response Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {getFilteredStudentResponses().map((response) => (
                        <TableRow key={response.id}>
                          <TableCell>
                            <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs font-medium">
                              Q{response.question_id}
                            </span>
                          </TableCell>
                          <TableCell className="max-w-md">
                            <div className="truncate" title={response.question_text}>
                              {response.question_text.length > 80 
                                ? `${response.question_text.substring(0, 80)}...` 
                                : response.question_text}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                                <span className="text-blue-600 font-semibold text-xs">
                                  {response.student_name.split(' ').map(n => n[0]).join('')}
                                </span>
                              </div>
                              <span 
                                className="text-blue-600 cursor-pointer hover:underline"
                                onClick={() => handleStudentIdClick(response.student_id)}
                              >
                                {response.student_name}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>{response.selected_option}</TableCell>
                          <TableCell>
                            <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs font-medium">
                              {response.option_letter}
                            </span>
                          </TableCell>
                          <TableCell className="text-gray-600">
                            {new Date(response.created_at).toLocaleDateString()}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                
                {getFilteredStudentResponses().length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    No responses found matching the current filters.
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Management Tab Content */}
          <TabsContent value="management" className="space-y-8">
            {/* Universal Quiz Controls */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">
                  Universal Quiz Control
                </h2>
                <div className="flex gap-3">
                  <button
                    onClick={handleUniversalStartQuiz}
                    disabled={isUniversalQuizActive}
                    className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Play className="w-4 h-4" />
                    Start Quiz for All
                  </button>
                  <button
                    onClick={handleUniversalStopQuiz}
                    disabled={!isUniversalQuizActive}
                    className="bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Square className="w-4 h-4" />
                    Stop Quiz for All
                  </button>
                </div>
              </div>
            </div>

            {/* Students List Section */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">
                  Students ({students.length})
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {students.map((student) => (
                  <div key={student.id} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                        <span className="text-orange-600 font-semibold text-sm">
                          {student.full_name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {student.full_name}
                        </p>
                        <p className="text-sm text-gray-600">{student.email}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Add Student Dialog */}
        <AddStudentDialog
          open={isAddStudentOpen}
          onOpenChange={setIsAddStudentOpen}
          onAddStudent={handleAddStudent}
        />

        {/* Student Detail Modal */}
        <Dialog open={showStudentDetail} onOpenChange={setShowStudentDetail}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {selectedStudentId && 
                  `Student Responses - ${getUniqueStudents().find(s => s.id === selectedStudentId)?.name || 'Unknown'} (ID: ${selectedStudentId})`
                }
              </DialogTitle>
            </DialogHeader>
            
            {selectedStudentId && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">Student Information</h4>
                    <p><span className="font-medium">Name:</span> {getUniqueStudents().find(s => s.id === selectedStudentId)?.name}</p>
                    <p><span className="font-medium">Student ID:</span> {selectedStudentId}</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2">Response Summary</h4>
                    <p><span className="font-medium">Total Responses:</span> {getStudentResponses(selectedStudentId).length} / 8</p>
                    <p><span className="font-medium">Completion:</span> {Math.round((getStudentResponses(selectedStudentId).length / 8) * 100)}%</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900 text-lg">Question Responses</h4>
                  {getStudentResponses(selectedStudentId).map((response) => (
                    <div key={response.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">Question {response.question_id}</Badge>
                          <Badge variant="secondary">{response.option_letter}</Badge>
                        </div>
                        <span className="text-sm text-gray-500">
                          {new Date(response.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      
                      <div className="space-y-3">
                        <div>
                          <h5 className="font-medium text-gray-900 mb-1">Question:</h5>
                          <p className="text-gray-700 text-sm leading-relaxed">
                            {response.question_text}
                          </p>
                        </div>
                        
                        <div>
                          <h5 className="font-medium text-gray-900 mb-1">Selected Answer:</h5>
                          <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
                            <span className="font-medium text-blue-800">
                              {response.option_letter}: {response.selected_option}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {getStudentResponses(selectedStudentId).length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      No responses found for this student.
                    </div>
                  )}
                  
                  {getStudentResponses(selectedStudentId).length < 8 && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <p className="text-yellow-800 text-sm">
                        <strong>Note:</strong> This student has only completed {getStudentResponses(selectedStudentId).length} out of 8 questions.
                        Missing questions: {[1,2,3,4,5,6,7,8].filter(q => !getStudentResponses(selectedStudentId).find(r => r.question_id === q)).join(', ')}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};
