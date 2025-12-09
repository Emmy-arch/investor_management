"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, Phone, Mail, MapPin, Clock, Calendar, MessageSquare, Ambulance } from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone Numbers",
      details: [
        { label: "Main Reception", value: "(555) 123-4567" },
        { label: "Emergency", value: "(555) 911-HELP" },
        { label: "Appointments", value: "(555) 123-APPT" },
      ],
    },
    {
      icon: Mail,
      title: "Email Addresses",
      details: [
        { label: "General Inquiries", value: "info@medicare.com" },
        { label: "Appointments", value: "appointments@medicare.com" },
        { label: "Patient Services", value: "patients@medicare.com" },
      ],
    },
    {
      icon: MapPin,
      title: "Address",
      details: [
        { label: "Main Hospital", value: "123 Health Street" },
        { label: "City, State", value: "Medical City, MC 12345" },
        { label: "Parking", value: "Free valet parking available" },
      ],
    },
    {
      icon: Clock,
      title: "Operating Hours",
      details: [
        { label: "Emergency", value: "24/7 - Always Open" },
        { label: "Outpatient", value: "Mon-Fri: 8:00 AM - 6:00 PM" },
        { label: "Weekends", value: "Sat-Sun: 9:00 AM - 4:00 PM" },
      ],
    },
  ]

  const departments = [
    { name: "General Inquiry", value: "general" },
    { name: "Appointments", value: "appointments" },
    { name: "Emergency Services", value: "emergency" },
    { name: "Patient Services", value: "patient-services" },
    { name: "Billing & Insurance", value: "billing" },
    { name: "Medical Records", value: "records" },
  ]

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
              <Link href="/doctors" className="text-gray-700 hover:text-blue-900 font-medium">
                Doctors
              </Link>
              <Link href="/contact" className="text-blue-900 font-medium">
                Contact
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button
                  variant="outline"
                  className="border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white bg-transparent"
                >
                  Patient Login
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
          <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            We're here to help you with all your healthcare needs. Reach out to us anytime for appointments, inquiries,
            or emergency services.
          </p>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="bg-red-600 text-white py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center space-x-4">
            <Ambulance className="w-6 h-6" />
            <span className="text-lg font-semibold">Emergency? Call (555) 911-HELP immediately</span>
            <Button
              variant="outline"
              size="sm"
              className="border-white text-white hover:bg-white hover:text-red-600 bg-transparent"
            >
              Emergency Services
            </Button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900 flex items-center">
                  <MessageSquare className="w-6 h-6 mr-3 text-blue-900" />
                  Send us a Message
                </CardTitle>
                <CardDescription>Fill out the form below and we'll get back to you as soon as possible</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input id="firstName" placeholder="Enter your first name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input id="lastName" placeholder="Enter your last name" required />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" type="email" placeholder="Enter your email" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="Enter your phone number" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept.value} value={dept.value}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject *</Label>
                  <Input id="subject" placeholder="Enter message subject" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea id="message" placeholder="Please describe your inquiry or concern..." rows={6} required />
                </div>

                <Button className="w-full bg-blue-900 hover:bg-blue-800 text-white py-3">Send Message</Button>

                <p className="text-sm text-gray-600 text-center">
                  * Required fields. We typically respond within 24 hours.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {contactInfo.map((info, index) => (
              <Card key={index} className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900 flex items-center">
                    <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center mr-3">
                      <info.icon className="w-5 h-5 text-blue-900" />
                    </div>
                    {info.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {info.details.map((detail, idx) => (
                      <div key={idx} className="flex justify-between items-center">
                        <span className="text-gray-600">{detail.label}:</span>
                        <span className="font-medium text-gray-900">{detail.value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Quick Actions */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900">Quick Actions</CardTitle>
                <CardDescription>Need immediate assistance? Use these quick options</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Link href="/appointment">
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <Calendar className="w-4 h-4 mr-2" />
                    Book an Appointment
                  </Button>
                </Link>
                <Button variant="outline" className="w-full bg-transparent">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Main Reception
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <Mail className="w-4 h-4 mr-2" />
                  Email Patient Services
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16">
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-gray-900 flex items-center">
                <MapPin className="w-6 h-6 mr-3 text-blue-900" />
                Find Us
              </CardTitle>
              <CardDescription>Located in the heart of Medical City with easy access and free parking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                    <div className="text-center text-gray-600">
                      <MapPin className="w-12 h-12 mx-auto mb-2" />
                      <p>Interactive Map Would Be Here</p>
                      <p className="text-sm">(Google Maps Integration)</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Address</h3>
                    <p className="text-gray-600">
                      123 Health Street
                      <br />
                      Medical City, MC 12345
                      <br />
                      United States
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Transportation</h3>
                    <ul className="text-gray-600 space-y-1">
                      <li>• Free valet parking available</li>
                      <li>• Public transit: Bus routes 15, 22, 45</li>
                      <li>• Taxi and rideshare pickup area</li>
                      <li>• Wheelchair accessible entrances</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Nearby Landmarks</h3>
                    <ul className="text-gray-600 space-y-1">
                      <li>• Medical City Mall (0.5 miles)</li>
                      <li>• Central Park (1 mile)</li>
                      <li>• City Hall (1.2 miles)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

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
