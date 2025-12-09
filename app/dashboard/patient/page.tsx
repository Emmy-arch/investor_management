"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Calendar,
  Clock,
  FileText,
  Bell,
  Plus,
  Download,
  MessageSquare,
  Star,
  ChevronLeft,
  ChevronRight,
  Send,
  CalendarIcon,
} from "lucide-react"

export default function PatientDashboard() {
  const [currentUpcomingPage, setCurrentUpcomingPage] = useState(1)
  const [currentPastPage, setCurrentPastPage] = useState(1)
  const [isRescheduleOpen, setIsRescheduleOpen] = useState(false)
  const [isMessageOpen, setIsMessageOpen] = useState(false)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null)
  const [messageText, setMessageText] = useState("")
  const [rescheduleDate, setRescheduleDate] = useState("")
  const [rescheduleTime, setRescheduleTime] = useState("")

  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false)
  const [isEditEmergencyOpen, setIsEditEmergencyOpen] = useState(false)
  const [isViewRecordOpen, setIsViewRecordOpen] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState<any>(null)

  // Profile form states
  const [profileForm, setProfileForm] = useState({
    firstName: "John",
    lastName: "Doe",
    dateOfBirth: "1985-03-15",
    phone: "+1 (555) 123-4567",
    email: "john.doe@email.com",
    address: "123 Main Street, City, State 12345",
  })

  const [emergencyForm, setEmergencyForm] = useState({
    name: "Jane Doe",
    relationship: "Spouse",
    phone: "+1 (555) 234-5678",
  })

  const itemsPerPage = 5

  // Extended upcoming appointments data
  const upcomingAppointments = [
    {
      id: 1,
      doctor: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      date: "Jan 16, 2024",
      time: "10:00 AM",
      type: "Follow-up",
      status: "confirmed",
      location: "Room 205",
      reason: "Cardiac check-up and medication review",
      notes: "Please bring your current medications list",
    },
    {
      id: 2,
      doctor: "Dr. Michael Chen",
      specialty: "Pediatrician",
      date: "Jan 20, 2024",
      time: "2:30 PM",
      type: "Consultation",
      status: "confirmed",
      location: "Room 301",
      reason: "Annual physical examination",
      notes: "Fasting required - no food 8 hours before appointment",
    },
    {
      id: 3,
      doctor: "Dr. Emily Rodriguez",
      specialty: "Emergency Medicine",
      date: "Jan 22, 2024",
      time: "9:00 AM",
      type: "Follow-up",
      status: "pending",
      location: "Room 102",
      reason: "Post-emergency care follow-up",
      notes: "Bring discharge summary from previous visit",
    },
    {
      id: 4,
      doctor: "Dr. James Wilson",
      specialty: "Orthopedic Surgeon",
      date: "Jan 25, 2024",
      time: "11:30 AM",
      type: "Consultation",
      status: "confirmed",
      location: "Room 404",
      reason: "Knee pain evaluation",
      notes: "Wear comfortable clothing for physical examination",
    },
    {
      id: 5,
      doctor: "Dr. Lisa Thompson",
      specialty: "Neurologist",
      date: "Jan 28, 2024",
      time: "3:00 PM",
      type: "Follow-up",
      status: "confirmed",
      location: "Room 505",
      reason: "Migraine treatment follow-up",
      notes: "Keep headache diary for the past week",
    },
    {
      id: 6,
      doctor: "Dr. David Kumar",
      specialty: "Ophthalmologist",
      date: "Feb 2, 2024",
      time: "1:00 PM",
      type: "Consultation",
      status: "pending",
      location: "Room 201",
      reason: "Vision screening and eye examination",
      notes: "Avoid wearing contact lenses on the day of appointment",
    },
    {
      id: 7,
      doctor: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      date: "Feb 5, 2024",
      time: "4:00 PM",
      type: "Follow-up",
      status: "confirmed",
      location: "Room 205",
      reason: "Blood pressure monitoring",
      notes: "Take medications as prescribed",
    },
  ]

  // Extended past appointments data
  const pastAppointments = [
    {
      id: 8,
      doctor: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      date: "Jan 10, 2024",
      time: "10:00 AM",
      type: "Consultation",
      status: "completed",
      rating: 5,
      location: "Room 205",
      reason: "Chest pain evaluation",
      diagnosis: "Mild hypertension",
      treatment: "Prescribed medication and lifestyle changes",
    },
    {
      id: 9,
      doctor: "Dr. Emily Rodriguez",
      specialty: "Emergency Medicine",
      date: "Dec 15, 2023",
      time: "3:00 PM",
      type: "Emergency",
      status: "completed",
      rating: 5,
      location: "Emergency Room",
      reason: "Severe headache",
      diagnosis: "Tension headache",
      treatment: "Pain medication and rest",
    },
    {
      id: 10,
      doctor: "Dr. Michael Chen",
      specialty: "Pediatrician",
      date: "Dec 8, 2023",
      time: "11:00 AM",
      type: "Check-up",
      status: "completed",
      rating: 4,
      location: "Room 301",
      reason: "Annual physical",
      diagnosis: "Healthy",
      treatment: "Continue current health routine",
    },
    {
      id: 11,
      doctor: "Dr. James Wilson",
      specialty: "Orthopedic Surgeon",
      date: "Nov 22, 2023",
      time: "2:00 PM",
      type: "Consultation",
      status: "completed",
      rating: 5,
      location: "Room 404",
      reason: "Knee injury",
      diagnosis: "Minor ligament strain",
      treatment: "Physical therapy recommended",
    },
    {
      id: 12,
      doctor: "Dr. Lisa Thompson",
      specialty: "Neurologist",
      date: "Nov 10, 2023",
      time: "9:30 AM",
      type: "Follow-up",
      status: "completed",
      rating: 4,
      location: "Room 505",
      reason: "Migraine follow-up",
      diagnosis: "Improved condition",
      treatment: "Continue current medication",
    },
    {
      id: 13,
      doctor: "Dr. David Kumar",
      specialty: "Ophthalmologist",
      date: "Oct 28, 2023",
      time: "1:30 PM",
      type: "Consultation",
      status: "completed",
      rating: 5,
      location: "Room 201",
      reason: "Vision problems",
      diagnosis: "Mild myopia",
      treatment: "Prescribed corrective lenses",
    },
    {
      id: 14,
      doctor: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      date: "Oct 15, 2023",
      time: "4:30 PM",
      type: "Follow-up",
      status: "completed",
      rating: 5,
      location: "Room 205",
      reason: "Blood pressure check",
      diagnosis: "Well controlled",
      treatment: "Continue current medication",
    },
  ]

  const notifications = [
    {
      id: 1,
      type: "appointment",
      title: "Appointment Confirmed",
      message: "Your appointment with Dr. Sarah Johnson has been confirmed for Jan 16, 2024 at 10:00 AM",
      time: "2 hours ago",
      read: false,
    },
    {
      id: 2,
      type: "reminder",
      title: "Appointment Reminder",
      message: "Don't forget your appointment tomorrow at 10:00 AM with Dr. Sarah Johnson",
      time: "1 day ago",
      read: true,
    },
    {
      id: 3,
      type: "result",
      title: "Test Results Available",
      message: "Your blood test results are now available in your medical records",
      time: "3 days ago",
      read: true,
    },
  ]

  const medicalRecords = [
    {
      id: 1,
      title: "Blood Test Results",
      date: "Jan 10, 2024",
      doctor: "Dr. Sarah Johnson",
      type: "Lab Report",
    },
    {
      id: 2,
      title: "Cardiology Consultation",
      date: "Jan 10, 2024",
      doctor: "Dr. Sarah Johnson",
      type: "Consultation Notes",
    },
    {
      id: 3,
      title: "Emergency Visit Report",
      date: "Dec 15, 2023",
      doctor: "Dr. Emily Rodriguez",
      type: "Emergency Report",
    },
  ]

  // Pagination logic
  const paginateUpcoming = (appointments: any[], page: number) => {
    const startIndex = (page - 1) * itemsPerPage
    return appointments.slice(startIndex, startIndex + itemsPerPage)
  }

  const paginatePast = (appointments: any[], page: number) => {
    const startIndex = (page - 1) * itemsPerPage
    return appointments.slice(startIndex, startIndex + itemsPerPage)
  }

  const totalUpcomingPages = Math.ceil(upcomingAppointments.length / itemsPerPage)
  const totalPastPages = Math.ceil(pastAppointments.length / itemsPerPage)

  const currentUpcomingAppointments = paginateUpcoming(upcomingAppointments, currentUpcomingPage)
  const currentPastAppointments = paginatePast(pastAppointments, currentPastPage)

  // Button handlers
  const handleReschedule = (appointment: any) => {
    setSelectedAppointment(appointment)
    setIsRescheduleOpen(true)
  }

  const handleMessage = (appointment: any) => {
    setSelectedAppointment(appointment)
    setIsMessageOpen(true)
  }

  const handleViewDetails = (appointment: any) => {
    setSelectedAppointment(appointment)
    setIsDetailsOpen(true)
  }

  const handleBookAgain = (appointment: any) => {
    // Store appointment data in sessionStorage for pre-filling the form
    sessionStorage.setItem(
      "bookAgainDoctor",
      JSON.stringify({
        doctorId: appointment.id,
        doctorName: appointment.doctor,
        specialty: appointment.specialty,
      }),
    )
    window.location.href = "/appointment"
  }

  const handleSendMessage = () => {
    if (messageText.trim()) {
      alert(`Message sent to ${selectedAppointment?.doctor}: "${messageText}"`)
      setMessageText("")
      setIsMessageOpen(false)
    }
  }

  const handleRescheduleSubmit = () => {
    if (rescheduleDate && rescheduleTime) {
      alert(`Reschedule request sent for ${selectedAppointment?.doctor} on ${rescheduleDate} at ${rescheduleTime}`)
      setRescheduleDate("")
      setRescheduleTime("")
      setIsRescheduleOpen(false)
    }
  }

  // Medical records handlers
  const handleViewRecord = (record: any) => {
    setSelectedRecord(record)
    setIsViewRecordOpen(true)
  }

  const handleDownloadRecord = (record: any) => {
    // Simulate file download
    const link = document.createElement("a")
    link.href = "#"
    link.download = `${record.title.replace(/\s+/g, "_")}_${record.date}.pdf`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    alert(`Downloading ${record.title}...`)
  }

  // Profile handlers
  const handleEditProfile = () => {
    setIsEditProfileOpen(true)
  }

  const handleEditEmergency = () => {
    setIsEditEmergencyOpen(true)
  }

  const handleSaveProfile = () => {
    alert("Profile updated successfully!")
    setIsEditProfileOpen(false)
  }

  const handleSaveEmergency = () => {
    alert("Emergency contact updated successfully!")
    setIsEditEmergencyOpen(false)
  }

  // Book appointment handler
  const handleBookAppointment = () => {
    window.location.href = "/appointment"
  }

  const availableTimes = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"]

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="w-12 h-12">
                <AvatarImage src="/placeholder.svg?height=48&width=48" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Welcome, John Doe</h1>
                <p className="text-gray-600">Patient ID: #12345</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button className="bg-red-600 hover:bg-red-700" onClick={handleBookAppointment}>
                <Plus className="w-4 h-4 mr-2" />
                Book Appointment
              </Button>
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
                <Badge variant="destructive" className="ml-2 px-1.5 py-0.5 text-xs">
                  1
                </Badge>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Upcoming Appointments</p>
                  <p className="text-3xl font-bold text-gray-900">{upcomingAppointments.length}</p>
                </div>
                <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                  <Calendar className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Medical Records</p>
                  <p className="text-3xl font-bold text-gray-900">{medicalRecords.length}</p>
                </div>
                <div className="p-3 rounded-full bg-green-100 text-green-600">
                  <FileText className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Unread Notifications</p>
                  <p className="text-3xl font-bold text-gray-900">{notifications.filter((n) => !n.read).length}</p>
                </div>
                <div className="p-3 rounded-full bg-orange-100 text-orange-600">
                  <Bell className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="appointments" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="appointments">Appointments</TabsTrigger>
            <TabsTrigger value="records">Medical Records</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="appointments">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Upcoming Appointments */}
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Appointments</CardTitle>
                  <CardDescription>Your scheduled appointments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {currentUpcomingAppointments.map((appointment) => (
                      <div key={appointment.id} className="p-4 border rounded-lg bg-blue-50 border-blue-200">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="font-medium text-gray-900">{appointment.doctor}</p>
                            <p className="text-sm text-gray-600">{appointment.specialty}</p>
                          </div>
                          <Badge variant={appointment.status === "confirmed" ? "default" : "secondary"}>
                            {appointment.status}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                          <div className="flex items-center space-x-4">
                            <span className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              {appointment.date}
                            </span>
                            <span className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              {appointment.time}
                            </span>
                          </div>
                          <span>{appointment.location}</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleReschedule(appointment)}>
                            Reschedule
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleMessage(appointment)}>
                            <MessageSquare className="w-4 h-4 mr-1" />
                            Message Doctor
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleViewDetails(appointment)}>
                            View Details
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pagination for Upcoming Appointments */}
                  {totalUpcomingPages > 1 && (
                    <div className="flex items-center justify-between mt-6">
                      <div className="text-sm text-gray-600">
                        Showing {(currentUpcomingPage - 1) * itemsPerPage + 1} to{" "}
                        {Math.min(currentUpcomingPage * itemsPerPage, upcomingAppointments.length)} of{" "}
                        {upcomingAppointments.length} appointments
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCurrentUpcomingPage((prev) => Math.max(prev - 1, 1))}
                          disabled={currentUpcomingPage === 1}
                        >
                          <ChevronLeft className="w-4 h-4" />
                          Previous
                        </Button>
                        <div className="flex items-center space-x-1">
                          {Array.from({ length: totalUpcomingPages }, (_, i) => i + 1).map((page) => (
                            <Button
                              key={page}
                              variant={currentUpcomingPage === page ? "default" : "outline"}
                              size="sm"
                              className="w-8 h-8 p-0"
                              onClick={() => setCurrentUpcomingPage(page)}
                            >
                              {page}
                            </Button>
                          ))}
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCurrentUpcomingPage((prev) => Math.min(prev + 1, totalUpcomingPages))}
                          disabled={currentUpcomingPage === totalUpcomingPages}
                        >
                          Next
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Past Appointments */}
              <Card>
                <CardHeader>
                  <CardTitle>Past Appointments</CardTitle>
                  <CardDescription>Your appointment history</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {currentPastAppointments.map((appointment) => (
                      <div key={appointment.id} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="font-medium text-gray-900">{appointment.doctor}</p>
                            <p className="text-sm text-gray-600">{appointment.specialty}</p>
                          </div>
                          <Badge variant="outline">{appointment.status}</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                          <div className="flex items-center space-x-4">
                            <span className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              {appointment.date}
                            </span>
                            <span className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              {appointment.time}
                            </span>
                          </div>
                          <div className="flex items-center">
                            {[...Array(appointment.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                            ))}
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleViewDetails(appointment)}>
                            View Details
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleBookAgain(appointment)}>
                            Book Again
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pagination for Past Appointments */}
                  {totalPastPages > 1 && (
                    <div className="flex items-center justify-between mt-6">
                      <div className="text-sm text-gray-600">
                        Showing {(currentPastPage - 1) * itemsPerPage + 1} to{" "}
                        {Math.min(currentPastPage * itemsPerPage, pastAppointments.length)} of {pastAppointments.length}{" "}
                        appointments
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCurrentPastPage((prev) => Math.max(prev - 1, 1))}
                          disabled={currentPastPage === 1}
                        >
                          <ChevronLeft className="w-4 h-4" />
                          Previous
                        </Button>
                        <div className="flex items-center space-x-1">
                          {Array.from({ length: totalPastPages }, (_, i) => i + 1).map((page) => (
                            <Button
                              key={page}
                              variant={currentPastPage === page ? "default" : "outline"}
                              size="sm"
                              className="w-8 h-8 p-0"
                              onClick={() => setCurrentPastPage(page)}
                            >
                              {page}
                            </Button>
                          ))}
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCurrentPastPage((prev) => Math.min(prev + 1, totalPastPages))}
                          disabled={currentPastPage === totalPastPages}
                        >
                          Next
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="records">
            <Card>
              <CardHeader>
                <CardTitle>Medical Records</CardTitle>
                <CardDescription>Your medical documents and test results</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {medicalRecords.map((record) => (
                    <div
                      key={record.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <FileText className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{record.title}</p>
                          <p className="text-sm text-gray-600">
                            {record.doctor} • {record.date}
                          </p>
                          <Badge variant="secondary" className="mt-1">
                            {record.type}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" onClick={() => handleDownloadRecord(record)}>
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleViewRecord(record)}>
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Stay updated with your healthcare information</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 border rounded-lg ${
                        !notification.read ? "bg-blue-50 border-blue-200" : "bg-white"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <p className="font-medium text-gray-900">{notification.title}</p>
                            {!notification.read && <div className="w-2 h-2 bg-blue-600 rounded-full"></div>}
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                          <p className="text-xs text-gray-500">{notification.time}</p>
                        </div>
                        <Button variant="ghost" size="sm">
                          Mark as Read
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Manage your personal details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Full Name</p>
                      <p className="text-gray-900">
                        {profileForm.firstName} {profileForm.lastName}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600">Date of Birth</p>
                      <p className="text-gray-900">March 15, 1985</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Phone</p>
                      <p className="text-gray-900">{profileForm.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600">Email</p>
                      <p className="text-gray-900">{profileForm.email}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Address</p>
                    <p className="text-gray-900">{profileForm.address}</p>
                  </div>
                  <Button className="w-full bg-transparent" variant="outline" onClick={handleEditProfile}>
                    Edit Profile
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Emergency Contact</CardTitle>
                  <CardDescription>Your emergency contact information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Contact Name</p>
                    <p className="text-gray-900">{emergencyForm.name}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Relationship</p>
                    <p className="text-gray-900">{emergencyForm.relationship}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Phone Number</p>
                    <p className="text-gray-900">{emergencyForm.phone}</p>
                  </div>
                  <Button className="w-full bg-transparent" variant="outline" onClick={handleEditEmergency}>
                    Update Emergency Contact
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Reschedule Dialog */}
      <Dialog open={isRescheduleOpen} onOpenChange={setIsRescheduleOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reschedule Appointment</DialogTitle>
            <DialogDescription>
              Request to reschedule your appointment with {selectedAppointment?.doctor}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reschedule-date">Preferred Date</Label>
              <Input
                id="reschedule-date"
                type="date"
                value={rescheduleDate}
                onChange={(e) => setRescheduleDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reschedule-time">Preferred Time</Label>
              <Select value={rescheduleTime} onValueChange={setRescheduleTime}>
                <SelectTrigger>
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  {availableTimes.map((time) => (
                    <SelectItem key={time} value={time}>
                      {time}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsRescheduleOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleRescheduleSubmit} disabled={!rescheduleDate || !rescheduleTime}>
                <CalendarIcon className="w-4 h-4 mr-2" />
                Request Reschedule
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Message Dialog */}
      <Dialog open={isMessageOpen} onOpenChange={setIsMessageOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Message Doctor</DialogTitle>
            <DialogDescription>Send a message to {selectedAppointment?.doctor}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="message">Your Message</Label>
              <Textarea
                id="message"
                placeholder="Type your message here..."
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                rows={4}
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsMessageOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSendMessage} disabled={!messageText.trim()}>
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Details Dialog */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Appointment Details</DialogTitle>
            <DialogDescription>Complete information about your appointment</DialogDescription>
          </DialogHeader>
          {selectedAppointment && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Doctor</p>
                  <p className="text-gray-900">{selectedAppointment.doctor}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Specialty</p>
                  <p className="text-gray-900">{selectedAppointment.specialty}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Date & Time</p>
                  <p className="text-gray-900">
                    {selectedAppointment.date} at {selectedAppointment.time}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Location</p>
                  <p className="text-gray-900">{selectedAppointment.location}</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Appointment Type</p>
                <p className="text-gray-900">{selectedAppointment.type}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Reason for Visit</p>
                <p className="text-gray-900">{selectedAppointment.reason}</p>
              </div>
              {selectedAppointment.notes && (
                <div>
                  <p className="text-sm font-medium text-gray-600">Special Instructions</p>
                  <p className="text-gray-900">{selectedAppointment.notes}</p>
                </div>
              )}
              {selectedAppointment.diagnosis && (
                <div>
                  <p className="text-sm font-medium text-gray-600">Diagnosis</p>
                  <p className="text-gray-900">{selectedAppointment.diagnosis}</p>
                </div>
              )}
              {selectedAppointment.treatment && (
                <div>
                  <p className="text-sm font-medium text-gray-600">Treatment</p>
                  <p className="text-gray-900">{selectedAppointment.treatment}</p>
                </div>
              )}
              <div className="flex justify-end">
                <Button onClick={() => setIsDetailsOpen(false)}>Close</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Profile Dialog */}
      <Dialog open={isEditProfileOpen} onOpenChange={setIsEditProfileOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
            <DialogDescription>Update your personal information</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={profileForm.firstName}
                  onChange={(e) => setProfileForm({ ...profileForm, firstName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  value={profileForm.lastName}
                  onChange={(e) => setProfileForm({ ...profileForm, lastName: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="dateOfBirth">Date of Birth</Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={profileForm.dateOfBirth}
                onChange={(e) => setProfileForm({ ...profileForm, dateOfBirth: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                value={profileForm.address}
                onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                rows={3}
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsEditProfileOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveProfile}>Save Changes</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Emergency Contact Dialog */}
      <Dialog open={isEditEmergencyOpen} onOpenChange={setIsEditEmergencyOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Update Emergency Contact</DialogTitle>
            <DialogDescription>Update your emergency contact information</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="emergencyName">Contact Name</Label>
              <Input
                id="emergencyName"
                value={emergencyForm.name}
                onChange={(e) => setEmergencyForm({ ...emergencyForm, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="relationship">Relationship</Label>
              <Select
                value={emergencyForm.relationship}
                onValueChange={(value) => setEmergencyForm({ ...emergencyForm, relationship: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Spouse">Spouse</SelectItem>
                  <SelectItem value="Parent">Parent</SelectItem>
                  <SelectItem value="Child">Child</SelectItem>
                  <SelectItem value="Sibling">Sibling</SelectItem>
                  <SelectItem value="Friend">Friend</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="emergencyPhone">Phone Number</Label>
              <Input
                id="emergencyPhone"
                value={emergencyForm.phone}
                onChange={(e) => setEmergencyForm({ ...emergencyForm, phone: e.target.value })}
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsEditEmergencyOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveEmergency}>Update Contact</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Medical Record Dialog */}
      <Dialog open={isViewRecordOpen} onOpenChange={setIsViewRecordOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Medical Record</DialogTitle>
            <DialogDescription>View your medical record details</DialogDescription>
          </DialogHeader>
          {selectedRecord && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Document Title</p>
                  <p className="text-gray-900">{selectedRecord.title}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Date</p>
                  <p className="text-gray-900">{selectedRecord.date}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Doctor</p>
                  <p className="text-gray-900">{selectedRecord.doctor}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Type</p>
                  <Badge variant="secondary">{selectedRecord.type}</Badge>
                </div>
              </div>
              <div className="border rounded-lg p-4 bg-gray-50">
                <p className="text-sm font-medium text-gray-600 mb-2">Document Preview</p>
                <div className="space-y-2 text-sm text-gray-700">
                  {selectedRecord.type === "Lab Report" && (
                    <>
                      <p>
                        <strong>Test Results:</strong>
                      </p>
                      <p>• Blood Glucose: 95 mg/dL (Normal)</p>
                      <p>• Cholesterol: 180 mg/dL (Normal)</p>
                      <p>• Blood Pressure: 120/80 mmHg (Normal)</p>
                      <p>• Hemoglobin: 14.2 g/dL (Normal)</p>
                    </>
                  )}
                  {selectedRecord.type === "Consultation Notes" && (
                    <>
                      <p>
                        <strong>Chief Complaint:</strong> Routine cardiac check-up
                      </p>
                      <p>
                        <strong>Assessment:</strong> Patient shows good cardiovascular health
                      </p>
                      <p>
                        <strong>Plan:</strong> Continue current medications, follow-up in 3 months
                      </p>
                    </>
                  )}
                  {selectedRecord.type === "Emergency Report" && (
                    <>
                      <p>
                        <strong>Presenting Complaint:</strong> Severe headache
                      </p>
                      <p>
                        <strong>Treatment Provided:</strong> Pain medication administered
                      </p>
                      <p>
                        <strong>Discharge Instructions:</strong> Rest and follow-up with primary care
                      </p>
                    </>
                  )}
                </div>
              </div>
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => handleDownloadRecord(selectedRecord)}>
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
                <Button onClick={() => setIsViewRecordOpen(false)}>Close</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
