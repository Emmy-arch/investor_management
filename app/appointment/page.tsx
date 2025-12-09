"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ArrowRight, CalendarIcon, Clock, User, FileText, Search } from "lucide-react"
import Image from "next/image"

export default function AppointmentBooking() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedDoctor, setSelectedDoctor] = useState("")
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [selectedTime, setSelectedTime] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSpecialty, setSelectedSpecialty] = useState("all")

  const doctors = [
    {
      id: "1",
      name: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      experience: "15+ years",
      rating: 4.9,
      image: "/placeholder.svg?height=200&width=200",
      availableTimes: ["09:00", "10:30", "14:00", "15:30"],
      category: "cardiology",
    },
    {
      id: "2",
      name: "Dr. Michael Chen",
      specialty: "Pediatrician",
      experience: "12+ years",
      rating: 4.8,
      image: "/placeholder.svg?height=200&width=200",
      availableTimes: ["08:30", "11:00", "13:30", "16:00"],
      category: "pediatrics",
    },
    {
      id: "3",
      name: "Dr. Emily Rodriguez",
      specialty: "Emergency Medicine",
      experience: "10+ years",
      rating: 4.9,
      image: "/placeholder.svg?height=200&width=200",
      availableTimes: ["09:30", "12:00", "14:30", "17:00"],
      category: "emergency",
    },
    {
      id: "4",
      name: "Dr. James Wilson",
      specialty: "Orthopedic Surgeon",
      experience: "18+ years",
      rating: 4.7,
      image: "/placeholder.svg?height=200&width=200",
      availableTimes: ["09:00", "11:30", "15:00", "16:30"],
      category: "orthopedics",
    },
    {
      id: "5",
      name: "Dr. Lisa Thompson",
      specialty: "Neurologist",
      experience: "14+ years",
      rating: 4.8,
      image: "/placeholder.svg?height=200&width=200",
      availableTimes: ["10:00", "13:00", "15:30", "17:00"],
      category: "neurology",
    },
    {
      id: "6",
      name: "Dr. David Kumar",
      specialty: "Ophthalmologist",
      experience: "16+ years",
      rating: 4.9,
      image: "/placeholder.svg?height=200&width=200",
      availableTimes: ["08:00", "10:30", "14:00", "16:00"],
      category: "ophthalmology",
    },
  ]

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const matchesSearch =
        doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesSpecialty = selectedSpecialty === "all" || doctor.category === selectedSpecialty

      return matchesSearch && matchesSpecialty
    })
  }, [searchTerm, selectedSpecialty])

  const steps = [
    { number: 1, title: "Select Doctor", icon: User },
    { number: 2, title: "Choose Date & Time", icon: CalendarIcon },
    { number: 3, title: "Patient Details", icon: FileText },
  ]

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
              <h1 className="text-2xl font-bold text-gray-900">Book Appointment</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-8">
            {steps.map((step) => (
              <div key={step.number} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-12 h-12 rounded-full border-2 ${
                    currentStep >= step.number
                      ? "bg-blue-900 border-blue-900 text-white"
                      : "border-gray-300 text-gray-400"
                  }`}
                >
                  <step.icon className="w-5 h-5" />
                </div>
                <div className="ml-3 hidden sm:block">
                  <div
                    className={`text-sm font-medium ${currentStep >= step.number ? "text-blue-900" : "text-gray-400"}`}
                  >
                    Step {step.number}
                  </div>
                  <div className={`text-xs ${currentStep >= step.number ? "text-gray-900" : "text-gray-400"}`}>
                    {step.title}
                  </div>
                </div>
                {step.number < steps.length && (
                  <div className={`w-16 h-0.5 ml-4 ${currentStep > step.number ? "bg-blue-900" : "bg-gray-300"}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="max-w-4xl mx-auto">
          {currentStep === 1 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">Select a Doctor</CardTitle>
                <CardDescription>Choose from our experienced medical professionals</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Search and Filter */}
                <div className="mb-6 space-y-4">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        placeholder="Search doctors by name or specialty..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                    <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="Select Specialty" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Specialties</SelectItem>
                        <SelectItem value="cardiology">Cardiology</SelectItem>
                        <SelectItem value="pediatrics">Pediatrics</SelectItem>
                        <SelectItem value="emergency">Emergency Medicine</SelectItem>
                        <SelectItem value="orthopedics">Orthopedics</SelectItem>
                        <SelectItem value="neurology">Neurology</SelectItem>
                        <SelectItem value="ophthalmology">Ophthalmology</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {(searchTerm || selectedSpecialty !== "all") && (
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>
                        Showing {filteredDoctors.length} of {doctors.length} doctors
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSearchTerm("")
                          setSelectedSpecialty("all")
                        }}
                      >
                        Clear filters
                      </Button>
                    </div>
                  )}
                </div>

                {/* Doctors Grid */}
                {filteredDoctors.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Search className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No doctors found</h3>
                    <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDoctors.map((doctor) => (
                      <Card
                        key={doctor.id}
                        className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                          selectedDoctor === doctor.id ? "ring-2 ring-blue-900 bg-blue-50" : ""
                        }`}
                        onClick={() => setSelectedDoctor(doctor.id)}
                      >
                        <CardHeader className="text-center">
                          <Image
                            src={doctor.image || "/placeholder.svg"}
                            alt={doctor.name}
                            width={120}
                            height={120}
                            className="w-24 h-24 rounded-full mx-auto mb-3 object-cover"
                          />
                          <CardTitle className="text-lg">{doctor.name}</CardTitle>
                          <Badge variant="secondary" className="bg-blue-100 text-blue-900">
                            {doctor.specialty}
                          </Badge>
                        </CardHeader>
                        <CardContent className="text-center">
                          <p className="text-sm text-gray-600 mb-2">{doctor.experience}</p>
                          <div className="flex items-center justify-center">
                            <span className="text-yellow-400">★</span>
                            <span className="ml-1 text-sm text-gray-600">{doctor.rating}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {currentStep === 2 && (
            <div className="grid lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900">Select Date</CardTitle>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date()}
                    className="rounded-md border"
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900">Available Times</CardTitle>
                  <CardDescription>
                    {selectedDate ? selectedDate.toDateString() : "Please select a date first"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {selectedDate && selectedDoctor && (
                    <div className="grid grid-cols-2 gap-3">
                      {doctors
                        .find((d) => d.id === selectedDoctor)
                        ?.availableTimes.map((time) => (
                          <Button
                            key={time}
                            variant={selectedTime === time ? "default" : "outline"}
                            className={`${
                              selectedTime === time
                                ? "bg-blue-900 hover:bg-blue-800"
                                : "border-gray-300 hover:border-blue-900"
                            }`}
                            onClick={() => setSelectedTime(time)}
                          >
                            <Clock className="w-4 h-4 mr-2" />
                            {time}
                          </Button>
                        ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {currentStep === 3 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">Patient Information</CardTitle>
                <CardDescription>Please provide your details for the appointment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="Enter your first name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Enter your last name" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="Enter your email" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="Enter your phone number" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" type="number" placeholder="Enter your age" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for Visit</Label>
                  <Textarea
                    id="reason"
                    placeholder="Please describe your symptoms or reason for the appointment"
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="medical-history">Medical History (Optional)</Label>
                  <Textarea
                    id="medical-history"
                    placeholder="Any relevant medical history, allergies, or current medications"
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
              className="border-gray-300 bg-transparent"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            {currentStep < 3 ? (
              <Button
                onClick={nextStep}
                disabled={
                  (currentStep === 1 && !selectedDoctor) || (currentStep === 2 && (!selectedDate || !selectedTime))
                }
                className="bg-blue-900 hover:bg-blue-800"
              >
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8">Book Appointment</Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
