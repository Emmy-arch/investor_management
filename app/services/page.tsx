import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Stethoscope, Shield, Brain, Bone, Eye, Baby, Activity, Microscope, Zap, Pill } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ServicesPage() {
  const departments = [
    {
      icon: Heart,
      name: "Cardiology",
      description: "Comprehensive heart care including diagnostics, treatment, and cardiac surgery",
      services: ["ECG", "Echocardiography", "Cardiac Catheterization", "Heart Surgery"],
      doctors: 8,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      icon: Brain,
      name: "Neurology",
      description: "Advanced neurological care for brain and nervous system disorders",
      services: ["MRI Scans", "EEG", "Stroke Treatment", "Epilepsy Care"],
      doctors: 6,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      icon: Bone,
      name: "Orthopedics",
      description: "Expert care for bones, joints, and musculoskeletal system",
      services: ["Joint Replacement", "Sports Medicine", "Fracture Care", "Arthroscopy"],
      doctors: 10,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      icon: Baby,
      name: "Pediatrics",
      description: "Specialized healthcare for infants, children, and adolescents",
      services: ["Vaccinations", "Growth Monitoring", "Pediatric Surgery", "NICU"],
      doctors: 12,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      icon: Eye,
      name: "Ophthalmology",
      description: "Complete eye care including surgery and vision correction",
      services: ["Cataract Surgery", "LASIK", "Retinal Care", "Glaucoma Treatment"],
      doctors: 5,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      icon: Stethoscope,
      name: "General Medicine",
      description: "Primary healthcare and preventive medicine services",
      services: ["Health Checkups", "Chronic Disease Management", "Preventive Care", "Consultations"],
      doctors: 15,
      image: "/placeholder.svg?height=200&width=300",
    },
  ]

  const emergencyServices = [
    {
      icon: Shield,
      title: "24/7 Emergency Care",
      description: "Round-the-clock emergency medical services with rapid response team",
    },
    {
      icon: Activity,
      title: "Trauma Center",
      description: "Level 1 trauma center equipped to handle critical injuries and emergencies",
    },
    {
      icon: Zap,
      title: "Critical Care Unit",
      description: "Advanced ICU facilities with state-of-the-art monitoring equipment",
    },
    {
      icon: Pill,
      title: "Pharmacy Services",
      description: "24/7 pharmacy with comprehensive medication management",
    },
  ]

  const diagnosticServices = [
    "MRI & CT Scans",
    "X-Ray & Ultrasound",
    "Laboratory Services",
    "Pathology",
    "Nuclear Medicine",
    "Endoscopy",
    "Mammography",
    "Bone Density Scans",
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
              <Link href="/services" className="text-blue-900 font-medium">
                Services
              </Link>
              <Link href="/doctors" className="text-gray-700 hover:text-blue-900 font-medium">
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
          <h1 className="text-5xl font-bold mb-6">Our Medical Services</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive healthcare services delivered by our team of expert medical professionals using
            state-of-the-art technology and compassionate care.
          </p>
        </div>
      </section>

      {/* Medical Departments */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Medical Departments</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our specialized departments offer comprehensive care across all medical disciplines
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-0 shadow-md">
                <CardHeader>
                  <Image
                    src={dept.image || "/placeholder.svg"}
                    alt={dept.name}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover rounded-t-lg mb-4"
                  />
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center mr-3">
                        <dept.icon className="w-6 h-6 text-blue-900" />
                      </div>
                      <CardTitle className="text-xl text-gray-900">{dept.name}</CardTitle>
                    </div>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-900">
                      {dept.doctors} Doctors
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4">{dept.description}</CardDescription>
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Services Include:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {dept.services.map((service, idx) => (
                        <li key={idx} className="flex items-center">
                          <div className="w-1.5 h-1.5 bg-blue-900 rounded-full mr-2"></div>
                          {service}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button className="w-full bg-blue-900 hover:bg-blue-800">Learn More</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Services */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Emergency & Critical Care</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              24/7 emergency services with rapid response capabilities and advanced life support
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {emergencyServices.map((service, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow duration-300 border-0 shadow-md"
              >
                <CardHeader>
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <service.icon className="w-8 h-8 text-red-600" />
                  </div>
                  <CardTitle className="text-lg text-gray-900">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">{service.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Diagnostic Services */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Diagnostic Services</h2>
              <p className="text-lg text-gray-600 mb-8">
                Our advanced diagnostic facilities provide accurate and timely results to support effective treatment
                planning and patient care.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {diagnosticServices.map((service, index) => (
                  <div key={index} className="flex items-center">
                    <Microscope className="w-5 h-5 text-blue-900 mr-3" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
              <Link href="/appointment">
                <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3">Schedule Diagnostic Test</Button>
              </Link>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Diagnostic Equipment"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Technology & Equipment */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Advanced Medical Technology</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              We invest in cutting-edge medical equipment to provide the most advanced care possible
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "3T MRI Scanner",
              "64-Slice CT Scanner",
              "Digital X-Ray Systems",
              "Robotic Surgery Suite",
              "Cardiac Catheterization Lab",
              "Linear Accelerator",
              "Ultrasound Systems",
              "Endoscopy Equipment",
            ].map((equipment, index) => (
              <div key={index} className="text-center p-6 bg-blue-800 rounded-lg">
                <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Activity className="w-6 h-6 text-blue-900" />
                </div>
                <h3 className="font-semibold">{equipment}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Need Medical Care?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Our expert medical team is ready to provide you with the highest quality healthcare services. Book your
            appointment today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/appointment">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg">
                Book Appointment
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white px-8 py-4 text-lg bg-transparent"
              >
                Contact Us
              </Button>
            </Link>
          </div>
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
