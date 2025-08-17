"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import {
  Menu,
  Play,
  Pause,
  Square,
  RefreshCw,
  Clock,
  CheckSquare,
  Folder,
  BarChart3,
  Settings,
  LogOut,
  Plus,
  Trash2,
  Camera,
  TrendingUp,
  PauseCircle,
  X,
} from "lucide-react"

const DashboardPage = () => {
  // Timer state
  const [time, setTime] = useState(0)
  const [isTracking, setIsTracking] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  // UI state
  const [showHamburgerMenu, setShowHamburgerMenu] = useState(false)
  const [showTaskPanel, setShowTaskPanel] = useState(false)
  const [showReportsPanel, setShowReportsPanel] = useState(false)
  const [showSettingsPanel, setShowSettingsPanel] = useState(false)
  const [showProjectPanel, setShowProjectPanel] = useState(false)

  // Modal state
  const [showCreateTaskModal, setShowCreateTaskModal] = useState(false)
  const [showCreateProjectModal, setShowCreateProjectModal] = useState(false)

  // Task state
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Design Homepage",
      description: "Create wireframes and mockups",
      status: "in-progress",
      priority: "high",
    },
    {
      id: 2,
      title: "API Integration",
      description: "Connect frontend with backend",
      status: "todo",
      priority: "medium",
    },
    { id: 3, title: "Testing", description: "Write unit tests", status: "completed", priority: "low" },
  ])
  const [selectedTask, setSelectedTask] = useState(tasks[0])
  const [newTask, setNewTask] = useState({ title: "", description: "", priority: "medium" })

  // Project state
  const [projects, setProjects] = useState([
    { id: 1, name: "E-commerce Website", client: "TechCorp", progress: 75, deadline: "2024-02-15", status: "active" },
    { id: 2, name: "Mobile App", client: "StartupXYZ", progress: 45, deadline: "2024-03-01", status: "active" },
    { id: 3, name: "Dashboard Redesign", client: "BigCorp", progress: 90, deadline: "2024-01-30", status: "active" },
    { id: 4, name: "Marketing Site", client: "Agency", progress: 30, deadline: "2024-04-15", status: "active" },
    { id: 5, name: "Blog Platform", client: "MediaCo", progress: 60, deadline: "2024-03-20", status: "active" },
  ])
  const [selectedProject, setSelectedProject] = useState(projects[0])
  const [currentProjectPage, setCurrentProjectPage] = useState(1)
  const [newProject, setNewProject] = useState({ name: "", client: "", deadline: "" })

  // Profile state
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john@example.com",
    avatar: "/professional-profile-avatar.png",
    company: "Tech Solutions Inc.",
    role: "Senior Developer",
  })

  // Timer functionality
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isTracking && !isPaused) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isTracking, isPaused])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours}h ${minutes}m ${secs}s`
  }

  const handleStartStop = () => {
    if (!isTracking) {
      setIsTracking(true)
      setIsPaused(false)
    } else {
      setIsTracking(false)
      setIsPaused(false)
    }
  }

  const handlePause = () => {
    setIsPaused(!isPaused)
  }

  const handleReset = () => {
    setTime(0)
    setIsTracking(false)
    setIsPaused(false)
  }

  const handleSync = () => {
    // Simulate sync animation
    const button = document.querySelector(".sync-button")
    button?.classList.add("animate-spin")
    setTimeout(() => {
      button?.classList.remove("animate-spin")
    }, 1000)
  }

  // Panel toggle functions
  const handleToggleTaskPanel = () => {
    setShowTaskPanel(!showTaskPanel)
    setShowReportsPanel(false)
    setShowSettingsPanel(false)
    setShowProjectPanel(false)
  }

  const handleToggleReportsPanel = () => {
    setShowReportsPanel(!showReportsPanel)
    setShowTaskPanel(false)
    setShowSettingsPanel(false)
    setShowProjectPanel(false)
  }

  const handleToggleSettingsPanel = () => {
    setShowSettingsPanel(!showSettingsPanel)
    setShowTaskPanel(false)
    setShowReportsPanel(false)
    setShowProjectPanel(false)
  }

  const handleToggleProjectPanel = () => {
    setShowProjectPanel(!showProjectPanel)
    setShowTaskPanel(false)
    setShowReportsPanel(false)
    setShowSettingsPanel(false)
  }

  // Task functions
  const handleCreateTask = () => {
    if (newTask.title.trim()) {
      const task = {
        id: tasks.length + 1,
        title: newTask.title,
        description: newTask.description,
        status: "todo" as const,
        priority: newTask.priority as "high" | "medium" | "low",
      }
      setTasks([...tasks, task])
      setNewTask({ title: "", description: "", priority: "medium" })
      setShowCreateTaskModal(false)
    }
  }

  const handleDeleteTask = (taskId: number) => {
    setTasks(tasks.filter((task) => task.id !== taskId))
    if (selectedTask?.id === taskId) {
      setSelectedTask(tasks.find((task) => task.id !== taskId) || null)
    }
  }

  // Project functions
  const handleCreateProject = () => {
    if (newProject.name.trim()) {
      const project = {
        id: projects.length + 1,
        name: newProject.name,
        client: newProject.client,
        progress: 0,
        deadline: newProject.deadline,
        status: "active" as const,
      }
      setProjects([...projects, project])
      setNewProject({ name: "", client: "", deadline: "" })
      setShowCreateProjectModal(false)
    }
  }

  const handleDeleteProject = (projectId: number) => {
    setProjects(projects.filter((project) => project.id !== projectId))
    if (selectedProject?.id === projectId) {
      setSelectedProject(projects.find((project) => project.id !== projectId) || null)
    }
  }

  const projectsPerPage = 4
  const totalPages = Math.ceil(projects.length / projectsPerPage)
  const currentProjects = projects.slice(
    (currentProjectPage - 1) * projectsPerPage,
    currentProjectPage * projectsPerPage,
  )

  const anyPanelOpen = showTaskPanel || showReportsPanel || showSettingsPanel || showProjectPanel

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 w-[800px] h-[600px] overflow-hidden relative">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 p-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowHamburgerMenu(!showHamburgerMenu)}
                className="hover:bg-[#1DAC9C]/10 transition-all duration-200 hover:scale-105"
              >
                <Menu
                  className={`h-5 w-5 text-[#1DAC9C] transition-transform duration-300 ${showHamburgerMenu ? "rotate-90" : ""}`}
                />
              </Button>

              {/* Hamburger Dropdown */}
              {showHamburgerMenu && (
                <div
                  className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-[99999]"
                  style={{ zIndex: 999999, isolation: "isolate" }}
                >
                  <button
                    onClick={() => {
                      handleToggleTaskPanel()
                      setShowHamburgerMenu(false)
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3 transition-all duration-200 hover:translate-x-1"
                  >
                    <CheckSquare className="h-4 w-4 text-[#1DAC9C]" />
                    <span className="text-gray-700">Tasks</span>
                  </button>
                  <button
                    onClick={() => {
                      handleToggleProjectPanel()
                      setShowHamburgerMenu(false)
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3 transition-all duration-200 hover:translate-x-1"
                  >
                    <Folder className="h-4 w-4 text-[#1DAC9C]" />
                    <span className="text-gray-700">Projects</span>
                  </button>
                  <button
                    onClick={() => {
                      handleToggleReportsPanel()
                      setShowHamburgerMenu(false)
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3 transition-all duration-200 hover:translate-x-1"
                  >
                    <BarChart3 className="h-4 w-4 text-[#1DAC9C]" />
                    <span className="text-gray-700">Reports</span>
                  </button>
                  <button
                    onClick={() => {
                      handleToggleSettingsPanel()
                      setShowHamburgerMenu(false)
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3 transition-all duration-200 hover:translate-x-1"
                  >
                    <Settings className="h-4 w-4 text-[#1DAC9C]" />
                    <span className="text-gray-700">Settings</span>
                  </button>
                  <div className="border-t border-gray-200 my-2"></div>
                  <button
                    onClick={() => {
                      // Handle logout
                      setShowHamburgerMenu(false)
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-red-50 flex items-center gap-3 transition-all duration-200 hover:translate-x-1"
                  >
                    <LogOut className="h-4 w-4 text-red-500" />
                    <span className="text-red-600">Logout</span>
                  </button>
                </div>
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#1DAC9C] rounded-lg flex items-center justify-center">
                <Clock className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-800">Apploye</h1>
            </div>
          </div>
          <Button
            onClick={handleSync}
            variant="outline"
            size="sm"
            className="sync-button hover:bg-[#1DAC9C]/10 border-[#1DAC9C]/20 transition-all duration-200 bg-transparent"
          >
            <RefreshCw className="h-4 w-4 mr-2 text-[#1DAC9C]" />
            Sync Today
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className={`p-6 transition-all duration-300 ${anyPanelOpen ? "transform translate-y-2 blur-sm" : ""}`}>
        {/* Timer Section */}
        <div className="text-center mb-8">
          <div
            className={`text-6xl font-mono font-bold text-gray-800 mb-4 transition-all duration-300 ${isTracking && !isPaused ? "animate-pulse" : ""}`}
          >
            {formatTime(time)}
          </div>

          <div className="flex justify-center gap-3 mb-6">
            <Button
              onClick={handleStartStop}
              className={`px-8 py-3 text-lg font-semibold transition-all duration-300 hover:scale-105 ${
                isTracking ? "bg-red-500 hover:bg-red-600 text-white" : "bg-[#1DAC9C] hover:bg-[#1DAC9C]/90 text-white"
              }`}
            >
              {isTracking ? (
                <>
                  <Square className="h-5 w-5 mr-2" />
                  Stop
                </>
              ) : (
                <>
                  <Play className="h-5 w-5 mr-2" />
                  Start
                </>
              )}
            </Button>

            {isTracking && (
              <Button
                onClick={handlePause}
                variant="outline"
                className="px-6 py-3 text-lg border-[#1DAC9C] text-[#1DAC9C] hover:bg-[#1DAC9C]/10 transition-all duration-300 bg-transparent"
              >
                <Pause className="h-5 w-5 mr-2" />
                {isPaused ? "Resume" : "Pause"}
              </Button>
            )}

            <Button
              onClick={handleReset}
              variant="outline"
              className="px-6 py-3 text-lg border-gray-300 text-gray-600 hover:bg-gray-50 transition-all duration-300 bg-transparent"
            >
              Reset
            </Button>
          </div>

          {/* Current Task and Project Display */}
          <div className="flex gap-3 justify-center mb-6">
            <div className="flex-1 max-w-xs">
              <div className="bg-gradient-to-r from-[#1DAC9C]/10 to-[#1DAC9C]/5 border border-[#1DAC9C]/20 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <CheckSquare className="h-4 w-4 text-[#1DAC9C]" />
                  <span className="text-sm font-medium text-gray-600">Current Task</span>
                </div>
                <p className="text-sm font-semibold text-gray-800 truncate">
                  {selectedTask ? selectedTask.title : "No task selected"}
                </p>
              </div>
            </div>

            <div className="flex-1 max-w-xs">
              <div className="bg-gradient-to-r from-blue-50 to-blue-25 border border-blue-200 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Folder className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-gray-600">Current Project</span>
                </div>
                <p className="text-sm font-semibold text-gray-800 truncate">
                  {selectedProject ? selectedProject.name : "No project selected"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Today's Summary */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="bg-gradient-to-br from-[#1DAC9C]/10 to-[#1DAC9C]/5 border-[#1DAC9C]/20 hover:shadow-lg transition-all duration-300 hover:scale-105">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#1DAC9C]" />
                Today's Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-800">7h 32m</div>
              <p className="text-xs text-gray-500 mt-1">+2h from yesterday</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-25 border-green-200 hover:shadow-lg transition-all duration-300 hover:scale-105">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                <CheckSquare className="h-4 w-4 text-green-600" />
                Tasks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-800">
                {tasks.filter((t) => t.status === "completed").length}/{tasks.length}
              </div>
              <p className="text-xs text-gray-500 mt-1">Completed today</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-25 border-blue-200 hover:shadow-lg transition-all duration-300 hover:scale-105">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                <Folder className="h-4 w-4 text-blue-600" />
                Projects
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-800">
                {projects.filter((p) => p.status === "active").length}
              </div>
              <p className="text-xs text-gray-500 mt-1">Active projects</p>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Task Panel */}
      {showTaskPanel && (
        <div className="fixed top-0 right-0 w-[400px] h-full bg-white shadow-2xl border-l border-gray-200 z-50 transform transition-transform duration-300 backdrop-blur-sm">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <CheckSquare className="h-5 w-5 text-[#1DAC9C]" />
              Task Management
            </h2>
            <Button variant="ghost" size="sm" onClick={() => setShowTaskPanel(false)} className="hover:bg-gray-100">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex gap-4 text-sm">
                <span className="text-gray-600">
                  <span className="font-semibold text-[#1DAC9C]">
                    {tasks.filter((t) => t.status === "completed").length}
                  </span>{" "}
                  Completed
                </span>
                <span className="text-gray-600">
                  <span className="font-semibold text-orange-500">
                    {tasks.filter((t) => t.status === "in-progress").length}
                  </span>{" "}
                  In Progress
                </span>
              </div>
              <Button
                onClick={() => setShowCreateTaskModal(true)}
                size="sm"
                className="bg-[#1DAC9C] hover:bg-[#1DAC9C]/90 text-white"
              >
                <Plus className="h-4 w-4 mr-1" />
                Create Task
              </Button>
            </div>

            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {tasks.map((task, index) => (
                <div
                  key={task.id}
                  className={`p-4 rounded-lg border transition-all duration-200 hover:shadow-md cursor-pointer transform hover:scale-[1.02] ${
                    selectedTask?.id === task.id
                      ? "border-[#1DAC9C] bg-[#1DAC9C]/5 shadow-md"
                      : "border-gray-200 hover:border-[#1DAC9C]/50"
                  }`}
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animation: "slideInRight 0.3s ease-out forwards",
                  }}
                  onClick={() => setSelectedTask(task)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-800 text-sm">{task.title}</h3>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          task.priority === "high"
                            ? "destructive"
                            : task.priority === "medium"
                              ? "default"
                              : "secondary"
                        }
                        className="text-xs"
                      >
                        {task.priority}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDeleteTask(task.id)
                        }}
                        className="h-6 w-6 p-0 hover:bg-red-100 hover:text-red-600"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{task.description}</p>
                  <Badge
                    variant={
                      task.status === "completed" ? "default" : task.status === "in-progress" ? "secondary" : "outline"
                    }
                    className="text-xs"
                  >
                    {task.status}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Reports Panel */}
      {showReportsPanel && (
        <div className="fixed top-0 right-0 w-[400px] h-full bg-white shadow-2xl border-l border-gray-200 z-50 transform transition-transform duration-300">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-[#1DAC9C]" />
              Time Reports
            </h2>
            <Button variant="ghost" size="sm" onClick={() => setShowReportsPanel(false)} className="hover:bg-gray-100">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="p-6 space-y-6 max-h-[500px] overflow-y-auto">
            {/* Time Overview */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-gradient-to-br from-[#1DAC9C]/10 to-[#1DAC9C]/5 border-[#1DAC9C]/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-[#1DAC9C]" />
                    <span className="text-sm font-medium text-gray-600">Total Time</span>
                  </div>
                  <div className="text-2xl font-bold text-gray-800">42h 15m</div>
                  <p className="text-xs text-gray-500">This week</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-50 to-orange-25 border-orange-200">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <PauseCircle className="h-4 w-4 text-orange-500" />
                    <span className="text-sm font-medium text-gray-600">Idle Time</span>
                  </div>
                  <div className="text-2xl font-bold text-gray-800">3h 45m</div>
                  <p className="text-xs text-gray-500">This week</p>
                </CardContent>
              </Card>
            </div>

            {/* Weekly Activity */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-[#1DAC9C]" />
                Weekly Activity
              </h3>
              <div className="space-y-3">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => {
                  const hours = [8.5, 7.2, 9.1, 6.8, 8.0, 2.5, 0][index]
                  const efficiency = [92, 88, 95, 85, 90, 75, 0][index]
                  return (
                    <div key={day} className="flex items-center gap-3">
                      <div className="w-8 text-sm font-medium text-gray-600">{day}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-700">{hours}h</span>
                          <div className="flex items-center gap-1">
                            <BarChart3 className="h-3 w-3 text-[#1DAC9C]" />
                            <span className="text-xs text-gray-500">{efficiency}%</span>
                          </div>
                        </div>
                        <Progress value={(hours / 10) * 100} className="h-2" />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Activity Breakdown */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-4">Activity Breakdown</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Development</span>
                  <span className="text-sm font-semibold text-gray-800">65%</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Meetings</span>
                  <span className="text-sm font-semibold text-gray-800">20%</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Planning</span>
                  <span className="text-sm font-semibold text-gray-800">15%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Settings Panel */}
      {showSettingsPanel && (
        <div className="fixed top-0 right-0 w-[400px] h-full bg-white shadow-2xl border-l border-gray-200 z-50 transform transition-transform duration-300">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Settings className="h-5 w-5 text-[#1DAC9C]" />
              Settings
            </h2>
            <Button variant="ghost" size="sm" onClick={() => setShowSettingsPanel(false)} className="hover:bg-gray-100">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="p-6 space-y-6 max-h-[500px] overflow-y-auto">
            {/* Profile Section */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-4">Profile</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={profile.avatar || "/placeholder.svg"} alt={profile.name} />
                      <AvatarFallback>
                        {profile.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <Button
                      size="sm"
                      className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-[#1DAC9C] hover:bg-[#1DAC9C]/90 p-0"
                    >
                      <Camera className="h-3 w-3 text-white" />
                    </Button>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{profile.name}</h4>
                    <p className="text-sm text-gray-600">{profile.role}</p>
                    <p className="text-xs text-gray-500">{profile.company}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                      Name
                    </Label>
                    <Input
                      id="name"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Work Preferences */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-4">Work Preferences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="auto-start" className="text-sm font-medium text-gray-700">
                    Auto-start timer
                  </Label>
                  <Switch id="auto-start" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="notifications" className="text-sm font-medium text-gray-700">
                    Break reminders
                  </Label>
                  <Switch id="notifications" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="idle-detection" className="text-sm font-medium text-gray-700">
                    Idle detection
                  </Label>
                  <Switch id="idle-detection" defaultChecked />
                </div>
              </div>
            </div>

            {/* App Settings */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-4">App Settings</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="timezone" className="text-sm font-medium text-gray-700">
                    Timezone
                  </Label>
                  <Select defaultValue="utc-5">
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="utc-5">UTC-5 (Eastern)</SelectItem>
                      <SelectItem value="utc-6">UTC-6 (Central)</SelectItem>
                      <SelectItem value="utc-7">UTC-7 (Mountain)</SelectItem>
                      <SelectItem value="utc-8">UTC-8 (Pacific)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="work-hours" className="text-sm font-medium text-gray-700">
                    Working Hours
                  </Label>
                  <div className="flex gap-2 mt-1">
                    <Input placeholder="9:00 AM" className="flex-1" />
                    <span className="self-center text-gray-500">to</span>
                    <Input placeholder="5:00 PM" className="flex-1" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Project Panel */}
      {showProjectPanel && (
        <div className="fixed top-0 right-0 w-[400px] h-full bg-white shadow-2xl border-l border-gray-200 z-50 transform transition-transform duration-300">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Folder className="h-5 w-5 text-[#1DAC9C]" />
              Project Management
            </h2>
            <Button variant="ghost" size="sm" onClick={() => setShowProjectPanel(false)} className="hover:bg-gray-100">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="text-sm text-gray-600">
                <span className="font-semibold text-[#1DAC9C]">{projects.length}</span> Total Projects
              </div>
              <Button
                onClick={() => setShowCreateProjectModal(true)}
                size="sm"
                className="bg-[#1DAC9C] hover:bg-[#1DAC9C]/90 text-white"
              >
                <Plus className="h-4 w-4 mr-1" />
                Create Project
              </Button>
            </div>

            <div className="space-y-3 max-h-[350px] overflow-y-auto mb-4">
              {currentProjects.map((project, index) => (
                <div
                  key={project.id}
                  className={`p-4 rounded-lg border transition-all duration-200 hover:shadow-md cursor-pointer transform hover:scale-[1.02] ${
                    selectedProject?.id === project.id
                      ? "border-[#1DAC9C] bg-[#1DAC9C]/5 shadow-md"
                      : "border-gray-200 hover:border-[#1DAC9C]/50"
                  }`}
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 text-sm mb-1">{project.name}</h3>
                      <p className="text-xs text-gray-600">Client: {project.client}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeleteProject(project.id)
                      }}
                      className="h-6 w-6 p-0 hover:bg-red-100 hover:text-red-600"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-semibold text-gray-800">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Deadline</span>
                      <span className="text-gray-800">{project.deadline}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentProjectPage(Math.max(1, currentProjectPage - 1))}
                  disabled={currentProjectPage === 1}
                  className="text-xs"
                >
                  Previous
                </Button>
                <span className="text-xs text-gray-600">
                  Page {currentProjectPage} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentProjectPage(Math.min(totalPages, currentProjectPage + 1))}
                  disabled={currentProjectPage === totalPages}
                  className="text-xs"
                >
                  Next
                </Button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Create Task Modal */}
      <Dialog open={showCreateTaskModal} onOpenChange={setShowCreateTaskModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckSquare className="h-5 w-5 text-[#1DAC9C]" />
              Create New Task
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="task-title">Title</Label>
              <Input
                id="task-title"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                placeholder="Enter task title"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="task-description">Description</Label>
              <Textarea
                id="task-description"
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                placeholder="Enter task description"
                className="mt-1"
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="task-priority">Priority</Label>
              <Select value={newTask.priority} onValueChange={(value) => setNewTask({ ...newTask, priority: value })}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2 pt-4">
              <Button onClick={handleCreateTask} className="flex-1 bg-[#1DAC9C] hover:bg-[#1DAC9C]/90">
                Create Task
              </Button>
              <Button variant="outline" onClick={() => setShowCreateTaskModal(false)} className="flex-1">
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Project Modal */}
      <Dialog open={showCreateProjectModal} onOpenChange={setShowCreateProjectModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Folder className="h-5 w-5 text-[#1DAC9C]" />
              Create New Project
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="project-name">Project Name</Label>
              <Input
                id="project-name"
                value={newProject.name}
                onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                placeholder="Enter project name"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="project-client">Client</Label>
              <Input
                id="project-client"
                value={newProject.client}
                onChange={(e) => setNewProject({ ...newProject, client: e.target.value })}
                placeholder="Enter client name"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="project-deadline">Deadline</Label>
              <Input
                id="project-deadline"
                type="date"
                value={newProject.deadline}
                onChange={(e) => setNewProject({ ...newProject, deadline: e.target.value })}
                className="mt-1"
              />
            </div>
            <div className="flex gap-2 pt-4">
              <Button onClick={handleCreateProject} className="flex-1 bg-[#1DAC9C] hover:bg-[#1DAC9C]/90">
                Create Project
              </Button>
              <Button variant="outline" onClick={() => setShowCreateProjectModal(false)} className="flex-1">
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default DashboardPage
