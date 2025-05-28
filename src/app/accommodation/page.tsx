import { Construction } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function AccommodationPage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <Card className="w-full max-w-md text-center shadow-lg border">
        <CardContent className="p-8 space-y-6">
          <div className="w-20 h-20 mx-auto bg-teal-600 rounded-full flex items-center justify-center">
            <Construction className="w-10 h-10 text-white" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-gray-800">Under Construction</h1>
            <p className="text-gray-600">
              Accommodation information is being updated. Hotel recommendations and booking details will be available
              soon.
            </p>
          </div>
          <Link href="/">
            <Button className="w-full bg-blue-600 hover:bg-blue-700">Back to Welcome</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
