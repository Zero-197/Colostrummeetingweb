import { Card, CardContent } from "@/components/ui/card"
import { Calendar, MapPin, Bus, Clock } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const eventInfo = [
    {
        day: "Wednesday, May 20th, 2026",
        location: "The Summerlee Science Complex, University of Guelph",
        maps: "https://maps.google.com/?q=Summerlee+Science+Complex,+University+of+Guelph",
        description: [
            "The conference will commence with an opening reception, featuring a keynote presentation by Dr. Bruce German (University of California - Davis), followed by a dinner and social.",
            "This event will take place at The Summerlee Science Complex at the University of Guelph.",
        ],
        logistics: [
            "Transportation will not be provided from hotels to this event.",
            "It is only a 10 min walk from the Delta Hotel and Student Accommodation.",
            "It is only a 15-minute taxi ride from Staybridge Suites.",
            "Please see the map below for the location of the opening reception.",
        ],
        image: "/SSC MAP.jpg",
        imageAlt: "Map showing the location of The Summerlee Science Complex at the University of Guelph",
    },
    {
        day: "Thursday, May 21st, 2026",
        location: "Elora Mill, Elora, Ontario",
        maps: "https://maps.google.com/?q=Elora+Mill,+Elora,+ON",
        description: [
            "On Thursday, May 21st, the conference will host a special dinner and social event in the picturesque town of Elora, Ontario, at the historic Elora Mill.",
            "Perched along the Grand River, the beautifully restored Elora Mill offers stunning views of the Elora Gorge and is known for its unique blend of natural beauty and refined hospitality.",
        ],
        logistics: [
            "Transportation will be provided directly from the Arboretum to the Elora Mill.",
            "Return transportation will be available at the end of the evening to both the Delta Hotel and Staybridge Suites.",
        ],
    },
]

export default function ConferenceSocialEventsPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-white to-orange-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                <header className="mb-12 text-center">
                    <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 flex items-center justify-center gap-3">
                        <Calendar className="w-8 h-8 text-orange-600" />
                        Social Events & Venue Information
                    </h1>
                    <p className="mt-4 text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
                        Important details about the conference opening reception and special dinner event.
                    </p>
                </header>

                <div className="space-y-12">
                    {eventInfo.map((event, idx) => (
                        <Card
                            key={idx}
                            className="shadow-lg hover:shadow-xl transition-shadow border border-orange-200"
                        >
                            <CardContent className="p-6 sm:p-8">
                                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                                    {event.day}
                                </h2>

                                <div className="flex items-center gap-2 mb-6">
                                    <MapPin className="w-5 h-5 text-orange-600 shrink-0" />
                                    <Link
                                        href={event.maps}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-orange-700 font-semibold hover:underline text-sm sm:text-base"
                                    >
                                        {event.location}
                                    </Link>
                                </div>

                                <div
                                    className={`grid gap-8 ${
                                        event.image ? "lg:grid-cols-[1.2fr_0.8fr]" : "lg:grid-cols-1"
                                    }`}
                                >
                                    <div className="space-y-6">
                                        <div className="space-y-4">
                                            {event.description.map((paragraph, pidx) => (
                                                <p
                                                    key={pidx}
                                                    className="text-gray-800 text-base sm:text-lg leading-relaxed"
                                                >
                                                    {paragraph}
                                                </p>
                                            ))}
                                        </div>

                                        <div className="rounded-2xl border border-orange-200 bg-white/80 p-5 shadow-sm">
                                            <div className="flex items-center gap-2 mb-4">
                                                <Bus className="w-5 h-5 text-orange-600" />
                                                <h3 className="text-lg font-semibold text-gray-900">
                                                    Transportation & Logistics
                                                </h3>
                                            </div>

                                            <ul className="space-y-3">
                                                {event.logistics.map((item, lidx) => (
                                                    <li key={lidx} className="flex items-start gap-3">
                                                        <Clock className="w-4 h-4 text-orange-500 mt-1 shrink-0" />
                                                        <span className="text-gray-700 text-sm sm:text-base leading-relaxed">
                              {item}
                            </span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    <div>
                                        {event.image && (
                                            <div className="rounded-2xl overflow-hidden border border-orange-200 bg-white shadow-md">
                                                <div className="relative w-full h-[260px] sm:h-[340px]">
                                                    <Image
                                                        src={event.image}
                                                        alt={event.imageAlt || event.location}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                                <div className="p-4">
                                                    <p className="text-sm text-gray-600">
                                                        Location map for the opening reception.
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    )
}