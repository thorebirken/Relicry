"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function NewItemPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    images: [] as string[],
    specs: {} as Record<string, any>
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const response = await fetch("/api/items", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.title,
          category: formData.category,
          imageUrls: formData.images,
          specs: formData.specs,
        }),
      })

      if (response.ok) {
        const item = await response.json()
        router.push(`/item/${item.id}`)
      }
    } catch (error) {
      console.error("Error creating item:", error)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Add New Collectible</h1>
        <p className="text-muted-foreground">
          Create a new collectible profile with AI assistance
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Step {step} of 4</CardTitle>
          <CardDescription>
            {step === 1 && "Upload photos of your collectible"}
            {step === 2 && "Select the category"}
            {step === 3 && "Answer questions about your item"}
            {step === 4 && "Review and publish"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="images">Upload Photos</Label>
                  <Input
                    id="images"
                    type="file"
                    multiple
                    accept="image/*"
                    className="mt-1"
                  />
                </div>
                <Button type="button" onClick={() => setStep(2)}>
                  Next: Select Category
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <select
                    id="category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full p-2 border rounded-2xl"
                  >
                    <option value="">Select a category</option>
                    <option value="CAR">Cars</option>
                    <option value="WATCH">Watches</option>
                    <option value="COIN">Coins</option>
                    <option value="STAMP">Stamps</option>
                    <option value="JEWELRY">Jewelry</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
                <div className="flex space-x-2">
                  <Button type="button" variant="outline" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button type="button" onClick={() => setStep(3)}>
                    Next: Answer Questions
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Enter the title of your collectible"
                    required
                  />
                </div>
                <div className="flex space-x-2">
                  <Button type="button" variant="outline" onClick={() => setStep(2)}>
                    Back
                  </Button>
                  <Button type="button" onClick={() => setStep(4)}>
                    Next: Review
                  </Button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <div className="p-4 bg-secondary rounded-lg">
                  <h3 className="font-semibold mb-2">Review Your Item</h3>
                  <p><strong>Title:</strong> {formData.title}</p>
                  <p><strong>Category:</strong> {formData.category}</p>
                  <p><strong>Images:</strong> {formData.images.length} uploaded</p>
                </div>
                <div className="flex space-x-2">
                  <Button type="button" variant="outline" onClick={() => setStep(3)}>
                    Back
                  </Button>
                  <Button type="submit">
                    Create Item
                  </Button>
                </div>
              </div>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  )
} 