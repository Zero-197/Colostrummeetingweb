import { MapPin, Calendar} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function VenuePage() {
  return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <Card className="text-center shadow-lg border">
            <CardContent className="p-8">
              <div className="flex items-center justify-center gap-2 text-2xl text-gray-600 mb-4">
                <MapPin className="w-6 h-6" />
                <span>University of Guelph, Guelph, ON, Canada</span>
              </div>
              <div className="flex items-center justify-center gap-6 text-lg text-gray-500">
                <div className="flex items-center gap-1">
                  <Calendar className="w-5 h-5" />
                  <span>May 20-22, 2026</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Venue Details */}
          <Card className="shadow-lg border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-green-600" />
                Venue Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">The Arboretum, University of Guelph</h3>
                <p className="text-gray-600 mb-2">
                  A beautiful natural setting providing an inspiring environment for scientific collaboration and
                  networking.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Program Schedule */}
          <Card className="shadow-lg border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Program Schedule
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Wednesday */}
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-bold text-lg text-green-700 mb-2">Wednesday, May 20, 2026</h3>
              </div>

              {/* Thursday */}
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold text-lg text-blue-700 mb-2">Thursday, May 21, 2026</h3>
              </div>

              {/* Friday */}
              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="font-bold text-lg text-purple-700 mb-2">Friday, May 22, 2026</h3>
              </div>
            </CardContent>
          </Card>


            <Card className="shadow-lg border">
              <CardHeader>
                <CardTitle>Topics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Badge className="bg-green-100 text-green-800 hover:bg-green-200 mx-1">Colostrum Bioactivity</Badge>
                  <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200 mx-1">Colostrum Management</Badge>
                  <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-200 mx-1">
                    Disease Prevention/Treatment
                  </Badge>
                  <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200 mx-1">Colostrogenesis</Badge>
                </div>
              </CardContent>
            </Card>
        </div>
      </div>
  )
}