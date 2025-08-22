import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center space-y-8 mb-16">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Catalog Your{" "}
            <span className="text-primary">Collectibles</span>
            <br />
            Connect with Collectors
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Upload photos, answer a few questions, and let AI help you create 
            standardized profiles for your collectibles. Join a community of 
            passionate collectors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signin">
              <Button size="lg" className="text-lg px-8 py-3">
                Get Started
              </Button>
            </Link>
            <Link href="/feed">
              <Button variant="outline" size="lg" className="text-lg px-8 py-3">
                Browse Collectibles
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader>
              <CardTitle>AI-Powered Cataloging</CardTitle>
              <CardDescription>
                Upload photos and let our AI extract specifications and details
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Simply upload photos of your collectible and answer a few questions. 
                Our AI will help identify key details and create a comprehensive profile.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Rarity & Value Estimates</CardTitle>
              <CardDescription>
                Get transparent rarity scores and value estimates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Our algorithm considers production numbers, condition, provenance, 
                and market data to provide accurate rarity scores and value estimates.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Social Community</CardTitle>
              <CardDescription>
                Connect with fellow collectors and share your passion
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Follow other collectors, join category communities, and engage 
                in discussions about your favorite collectibles.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Categories Preview */}
        <div className="text-center space-y-8">
          <h2 className="text-3xl font-bold">Popular Categories</h2>
          <div className="grid md:grid-cols-5 gap-4">
            {[
              { name: "Cars", count: "2.4k", color: "bg-red-100 text-red-800" },
              { name: "Watches", count: "1.8k", color: "bg-blue-100 text-blue-800" },
              { name: "Coins", count: "3.2k", color: "bg-yellow-100 text-yellow-800" },
              { name: "Stamps", count: "1.1k", color: "bg-green-100 text-green-800" },
              { name: "Jewelry", count: "900", color: "bg-purple-100 text-purple-800" },
            ].map((category) => (
              <Card key={category.name} className="text-center">
                <CardContent className="pt-6">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${category.color} mb-3`}>
                    <span className="font-bold text-lg">{category.name[0]}</span>
                  </div>
                  <h3 className="font-semibold">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.count} items</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
} 