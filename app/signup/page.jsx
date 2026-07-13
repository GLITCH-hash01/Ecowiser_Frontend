"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { toast } from "react-toastify"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Loader2, Zap } from "lucide-react"
import { authService } from "@/lib/auth"
import { IS_DEMO } from "@/lib/demo-data"

export default function SignupPage() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    first_name: "",
    last_name: "",
  })
  const [loading, setLoading] = useState(false)
  const [demoLoading, setDemoLoading] = useState(false)
  const router = useRouter()

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleDemoLogin = async () => {
    setDemoLoading(true)
    await new Promise((r) => setTimeout(r, 600))
    authService.demoLogin()
    toast.success("🎉 Demo mode active! Exploring Ecowiser with sample data.", {
      autoClose: 4000,
    })
    router.push("/dashboard")
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (IS_DEMO) {
      toast.info("🚀 Demo mode – sign-up is disabled. Entering demo instead!", { autoClose: 3000 })
      setDemoLoading(true)
      await new Promise((r) => setTimeout(r, 800))
      authService.demoLogin()
      toast.success("🎉 Demo mode active! Exploring Ecowiser with sample data.", { autoClose: 4000 })
      router.push("/dashboard")
      return
    }

    setLoading(true)
    try {
      await authService.signup(formData)
      toast.success("Account created successfully! Please sign in.")
      router.push("/login")
    } catch (error) {
      toast.error(error.message || "Signup failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Building2 className="h-8 w-8 text-green-600" />
            <span className="text-2xl font-bold">Ecowiser</span>
          </div>
          <CardTitle>Create your account</CardTitle>
          <CardDescription>Get started with your environmental data management</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">

          {/* ── Demo CTA ──────────────────────────────────────────── */}
          <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-center space-y-2">
            <p className="text-sm font-semibold text-amber-800">✨ Want to try it first?</p>
            <p className="text-xs text-amber-700">Skip sign-up and explore with our interactive demo.</p>
            <Button
              id="demo-signup-btn"
              type="button"
              onClick={handleDemoLogin}
              disabled={demoLoading}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white"
            >
              {demoLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Zap className="mr-2 h-4 w-4" />
              )}
              Enter Demo
            </Button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-muted-foreground">or create account</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="first_name">First Name</Label>
                <Input
                  id="first_name"
                  name="first_name"
                  placeholder="John"
                  value={formData.first_name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="last_name">Last Name</Label>
                <Input
                  id="last_name"
                  name="last_name"
                  placeholder="Doe"
                  value={formData.last_name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                name="username"
                placeholder="johndoe"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Create a strong password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading || demoLoading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Account
            </Button>
          </form>

          <div className="mt-4 text-center text-sm">
            <span className="text-muted-foreground">Already have an account? </span>
            <Link href="/login" className="text-green-600 hover:underline">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
