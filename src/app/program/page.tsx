import { Card, CardContent } from "@/components/ui/card"
import { Calendar, MapPin } from "lucide-react"
import Link from "next/link"

const program = [
    {
        day: "Wednesday, May 20",
        venues: [
            {
                location: "The University Club, University of Guelph",
                maps: "https://maps.google.com/?q=The+University+Club,+University+of+Guelph",
                sessions: [
                    { time: "18:00", activity: "Opening Remarks" },
                    { time: "18:05", activity: "Keynote – Dr. Bruce German, UC Davis" },
                    { time: "17:00–19:00", activity: "Dinner and Social" },
                ],
            },
        ],
    },
    {
        day: "Thursday, May 21",
        venues: [
            {
                location: "The Arboretum, University of Guelph",
                maps: "https://maps.google.com/?q=The+Arboretum,+University+of+Guelph",
                sessions: [
                    { time: "08:00", activity: "Coffee Break" },
                    { time: "08:25", activity: "Opening Remarks" },
                    { time: "08:30", activity: "Keynote – Dr. Nilusha Malmuthuge, University of Calgary" },
                    { time: "09:00", activity: "Keynote – Dr. Sabine Mann, Cornell University" },
                    { time: "09:30", activity: "15-min Oral Presentations" },
                    { time: "10:00", activity: "Coffee Break" },
                    { time: "10:30", activity: "15-min Oral Presentations" },
                    { time: "11:30", activity: "Discussion Panel" },
                    { time: "12:00", activity: "Lunch" },
                    { time: "13:30", activity: "Keynote Presentation" },
                    { time: "14:00", activity: "Keynote Presentation" },
                    { time: "14:30", activity: "Coffee Break" },
                    { time: "15:00", activity: "Student Oral Competition" },
                    { time: "16:15", activity: "Discussion Panel" },
                    { time: "16:45", activity: "Closing Remarks" },
                ],
            },
            {
                location: "Osborne Farms",
                maps: "https://maps.google.com/?q=Osborne+Farms",
                sessions: [{ time: "17:00–20:00", activity: "Dinner and Social" }],
            },
        ],
    },
    {
        day: "Friday, May 22",
        venues: [
            {
                location: "The Arboretum, University of Guelph",
                maps: "https://maps.google.com/?q=The+Arboretum,+University+of+Guelph",
                sessions: [
                    { time: "08:00", activity: "Coffee Break" },
                    { time: "08:30", activity: "Keynote – Dr. Russ Hovey, UC Davis" },
                    { time: "09:00", activity: "Keynote – Dr. Chantal Farmer, AAFC" },
                    { time: "09:30", activity: "15-min Oral Presentations" },
                    { time: "10:00", activity: "Coffee Break" },
                    { time: "10:30", activity: "15-min Oral Presentations" },
                    { time: "11:30", activity: "Discussion Panel" },
                    { time: "12:00", activity: "Lunch" },
                    { time: "13:30", activity: "Keynote Presentation" },
                    { time: "14:00", activity: "Keynote Presentation" },
                    { time: "14:30", activity: "Coffee Break" },
                    { time: "15:00", activity: "15-min Oral Presentations" },
                    { time: "16:00", activity: "Discussion Panel" },
                    { time: "16:30", activity: "Closing Remarks" },
                ],
            },
        ],
    },
]

export default function ProgramPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-white to-orange-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                {/* Header */}
                <header className="mb-12 text-center">
                    <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 flex items-center justify-center gap-3">
                        <Calendar className="w-8 h-8 text-orange-600" />
                        Conference Program
                    </h1>

                </header>

                {/* Days */}
                <div className="space-y-12">
                    {program.map((day, idx) => (
                        <Card
                            key={idx}
                            className="shadow-lg hover:shadow-xl transition-shadow border border-orange-200"
                        >
                            <CardContent className="p-6 sm:p-8">
                                {/* Day header */}
                                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                                    {day.day}
                                </h2>

                                <div className="space-y-10">
                                    {day.venues.map((venue, vidx) => (
                                        <div key={vidx}>
                                            {/* Location */}
                                            <div className="flex items-center gap-2 mb-5">
                                                <MapPin className="w-5 h-5 text-orange-600" />
                                                <Link
                                                    href={venue.maps}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-orange-700 font-semibold hover:underline text-sm sm:text-base"
                                                >
                                                    {venue.location}
                                                </Link>
                                            </div>

                                            {/* Timeline */}
                                            <div className="relative border-l-2 border-orange-300 pl-6 space-y-6">
                                                {venue.sessions.map((session, sidx) => (
                                                    <div key={sidx} className="relative group">
                                                        {/* Dot */}
                                                        <span className="absolute -left-3 top-3 w-4 h-4 rounded-full bg-orange-500 ring-4 ring-orange-200 group-hover:scale-110 transition-transform" />

                                                        {/* Content */}
                                                        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6">
                                                            <div className="bg-orange-500 text-white font-bold px-4 py-2 rounded-md text-sm sm:text-base min-w-[100px] text-center shadow-md">
                                                                {session.time}
                                                            </div>
                                                            <p className="text-gray-900 text-base sm:text-lg leading-snug mt-2 sm:mt-0">
                                                                {session.activity}
                                                            </p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    )
}
