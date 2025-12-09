"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, Star, Calendar, MapPin, Phone, Mail, Search, Filter } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function DoctorsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSpecialty, setSelectedSpecialty] = useState("all")

  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      experience: "15+ years",
      rating: 4.9,
      reviews: 234,
      education: "MD from Harvard Medical School",
      languages: ["English", "Spanish"],
      location: "Cardiology Wing, Floor 2",
      phone: "(555) 123-4567",
      email: "s.johnson@medicare.com",
      image: "/placeholder.svg?height=300&width=300",
      bio: "Dr. Johnson is a board-certified cardiologist with expertise in interventional cardiology and heart disease prevention.",
      specializations: ["Interventional Cardiology", "Heart Disease Prevention", "Cardiac Catheterization"],
      availability: ["Monday", "Wednesday", "Friday"],
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Pediatrician",
      experience: "12+ years",
      rating: 4.8,
      reviews: 189,
      education: "MD from Johns Hopkins University",
      languages: ["English", "Mandarin"],
      location: "Pediatrics Wing, Floor 3",
      phone: "(555) 234-5678",
      email: "m.chen@medicare.com",
      image: "/placeholder.svg?height=300&width=300",
      bio: "Dr. Chen specializes in pediatric care with a focus on child development and preventive medicine.",
      specializations: ["Child Development", "Preventive Medicine", "Pediatric Surgery"],
      availability: ["Tuesday", "Thursday", "Saturday"],
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialty: "Emergency Medicine",
      experience: "10+ years",
      rating: 4.9,
      reviews: 156,
      education: "MD from Stanford University",
      languages: ["English", "Spanish", "Portuguese"],
      location: "Emergency Department",
      phone: "(555) 345-6789",
      email: "e.rodriguez@medicare.com",
      image: "/placeholder.svg?height=300&width=300",
      bio: "Dr. Rodriguez is an emergency medicine specialist with extensive experience in trauma care and critical medicine.",
      specializations: ["Trauma Care", "Critical Medicine", "Emergency Surgery"],
      availability: ["24/7 Emergency"],
    },
    {
      id: 4,
      name: "Dr. James Wilson",
      specialty: "Orthopedic Surgeon",
      experience: "18+ years",
      rating: 4.7,
      reviews: 298,
      education: "MD from Mayo Clinic",
      languages: ["English"],
      location: "Orthopedics Wing, Floor 4",
      phone: "(555) 456-7890",
      email: "j.wilson@medicare.com",
      image: "/placeholder.svg?height=300&width=300",
      bio: "Dr. Wilson is a renowned orthopedic surgeon specializing in joint replacement and sports medicine.",
      specializations: ["Joint Replacement", "Sports Medicine", "Arthroscopic Surgery"],
      availability: ["Monday", "Tuesday", "Thursday"],
    },
    {
      id: 5,
      name: "Dr. Lisa Thompson",
      specialty: "Neurologist",
      experience: "14+ years",
      rating: 4.8,
      reviews: 167,
      education: "MD from UCLA Medical School",
      languages: ["English", "French"],
      location: "Neurology Wing, Floor 5",
      phone: "(555) 567-8901",
      email: "l.thompson@medicare.com",
      image: "/placeholder.svg?height=300&width=300",
      bio: "Dr. Thompson specializes in neurological disorders with expertise in stroke treatment and epilepsy care.",
      specializations: ["Stroke Treatment", "Epilepsy Care", "Movement Disorders"],
      availability: ["Wednesday", "Thursday", "Friday"],
    },
    {
      id: 6,
      name: "Dr. David Kumar",
      specialty: "Ophthalmologist",
      experience: "16+ years",
      rating: 4.9,
      reviews: 201,
      education: "MD from Columbia University",
      languages: ["English", "Hindi"],
      location: "Eye Care Center, Floor 1",
      phone: "(555) 678-9012",
      email: "d.kumar@medicare.com",
      image: "/placeholder.svg?height=300&width=300",
      bio: "Dr. Kumar is an expert ophthalmologist with specialization in cataract surgery and retinal diseases.",
      specializations: ["Cataract Surgery", "Retinal Diseases", "LASIK Surgery"],
      availability: ["Monday", "Wednesday", "Friday"],
    },
  ]

  const specialties = [
    "all",
    "cardiology",
    "pediatrics",
    "emergency-medicine",
    "orthopedic-surgery",
    "neurology",
    "ophthalmology",
  ]

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const matchesSearch =
        doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specializations.some((spec) => spec.toLowerCase().includes(searchTerm.toLowerCase()))

      const matchesSpecialty =
        selectedSpecialty === "all" || doctor.specialty.toLowerCase().replace(/\s+/g, "-") === selectedSpecialty

      return matchesSearch && matchesSpecialty
    })
  }, [searchTerm, selectedSpecialty])

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">MediCare Hospital</span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-blue-900 font-medium">
                Home
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-blue-900 font-medium">
                About
              </Link>
              <Link href="/services" className="text-gray-700 hover:text-blue-900 font-medium">
                Services
              </Link>
              <Link href="/doctors" className="text-blue-900 font-medium">
                Doctors
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-blue-900 font-medium">
                Contact
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button
                  variant="outline"
                  className="border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white bg-transparent"
                >
                  Login
                </Button>
              </Link>
              <Link href="/appointment">
                <Button className="bg-red-600 hover:bg-red-700 text-white">Book Appointment</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Our Expert Doctors</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Meet our team of highly qualified medical professionals dedicated to providing exceptional healthcare with
            compassion and expertise.
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search doctors by name or specialty..."
                className="pl-10 h-12"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-4">
              <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                <SelectTrigger className="w-48 h-12">
                  <SelectValue placeholder="Select Specialty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Specialties</SelectItem>
                  <SelectItem value="cardiology">Cardiology</SelectItem>
                  <SelectItem value="pediatrics">Pediatrics</SelectItem>
                  <SelectItem value="emergency-medicine">Emergency Medicine</SelectItem>
                  <SelectItem value="orthopedic-surgery">Orthopedic Surgery</SelectItem>
                  <SelectItem value="neurology">Neurology</SelectItem>
                  <SelectItem value="ophthalmology">Ophthalmology</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                className="h-12 px-6 bg-transparent"
                onClick={() => {
                  setSearchTerm("")
                  setSelectedSpecialty("all")
                }}
              >
                <Filter className="w-4 h-4 mr-2" />
                Clear
              </Button>
            </div>
          </div>
          {(searchTerm || selectedSpecialty !== "all") && (
            <div className="mt-4 text-sm text-gray-600">
              Showing {filteredDoctors.length} of {doctors.length} doctors
              {searchTerm && ` matching "${searchTerm}"`}
              {selectedSpecialty !== "all" && ` in ${selectedSpecialty.replace("-", " ")}`}
            </div>
          )}
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {filteredDoctors.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No doctors found</h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search terms or filters to find what you're looking for.
              </p>
              <Button
                onClick={() => {
                  setSearchTerm("")
                  setSelectedSpecialty("all")
                }}
                variant="outline"
                className="bg-transparent"
              >
                Clear all filters
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDoctors.map((doctor) => (
                <Card key={doctor.id} className="hover:shadow-lg transition-shadow duration-300 border-0 shadow-md">
                  <CardHeader className="text-center">
                    <Image
                      src={doctor.image || "/placeholder.svg"}
                      alt={doctor.name}
                      width={200}
                      height={200}
                      className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                    />
                    <CardTitle className="text-xl text-gray-900">{doctor.name}</CardTitle>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-900 mb-2">
                      {doctor.specialty}
                    </Badge>
                    <div className="flex items-center justify-center mb-2">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="ml-1 text-gray-600">{doctor.rating}</span>
                      <span className="ml-1 text-gray-500">({doctor.reviews} reviews)</span>
                    </div>
                    <p className="text-sm text-gray-600">{doctor.experience}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-4">
                      <p className="text-sm text-gray-600">{doctor.bio}</p>

                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm mb-1">Education:</h4>
                        <p className="text-sm text-gray-600">{doctor.education}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm mb-1">Specializations:</h4>
                        <div className="flex flex-wrap gap-1">
                          {doctor.specializations.map((spec, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {spec}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="w-4 h-4 mr-2" />
                        {doctor.location}
                      </div>

                      <div className="flex items-center text-sm text-gray-600">
                        <Phone className="w-4 h-4 mr-2" />
                        {doctor.phone}
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm mb-1">Languages:</h4>
                        <p className="text-sm text-gray-600">{doctor.languages.join(", ")}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm mb-1">Available:</h4>
                        <p className="text-sm text-gray-600">{doctor.availability.join(", ")}</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Link href="/appointment" className="flex-1">
                        <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                          <Calendar className="w-4 h-4 mr-2" />
                          Book Appointment
                        </Button>
                      </Link>
                      <Button variant="outline" size="sm" className="bg-transparent">
                        <Mail className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Choose Our Doctors?</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Our medical professionals are committed to excellence in patient care
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">150+</div>
              <div className="text-blue-100">Expert Doctors</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">25+</div>
              <div className="text-blue-100">Medical Specialties</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">4.8</div>
              <div className="text-blue-100">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">50K+</div>
              <div className="text-blue-100">Patients Treated</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Ready to Meet Our Doctors?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Schedule an appointment with one of our expert physicians and experience world-class healthcare tailored to
            your needs.
          </p>
          <Link href="/appointment">
            <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg">
              <Calendar className="w-5 h-5 mr-2" />
              Book Appointment Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold">MediCare Hospital</span>
              </div>
              <p className="text-gray-400">Providing exceptional healthcare services with compassion and excellence.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/about" className="hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/doctors" className="hover:text-white">
                    Doctors
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Emergency Care</li>
                <li>Cardiology</li>
                <li>Pediatrics</li>
                <li>General Medicine</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
              <div className="space-y-2 text-gray-400">
                <div>(555) 123-4567</div>
                <div>info@medicare.com</div>
                <div>123 Health St, Medical City</div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 MediCare Hospital. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
