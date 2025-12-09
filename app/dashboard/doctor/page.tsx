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
  User,
  CheckCircle,
  XCircle,
  MessageSquare,
  Phone,
  Mail,
  Bell,
  ChevronLeft,
  ChevronRight,
  Send,
  CalendarIcon,
  FileText,
  Search,
  Eye,
} from "lucide-react"

export default function DoctorDashboard() {
  // Pagination states
  const [currentTodayPage, setCurrentTodayPage] = useState(1)
  const [currentUpcomingPage, setCurrentUpcomingPage] = useState(1)
  const [currentRequestsPage, setCurrentRequestsPage] = useState(1)
  const [currentPatientsPage, setCurrentPatientsPage] = useState(1)
  const [currentReportsPage, setCurrentReportsPage] = useState(1)

  // Dialog states
  const [isMessageOpen, setIsMessageOpen] = useState(false)
  const [isRescheduleOpen, setIsRescheduleOpen] = useState(false)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  const [isProposeTimeOpen, setIsProposeTimeOpen] = useState(false)
  const [isDeclineOpen, setIsDeclineOpen] = useState(false)
  const [isPatientInfoOpen, setIsPatientInfoOpen] = useState(false)
  const [isPatientMessageOpen, setIsPatientMessageOpen] = useState(false)
  const [isMedicalReportOpen, setIsMedicalReportOpen] = useState(false)

  // Form states
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null)
  const [selectedPatient, setSelectedPatient] = useState<any>(null)
  const [messageText, setMessageText] = useState("")
  const [rescheduleDate, setRescheduleDate] = useState("")
  const [rescheduleTime, setRescheduleTime] = useState("")
  const [proposedDate, setProposedDate] = useState("")
  const [proposedTime, setProposedTime] = useState("")
  const [declineReason, setDeclineReason] = useState("")
  const [patientMessageText, setPatientMessageText] = useState("")
  const [searchPatients, setSearchPatients] = useState("")

  // Medical report form states
  const [reportForm, setReportForm] = useState({
    patientId: "",
    reportType: "",
    diagnosis: "",
    treatment: "",
    medications: "",
    followUpInstructions: "",
    nextAppointment: "",
    additionalNotes: "",
  })

  const itemsPerPage = 5

  // Extended data with more items for pagination
  const todayAppointments = [
    {
      id: 1,
      patient: "John Doe",
      time: "09:00 AM",
      type: "Consultation",
      status: "confirmed",
      phone: "+1 (555) 123-4567",
      email: "john.doe@email.com",
      reason: "Chest pain evaluation",
      patientId: "P001",
    },
    {
      id: 2,
      patient: "Jane Smith",
      time: "10:30 AM",
      type: "Follow-up",
      status: "pending",
      phone: "+1 (555) 234-5678",
      email: "jane.smith@email.com",
      reason: "Blood pressure check",
      patientId: "P002",
    },
    {
      id: 3,
      patient: "Bob Wilson",
      time: "02:00 PM",
      type: "Check-up",
      status: "confirmed",
      phone: "+1 (555) 345-6789",
      email: "bob.wilson@email.com",
      reason: "Annual physical",
      patientId: "P003",
    },
    {
      id: 4,
      patient: "Alice Brown",
      time: "03:30 PM",
      type: "Consultation",
      status: "pending",
      phone: "+1 (555) 456-7890",
      email: "alice.brown@email.com",
      reason: "Headache concerns",
      patientId: "P004",
    },
    {
      id: 5,
      patient: "Charlie Davis",
      time: "04:00 PM",
      type: "Follow-up",
      status: "confirmed",
      phone: "+1 (555) 567-8901",
      email: "charlie.davis@email.com",
      reason: "Medication review",
      patientId: "P005",
    },
    {
      id: 6,
      patient: "Diana Evans",
      time: "04:30 PM",
      type: "Consultation",
      status: "confirmed",
      phone: "+1 (555) 678-9012",
      email: "diana.evans@email.com",
      reason: "Heart palpitations",
      patientId: "P006",
    },
  ]

  const upcomingAppointments = [
    {
      id: 7,
      patient: "Frank Miller",
      date: "Tomorrow",
      time: "10:00 AM",
      type: "Consultation",
      reason: "Cardiac evaluation",
      location: "Room 205",
      patientId: "P007",
    },
    {
      id: 8,
      patient: "Grace Wilson",
      date: "Jan 17, 2024",
      time: "11:30 AM",
      type: "Follow-up",
      reason: "Post-surgery check",
      location: "Room 205",
      patientId: "P008",
    },
    {
      id: 9,
      patient: "Henry Johnson",
      date: "Jan 18, 2024",
      time: "09:00 AM",
      type: "Check-up",
      reason: "Routine examination",
      location: "Room 205",
      patientId: "P009",
    },
    {
      id: 10,
      patient: "Ivy Chen",
      date: "Jan 19, 2024",
      time: "02:00 PM",
      type: "Consultation",
      reason: "Chest pain",
      location: "Room 205",
      patientId: "P010",
    },
    {
      id: 11,
      patient: "Jack Brown",
      date: "Jan 20, 2024",
      time: "03:30 PM",
      type: "Follow-up",
      reason: "Blood work review",
      location: "Room 205",
      patientId: "P011",
    },
    {
      id: 12,
      patient: "Kate Davis",
      date: "Jan 21, 2024",
      time: "10:30 AM",
      type: "Consultation",
      reason: "Heart murmur",
      location: "Room 205",
      patientId: "P012",
    },
  ]

  const appointmentRequests = [
    {
      id: 13,
      patient: "Michael Johnson",
      requestedDate: "Jan 16, 2024",
      requestedTime: "2:00 PM",
      reason: "Chest pain consultation",
      phone: "+1 (555) 789-0123",
      email: "michael.j@email.com",
      patientId: "P013",
    },
    {
      id: 14,
      patient: "Sarah Williams",
      requestedDate: "Jan 17, 2024",
      requestedTime: "11:00 AM",
      reason: "Follow-up appointment",
      phone: "+1 (555) 890-1234",
      email: "sarah.w@email.com",
      patientId: "P014",
    },
    {
      id: 15,
      patient: "David Lee",
      requestedDate: "Jan 18, 2024",
      requestedTime: "3:30 PM",
      reason: "Heart palpitations",
      phone: "+1 (555) 901-2345",
      email: "david.l@email.com",
      patientId: "P015",
    },
    {
      id: 16,
      patient: "Emma Taylor",
      requestedDate: "Jan 19, 2024",
      requestedTime: "9:00 AM",
      reason: "Cardiac screening",
      phone: "+1 (555) 012-3456",
      email: "emma.t@email.com",
      patientId: "P016",
    },
    {
      id: 17,
      patient: "Oliver Martinez",
      requestedDate: "Jan 20, 2024",
      requestedTime: "1:00 PM",
      reason: "Blood pressure concerns",
      phone: "+1 (555) 123-4567",
      email: "oliver.m@email.com",
      patientId: "P017",
    },
    {
      id: 18,
      patient: "Sophia Garcia",
      requestedDate: "Jan 21, 2024",
      requestedTime: "4:00 PM",
      reason: "Routine check-up",
      phone: "+1 (555) 234-5678",
      email: "sophia.g@email.com",
      patientId: "P018",
    },
  ]

  const allPatients = [
    {
      id: "P001",
      name: "John Doe",
      age: 45,
      gender: "Male",
      phone: "+1 (555) 123-4567",
      email: "john.doe@email.com",
      lastVisit: "Jan 10, 2024",
      condition: "Hypertension",
      nextAppointment: "Jan 16, 2024",
    },
    {
      id: "P002",
      name: "Jane Smith",
      age: 38,
      gender: "Female",
      phone: "+1 (555) 234-5678",
      email: "jane.smith@email.com",
      lastVisit: "Dec 20, 2023",
      condition: "Diabetes",
      nextAppointment: "Jan 15, 2024",
    },
    {
      id: "P003",
      name: "Bob Wilson",
      age: 52,
      gender: "Male",
      phone: "+1 (555) 345-6789",
      email: "bob.wilson@email.com",
      lastVisit: "Jan 5, 2024",
      condition: "High Cholesterol",
      nextAppointment: "Jan 18, 2024",
    },
    {
      id: "P004",
      name: "Alice Brown",
      age: 29,
      gender: "Female",
      phone: "+1 (555) 456-7890",
      email: "alice.brown@email.com",
      lastVisit: "Dec 28, 2023",
      condition: "Migraine",
      nextAppointment: "Jan 20, 2024",
    },
    {
      id: "P005",
      name: "Charlie Davis",
      age: 41,
      gender: "Male",
      phone: "+1 (555) 567-8901",
      email: "charlie.davis@email.com",
      lastVisit: "Jan 8, 2024",
      condition: "Arrhythmia",
      nextAppointment: "Jan 22, 2024",
    },
    {
      id: "P006",
      name: "Diana Evans",
      age: 35,
      gender: "Female",
      phone: "+1 (555) 678-9012",
      email: "diana.evans@email.com",
      lastVisit: "Jan 12, 2024",
      condition: "Anxiety",
      nextAppointment: "Jan 25, 2024",
    },
    {
      id: "P007",
      name: "Frank Miller",
      age: 58,
      gender: "Male",
      phone: "+1 (555) 789-0123",
      email: "frank.m@email.com",
      lastVisit: "Dec 15, 2023",
      condition: "Heart Disease",
      nextAppointment: "Jan 17, 2024",
    },
    {
      id: "P008",
      name: "Grace Wilson",
      age: 33,
      gender: "Female",
      phone: "+1 (555) 890-1234",
      email: "grace.w@email.com",
      lastVisit: "Jan 3, 2024",
      condition: "Post-Surgery",
      nextAppointment: "Jan 19, 2024",
    },
  ]

  const stats = [
    {
      title: "Today's Appointments",
      value: todayAppointments.length.toString(),
      icon: Calendar,
      color: "text-blue-600",
    },
    { title: "Pending Requests", value: appointmentRequests.length.toString(), icon: Clock, color: "text-orange-600" },
    { title: "Total Patients", value: allPatients.length.toString(), icon: User, color: "text-green-600" },
    { title: "This Week", value: "24", icon: CheckCircle, color: "text-purple-600" },
  ]

  // Pagination functions
  const paginate = (items: any[], page: number) => {
    const startIndex = (page - 1) * itemsPerPage
    return items.slice(startIndex, startIndex + itemsPerPage)
  }

  const getTotalPages = (items: any[]) => Math.ceil(items.length / itemsPerPage)

  // Filter patients based on search
  const filteredPatients = allPatients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchPatients.toLowerCase()) ||
      patient.id.toLowerCase().includes(searchPatients.toLowerCase()) ||
      patient.condition.toLowerCase().includes(searchPatients.toLowerCase()),
  )

  // Current page items
  const currentTodayAppointments = paginate(todayAppointments, currentTodayPage)
  const currentUpcomingAppointments = paginate(upcomingAppointments, currentUpcomingPage)
  const currentRequests = paginate(appointmentRequests, currentRequestsPage)
  const currentPatients = paginate(filteredPatients, currentPatientsPage)

  // Button handlers
  const handleMessage = (appointment: any) => {
    setSelectedAppointment(appointment)
    setIsMessageOpen(true)
  }

  const handleReschedule = (appointment: any) => {
    setSelectedAppointment(appointment)
    setIsRescheduleOpen(true)
  }

  const handleViewDetails = (appointment: any) => {
    setSelectedAppointment(appointment)
    setIsDetailsOpen(true)
  }

  const handleProposeTime = (request: any) => {
    setSelectedAppointment(request)
    setIsProposeTimeOpen(true)
  }

  const handleDecline = (request: any) => {
    setSelectedAppointment(request)
    setIsDeclineOpen(true)
  }

  const handleViewPatientInfo = (patient: any) => {
    setSelectedPatient(patient)
    setIsPatientInfoOpen(true)
  }

  const handleMessagePatient = (patient: any) => {
    setSelectedPatient(patient)
    setIsPatientMessageOpen(true)
  }

  const handleSendMedicalReport = (patient: any) => {
    setSelectedPatient(patient)
    setReportForm({ ...reportForm, patientId: patient.id })
    setIsMedicalReportOpen(true)
  }

  // Form submission handlers
  const handleSendMessage = () => {
    if (messageText.trim()) {
      alert(`Message sent to ${selectedAppointment?.patient}: "${messageText}"`)
      setMessageText("")
      setIsMessageOpen(false)
    }
  }

  const handleRescheduleSubmit = () => {
    if (rescheduleDate && rescheduleTime) {
      alert(`Appointment with ${selectedAppointment?.patient} rescheduled to ${rescheduleDate} at ${rescheduleTime}`)
      setRescheduleDate("")
      setRescheduleTime("")
      setIsRescheduleOpen(false)
    }
  }

  const handleProposeTimeSubmit = () => {
    if (proposedDate && proposedTime) {
      alert(`New time proposed to ${selectedAppointment?.patient}: ${proposedDate} at ${proposedTime}`)
      setProposedDate("")
      setProposedTime("")
      setIsProposeTimeOpen(false)
    }
  }

  const handleDeclineSubmit = () => {
    if (declineReason.trim()) {
      alert(`Appointment request from ${selectedAppointment?.patient} declined. Reason: ${declineReason}`)
      setDeclineReason("")
      setIsDeclineOpen(false)
    }
  }

  const handleSendPatientMessage = () => {
    if (patientMessageText.trim()) {
      alert(`Message sent to ${selectedPatient?.name}: "${patientMessageText}"`)
      setPatientMessageText("")
      setIsPatientMessageOpen(false)
    }
  }

  const handleSendMedicalReportSubmit = () => {
    if (reportForm.diagnosis && reportForm.treatment) {
      alert(`Medical report sent to ${selectedPatient?.name}`)
      setReportForm({
        patientId: "",
        reportType: "",
        diagnosis: "",
        treatment: "",
        medications: "",
        followUpInstructions: "",
        nextAppointment: "",
        additionalNotes: "",
      })
      setIsMedicalReportOpen(false)
    }
  }

  const availableTimes = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"]
  const reportTypes = [
    "Consultation Report",
    "Lab Results",
    "Treatment Summary",
    "Discharge Summary",
    "Follow-up Report",
  ]

  // Pagination component
  const PaginationControls = ({
    currentPage,
    totalPages,
    onPageChange,
    totalItems,
    itemName,
  }: {
    currentPage: number
    totalPages: number
    onPageChange: (page: number) => void
    totalItems: number
    itemName: string
  }) => {
    if (totalPages <= 1) return null

    return (
      <div className="flex items-center justify-between mt-6">
        <div className="text-sm text-gray-600">
          Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, totalItems)} of{" "}
          {totalItems} {itemName}
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Button>
          <div className="flex items-center space-x-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? "default" : "outline"}
                size="sm"
                className="w-8 h-8 p-0"
                onClick={() => onPageChange(page)}
              >
                {page}
              </Button>
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="w-12 h-12">
                <AvatarImage src="/placeholder.svg?height=48&width=48" />
                <AvatarFallback>SJ</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Dr. Sarah Johnson</h1>
                <p className="text-gray-600">Cardiologist • 15+ years experience</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
              </Button>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Available
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full bg-gray-100 ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="today" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="today">Today's Schedule</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="requests">Requests</TabsTrigger>
            <TabsTrigger value="patients">Patients</TabsTrigger>
            <TabsTrigger value="reports">Medical Reports</TabsTrigger>
            <TabsTrigger value="messages">Messages</TabsTrigger>
          </TabsList>

          <TabsContent value="today">
            <Card>
              <CardHeader>
                <CardTitle>Today's Appointments</CardTitle>
                <CardDescription>January 15, 2024 • {todayAppointments.length} appointments scheduled</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentTodayAppointments.map((appointment) => (
                    <div
                      key={appointment.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="flex flex-col items-center">
                          <Clock className="w-5 h-5 text-gray-400 mb-1" />
                          <span className="text-sm font-medium">{appointment.time}</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{appointment.patient}</p>
                          <p className="text-sm text-gray-600">{appointment.type}</p>
                          <div className="flex items-center space-x-4 mt-1">
                            <span className="text-xs text-gray-500 flex items-center">
                              <Phone className="w-3 h-3 mr-1" />
                              {appointment.phone}
                            </span>
                            <span className="text-xs text-gray-500 flex items-center">
                              <Mail className="w-3 h-3 mr-1" />
                              {appointment.email}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge variant={appointment.status === "confirmed" ? "default" : "secondary"}>
                          {appointment.status}
                        </Badge>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" onClick={() => handleMessage(appointment)}>
                            <MessageSquare className="w-4 h-4 mr-1" />
                            Message
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleReschedule(appointment)}>
                            <CalendarIcon className="w-4 h-4 mr-1" />
                            Reschedule
                          </Button>
                          {appointment.status === "pending" && (
                            <>
                              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                <CheckCircle className="w-4 h-4 mr-1" />
                                Accept
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-red-600 hover:text-red-700 bg-transparent"
                              >
                                <XCircle className="w-4 h-4 mr-1" />
                                Decline
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <PaginationControls
                  currentPage={currentTodayPage}
                  totalPages={getTotalPages(todayAppointments)}
                  onPageChange={setCurrentTodayPage}
                  totalItems={todayAppointments.length}
                  itemName="appointments"
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="upcoming">
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Appointments</CardTitle>
                <CardDescription>Your scheduled appointments for the next few days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentUpcomingAppointments.map((appointment) => (
                    <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <p className="text-sm font-medium text-gray-900">{appointment.date}</p>
                          <p className="text-sm text-gray-600">{appointment.time}</p>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{appointment.patient}</p>
                          <p className="text-sm text-gray-600">{appointment.type}</p>
                          <p className="text-xs text-gray-500">{appointment.reason}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" onClick={() => handleViewDetails(appointment)}>
                          <Eye className="w-4 h-4 mr-1" />
                          View Details
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleReschedule(appointment)}>
                          <CalendarIcon className="w-4 h-4 mr-1" />
                          Reschedule
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <PaginationControls
                  currentPage={currentUpcomingPage}
                  totalPages={getTotalPages(upcomingAppointments)}
                  onPageChange={setCurrentUpcomingPage}
                  totalItems={upcomingAppointments.length}
                  itemName="appointments"
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="requests">
            <Card>
              <CardHeader>
                <CardTitle>Appointment Requests</CardTitle>
                <CardDescription>New appointment requests requiring your approval</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentRequests.map((request) => (
                    <div
                      key={request.id}
                      className="flex items-center justify-between p-4 border rounded-lg bg-yellow-50 border-yellow-200"
                    >
                      <div>
                        <p className="font-medium text-gray-900">{request.patient}</p>
                        <p className="text-sm text-gray-600">
                          Requested: {request.requestedDate} at {request.requestedTime}
                        </p>
                        <p className="text-sm text-gray-600">Reason: {request.reason}</p>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className="text-xs text-gray-500 flex items-center">
                            <Phone className="w-3 h-3 mr-1" />
                            {request.phone}
                          </span>
                          <span className="text-xs text-gray-500 flex items-center">
                            <Mail className="w-3 h-3 mr-1" />
                            {request.email}
                          </span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Accept
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleProposeTime(request)}>
                          <CalendarIcon className="w-4 h-4 mr-1" />
                          Propose New Time
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:text-red-700 bg-transparent"
                          onClick={() => handleDecline(request)}
                        >
                          <XCircle className="w-4 h-4 mr-1" />
                          Decline
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <PaginationControls
                  currentPage={currentRequestsPage}
                  totalPages={getTotalPages(appointmentRequests)}
                  onPageChange={setCurrentRequestsPage}
                  totalItems={appointmentRequests.length}
                  itemName="requests"
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="patients">
            <Card>
              <CardHeader>
                <CardTitle>My Patients</CardTitle>
                <CardDescription>View and manage your patient list</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search patients by name, ID, or condition..."
                      className="pl-10"
                      value={searchPatients}
                      onChange={(e) => setSearchPatients(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  {currentPatients.map((patient) => (
                    <div
                      key={patient.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                    >
                      <div className="flex items-center space-x-4">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback>
                            {patient.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-gray-900">{patient.name}</p>
                          <p className="text-sm text-gray-600">
                            ID: {patient.id} • {patient.age} years • {patient.gender}
                          </p>
                          <p className="text-xs text-gray-500">Condition: {patient.condition}</p>
                          <p className="text-xs text-gray-500">Last Visit: {patient.lastVisit}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" onClick={() => handleViewPatientInfo(patient)}>
                          <Eye className="w-4 h-4 mr-1" />
                          View Info
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleMessagePatient(patient)}>
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Message
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleSendMedicalReport(patient)}>
                          <FileText className="w-4 h-4 mr-1" />
                          Send Report
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <PaginationControls
                  currentPage={currentPatientsPage}
                  totalPages={getTotalPages(filteredPatients)}
                  onPageChange={setCurrentPatientsPage}
                  totalItems={filteredPatients.length}
                  itemName="patients"
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>Medical Reports</CardTitle>
                <CardDescription>Send medical reports to your patients</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Send Medical Reports</h3>
                  <p className="text-gray-600 mb-4">
                    Create and send detailed medical reports to your patients through the secure portal.
                  </p>
                  <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setIsMedicalReportOpen(true)}>
                    <FileText className="w-4 h-4 mr-2" />
                    Create New Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="messages">
            <Card>
              <CardHeader>
                <CardTitle>Patient Messages</CardTitle>
                <CardDescription>Recent messages from your patients</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-gray-900">John Doe</p>
                      <span className="text-sm text-gray-500">2 hours ago</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      "Thank you for the consultation yesterday. I'm feeling much better after following your advice."
                    </p>
                    <Button variant="outline" size="sm">
                      Reply
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Message Dialog */}
      <Dialog open={isMessageOpen} onOpenChange={setIsMessageOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Send Message</DialogTitle>
            <DialogDescription>Send a message to {selectedAppointment?.patient}</DialogDescription>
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

      {/* Reschedule Dialog */}
      <Dialog open={isRescheduleOpen} onOpenChange={setIsRescheduleOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reschedule Appointment</DialogTitle>
            <DialogDescription>Reschedule appointment with {selectedAppointment?.patient}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reschedule-date">New Date</Label>
              <Input
                id="reschedule-date"
                type="date"
                value={rescheduleDate}
                onChange={(e) => setRescheduleDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reschedule-time">New Time</Label>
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
                Reschedule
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
            <DialogDescription>Complete information about the appointment</DialogDescription>
          </DialogHeader>
          {selectedAppointment && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Patient</p>
                  <p className="text-gray-900">{selectedAppointment.patient}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Date & Time</p>
                  <p className="text-gray-900">
                    {selectedAppointment.date} at {selectedAppointment.time}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Type</p>
                  <p className="text-gray-900">{selectedAppointment.type}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Location</p>
                  <p className="text-gray-900">{selectedAppointment.location || "Room 205"}</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Reason for Visit</p>
                <p className="text-gray-900">{selectedAppointment.reason}</p>
              </div>
              <div className="flex justify-end">
                <Button onClick={() => setIsDetailsOpen(false)}>Close</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Propose New Time Dialog */}
      <Dialog open={isProposeTimeOpen} onOpenChange={setIsProposeTimeOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Propose New Time</DialogTitle>
            <DialogDescription>Suggest an alternative time to {selectedAppointment?.patient}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="proposed-date">Proposed Date</Label>
              <Input
                id="proposed-date"
                type="date"
                value={proposedDate}
                onChange={(e) => setProposedDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="proposed-time">Proposed Time</Label>
              <Select value={proposedTime} onValueChange={setProposedTime}>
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
              <Button variant="outline" onClick={() => setIsProposeTimeOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleProposeTimeSubmit} disabled={!proposedDate || !proposedTime}>
                <CalendarIcon className="w-4 h-4 mr-2" />
                Propose Time
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Decline Dialog */}
      <Dialog open={isDeclineOpen} onOpenChange={setIsDeclineOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Decline Appointment</DialogTitle>
            <DialogDescription>
              Provide a reason for declining {selectedAppointment?.patient}'s appointment request
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="decline-reason">Reason for Decline</Label>
              <Textarea
                id="decline-reason"
                placeholder="Please provide a reason for declining this appointment..."
                value={declineReason}
                onChange={(e) => setDeclineReason(e.target.value)}
                rows={4}
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsDeclineOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleDeclineSubmit}
                disabled={!declineReason.trim()}
                className="bg-red-600 hover:bg-red-700"
              >
                <XCircle className="w-4 h-4 mr-2" />
                Decline Appointment
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Patient Info Dialog */}
      <Dialog open={isPatientInfoOpen} onOpenChange={setIsPatientInfoOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Patient Information</DialogTitle>
            <DialogDescription>Complete patient details and medical history</DialogDescription>
          </DialogHeader>
          {selectedPatient && (
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Avatar className="w-16 h-16">
                  <AvatarFallback className="text-lg">
                    {selectedPatient.name
                      .split(" ")
                      .map((n: string) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-semibold">{selectedPatient.name}</h3>
                  <p className="text-gray-600">Patient ID: {selectedPatient.id}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Age</p>
                  <p className="text-gray-900">{selectedPatient.age} years</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Gender</p>
                  <p className="text-gray-900">{selectedPatient.gender}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Phone</p>
                  <p className="text-gray-900">{selectedPatient.phone}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Email</p>
                  <p className="text-gray-900">{selectedPatient.email}</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Current Condition</p>
                <p className="text-gray-900">{selectedPatient.condition}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Last Visit</p>
                  <p className="text-gray-900">{selectedPatient.lastVisit}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Next Appointment</p>
                  <p className="text-gray-900">{selectedPatient.nextAppointment}</p>
                </div>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => handleMessagePatient(selectedPatient)}>
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
                <Button onClick={() => setIsPatientInfoOpen(false)}>Close</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Patient Message Dialog */}
      <Dialog open={isPatientMessageOpen} onOpenChange={setIsPatientMessageOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Send Message to Patient</DialogTitle>
            <DialogDescription>Send a message to {selectedPatient?.name}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="patient-message">Your Message</Label>
              <Textarea
                id="patient-message"
                placeholder="Type your message here..."
                value={patientMessageText}
                onChange={(e) => setPatientMessageText(e.target.value)}
                rows={4}
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsPatientMessageOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSendPatientMessage} disabled={!patientMessageText.trim()}>
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Medical Report Dialog */}
      <Dialog open={isMedicalReportOpen} onOpenChange={setIsMedicalReportOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Send Medical Report</DialogTitle>
            <DialogDescription>
              Create and send a medical report to {selectedPatient?.name || "patient"}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="patient-select">Patient</Label>
                <Select
                  value={reportForm.patientId}
                  onValueChange={(value) => {
                    setReportForm({ ...reportForm, patientId: value })
                    const patient = allPatients.find((p) => p.id === value)
                    if (patient) setSelectedPatient(patient)
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select patient" />
                  </SelectTrigger>
                  <SelectContent>
                    {allPatients.map((patient) => (
                      <SelectItem key={patient.id} value={patient.id}>
                        {patient.name} ({patient.id})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="report-type">Report Type</Label>
                <Select
                  value={reportForm.reportType}
                  onValueChange={(value) => setReportForm({ ...reportForm, reportType: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    {reportTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="diagnosis">Diagnosis</Label>
              <Textarea
                id="diagnosis"
                placeholder="Enter diagnosis details..."
                value={reportForm.diagnosis}
                onChange={(e) => setReportForm({ ...reportForm, diagnosis: e.target.value })}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="treatment">Treatment Provided</Label>
              <Textarea
                id="treatment"
                placeholder="Describe treatment provided..."
                value={reportForm.treatment}
                onChange={(e) => setReportForm({ ...reportForm, treatment: e.target.value })}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="medications">Medications Prescribed</Label>
              <Textarea
                id="medications"
                placeholder="List medications and dosages..."
                value={reportForm.medications}
                onChange={(e) => setReportForm({ ...reportForm, medications: e.target.value })}
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="follow-up">Follow-up Instructions</Label>
              <Textarea
                id="follow-up"
                placeholder="Provide follow-up care instructions..."
                value={reportForm.followUpInstructions}
                onChange={(e) => setReportForm({ ...reportForm, followUpInstructions: e.target.value })}
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="next-appointment">Next Appointment</Label>
              <Input
                id="next-appointment"
                type="date"
                value={reportForm.nextAppointment}
                onChange={(e) => setReportForm({ ...reportForm, nextAppointment: e.target.value })}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="additional-notes">Additional Notes</Label>
              <Textarea
                id="additional-notes"
                placeholder="Any additional notes or observations..."
                value={reportForm.additionalNotes}
                onChange={(e) => setReportForm({ ...reportForm, additionalNotes: e.target.value })}
                rows={2}
              />
            </div>

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsMedicalReportOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleSendMedicalReportSubmit}
                disabled={!reportForm.patientId || !reportForm.diagnosis || !reportForm.treatment}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <FileText className="w-4 h-4 mr-2" />
                Send Report
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
