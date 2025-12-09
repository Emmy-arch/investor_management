"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Heart, Eye, EyeOff, Lock, Mail, Shield, Stethoscope, Users, UserCheck } from "lucide-react"
import Link from "next/link"

export default function StaffLoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [selectedRole, setSelectedRole] = useState("")

  const getDashboardLink = (role: string) => {
    switch (role) {
      case "admin":
        return "/dashboard/admin"
      case "doctor":
        return "/dashboard/doctor"
      case "receptionist":
        return "/dashboard/receptionist"
      default:
        return "/dashboard/admin"
    }
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin":
        return Shield
      case "doctor":
        return Stethoscope
      case "receptionist":
        return Users
      default:
        return UserCheck
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">MediCare Hospital</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button
                  variant="outline"
                  className="border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white bg-transparent"
                >
                  Patient Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Staff Portal</h1>
            <p className="text-gray-600">Secure access for hospital staff</p>
          </div>

          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-xl text-gray-900">Staff Login</CardTitle>
              <CardDescription>Enter your staff credentials to access the hospital management system</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="staffId">Staff ID or Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input id="staffId" placeholder="Enter your staff ID or email" className="pl-10" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="pl-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select value={selectedRole} onValueChange={setSelectedRole}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Administrator</SelectItem>
                    <SelectItem value="doctor">Doctor</SelectItem>
                    <SelectItem value="receptionist">Receptionist</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox id="remember" />
                  <Label htmlFor="remember" className="text-sm text-gray-600">
                    Remember me
                  </Label>
                </div>
                <Link href="/staff/forgot-password" className="text-sm text-red-600 hover:text-red-700">
                  Forgot password?
                </Link>
              </div>

              <Link href={selectedRole ? getDashboardLink(selectedRole) : "/dashboard/admin"}>
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white py-3">Sign In to Staff Portal</Button>
              </Link>

              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Need help accessing your account?{" "}
                  <Link href="/contact" className="text-red-600 hover:text-red-700 font-medium">
                    Contact IT Support
                  </Link>
                </p>
              </div>

              <div className="border-t pt-6">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-3">Are you a patient?</p>
                  <Link href="/login">
                    <Button variant="outline" className="w-full bg-transparent border-gray-300">
                      Patient Login Portal
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Demo Access Cards */}
          <div className="mt-8 space-y-4">
            {/* Admin Demo */}
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-blue-800 flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  Admin Demo
                </CardTitle>
                <CardDescription className="text-blue-700">Try the administrator dashboard</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-1 text-sm text-blue-700 mb-3">
                  <p>
                    <strong>ID:</strong> admin@demo.com
                  </p>
                  <p>
                    <strong>Password:</strong> admin123
                  </p>
                </div>
                <Link href="/dashboard/admin">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Try Admin Dashboard</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Doctor Demo */}
            <Card className="bg-green-50 border-green-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-green-800 flex items-center">
                  <Stethoscope className="w-5 h-5 mr-2" />
                  Doctor Demo
                </CardTitle>
                <CardDescription className="text-green-700">Try the doctor dashboard</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-1 text-sm text-green-700 mb-3">
                  <p>
                    <strong>ID:</strong> doctor@demo.com
                  </p>
                  <p>
                    <strong>Password:</strong> doctor123
                  </p>
                </div>
                <Link href="/dashboard/doctor">
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white">Try Doctor Dashboard</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-6 h-6 bg-blue-600 rounded-lg flex items-center justify-center">
              <Heart className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold">MediCare Hospital</span>
          </div>
          <p className="text-gray-400 mb-4">Secure staff portal for hospital management</p>
          <div className="border-t border-gray-800 mt-6 pt-6 text-gray-400 text-sm">
            <p>&copy; 2024 MediCare Hospital. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
