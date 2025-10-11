"use client"

import { useState } from "react"
import { Button } from "@/components/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export default function CreateQuotationPage() {
  const [formData, setFormData] = useState({
    clientName: "",
    projectName: "",
    description: "",
    area: "",
    projectType: "",
    location: "",
    startDate: "",
    endDate: "",
    budget: "",
    currency: "INR",
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Quotation Created:", formData)
    alert("Quotation created successfully!")
  }

  return (
    <main className="min-h-screen bg-background text-foreground flex justify-center items-start py-10">
      <Card className="w-full max-w-3xl p-6 shadow-lg border border-border">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">Create New Quotation</CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label>Client Name</Label>
              <Input name="clientName" value={formData.clientName} onChange={handleChange} required />
            </div>

            <div>
              <Label>Project Name</Label>
              <Input name="projectName" value={formData.projectName} onChange={handleChange} required />
            </div>

            <div>
              <Label>Project Description</Label>
              <Textarea name="description" value={formData.description} onChange={handleChange} rows={3} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Project Area (sq.ft)</Label>
                <Input type="number" name="area" value={formData.area} onChange={handleChange} />
              </div>

              <div>
                <Label>Project Type</Label>
                <Select onValueChange={(val) => setFormData({ ...formData, projectType: val })}>
                  <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="residential">Residential</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                    <SelectItem value="industrial">Industrial</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Location</Label>
              <Input name="location" value={formData.location} onChange={handleChange} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Expected Start Date</Label>
                <Input type="date" name="startDate" value={formData.startDate} onChange={handleChange} />
              </div>
              <div>
                <Label>Expected Completion</Label>
                <Input type="date" name="endDate" value={formData.endDate} onChange={handleChange} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Estimated Budget</Label>
                <Input type="number" name="budget" value={formData.budget} onChange={handleChange} />
              </div>
              <div>
                <Label>Currency</Label>
                <Select onValueChange={(val) => setFormData({ ...formData, currency: val })}>
                  <SelectTrigger><SelectValue placeholder="INR" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INR">INR</SelectItem>
                    <SelectItem value="USD">USD</SelectItem>
                    <SelectItem value="EUR">EUR</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button type="submit" className="w-full mt-4">
              Create Quotation
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}
