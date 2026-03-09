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
                    { time: "17:00–19:00", activity: "Dinner and Social" },
                    { time: "18:00", activity: "Opening Remarks" },
                    { time: "18:05", activity: 'Keynote – Dr. Bruce German, UC Davis — “Colostrum: guiding a fragile gut into the real world”' },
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

                    // Thursday AM Keynotes (rearranged + titles)
                    {
                        time: "08:30",
                        activity:
                            'Keynote Presentation – Dr. Russ Hovey, UC Davis — “Cellular dynamics in the mammary gland during the transition to lactation”',
                    },
                    {
                        time: "09:15",
                        activity:
                            'Keynote Presentation – Dr. Chantal Farmer, AAFC — “Feeding to maximize mammary development in pregnant swine”',
                    },

                    { time: "10:00", activity: "Coffee Break" },
                    { time: "10:30", activity: "15-min Oral Presentations" },
                    { time: "11:30", activity: "Discussion Panel" },
                    { time: "12:00", activity: "Lunch" },

                    // Thursday PM Keynotes (rearranged + titles)
                    {
                        time: "13:00",
                        activity:
                            'Keynote Presentation – Dr. Marta Gonzalez-Cabrera, ULPGC — “Hacking colostrogenesis through the lens of small ruminants”',
                    },
                    {
                        time: "13:45",
                        activity:
                            'Keynote Presentation – Dr. Stephanie Langel, Case Western Reserve University School of Medicine — “From Mucosa to Milk: Trafficking Pathways That Shape Colostral Antibody Immunity”',
                    },

                    { time: "14:30", activity: "Coffee Break" },
                    { time: "15:00", activity: "Student Oral Competition" },
                    { time: "16:15", activity: "Discussion Panel" },
                    { time: "16:45", activity: "Closing Remarks" },
                ],
            },
            {
                location: "Elora Mill, Elora, ON",
                maps: "https://maps.google.com/?q=Elora+Mill,+Elora,+ON",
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

                    // Friday AM Keynotes (rearranged + titles)
                    {
                        time: "08:30",
                        activity:
                            'Keynote Presentation – Dr. Caitlin Vonderohe, Baylor College of Medicine — “Piglets on a Mission: Neonatal Swine as Powerful Models for Human Nutrition, Health, and Development”',
                    },
                    {
                        time: "09:15",
                        activity:
                            'Keynote Presentation – Dr. Josef Gross, University of Bern — “Beyond IgG: The impact of colostrum components on neonatal calf physiology and development”',
                    },

                    { time: "10:00", activity: "Coffee Break" },
                    { time: "10:30", activity: "15-min Oral Presentations" },
                    { time: "11:30", activity: "Discussion Panel" },
                    { time: "12:00", activity: "Lunch" },

                    // Friday PM Keynotes (rearranged + titles)
                    {
                        time: "13:00",
                        activity:
                            'Keynote Presentation – Dr. Nilusha Malmuthuge, University of Calgary — “Colostrum Management To Nuture the Neonatal Calf Gut Microbiome: Moving Beyond Passive Immunity”',
                    },
                    {
                        time: "13:45",
                        activity:
                            'Keynote Presentation – Dr. Sabine Mann, Cornell University — “Navigating colostrum production, harvest, and feeding management to achieve excellent transfer of passive immunity”',
                    },

                    { time: "14:30", activity: "Coffee Break" },
                    { time: "15:00", activity: "15-min Oral Presentations" },
                    { time: "16:00", activity: "Discussion Panel" },
                    { time: "16:30", activity: "Closing Remarks" },
                ],
            },
        ],
    },
]

// Producer Day location correction (if present elsewhere in your data, this will fix it)
const PRODUCER_DAY_OLD = "Peter Clark Hall"
const PRODUCER_DAY_NEW = "Rozanski Hall, University of Guelph"
const PRODUCER_DAY_NEW_MAPS = "https://maps.google.com/?q=Rozanski+Hall,+University+of+Guelph"

const programWithProducerDayFix = program.map((d) => ({
    ...d,
    venues: d.venues.map((v) =>
        v.location.includes(PRODUCER_DAY_OLD)
            ? { ...v, location: PRODUCER_DAY_NEW, maps: PRODUCER_DAY_NEW_MAPS }
            : v
    ),
}))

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
                    {programWithProducerDayFix.map((day, idx) => (
                        <Card key={idx} className="shadow-lg hover:shadow-xl transition-shadow border border-orange-200">
                            <CardContent className="p-6 sm:p-8">
                                {/* Day header */}
                                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">{day.day}</h2>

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
