import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Award, Calendar, ParkingCircle } from "lucide-react"

const producerSpeakers = [
    {
        id: 1,
        name: "Dr. Dave Renaud",
        role: "Keynote Speaker",
        affiliation: "Department of Population Medicine, University of Guelph",
        image: "/dave.jpg",
        bio: "Dr. Dave Renaud is an Associate Professor at the University of Guelph. He received his DVM from the Ontario Veterinary College and a PhD in epidemiology from the Department of Population Medicine at the University of Guelph. His research focuses on identifying factors associated with improving cattle health, specifically in calves, and evaluating alternative management strategies to reduce antimicrobial use. He is also a practicing veterinarian working with dairy producers and calf raisers around the Guelph area.",
        highlights: [
            "Associate Professor at University of Guelph",
            "Expert in calf health and epidemiology",
            "Focus on reducing antimicrobial use",
            "Practicing veterinarian for dairy producers",
        ],
    },
    {
        id: 2,
        name: "Dr. Sabine Mann",
        role: "Keynote Speaker",
        affiliation: "Department of Population Medicine and Diagnostic Sciences, Cornell University",
        image: "/sabine.png",
        bio: "Dr. Sabine Mann is an Associate Professor of Ambulatory and Production Medicine at Cornell University. She received her DVM degree from Hannover, Germany, her veterinary doctorate from LMU Munich, Germany, and her PhD from Cornell University in transition cow nutrition, physiology, and epidemiology. Her research focuses on metabolism, nutrition, and immunology, with interest in nutritional strategies that improve resilience in newborn calves and postpartum cows.",
        highlights: [
            "Associate Professor at Cornell University",
            "Expert in calf and transition cow physiology",
            "Focus on metabolism and immunology",
            "International research background",
        ],
    },
    {
        id: 3,
        name: "Dr. Michael Steele",
        role: "Keynote Speaker",
        affiliation: "Department of Animal Biosciences, University of Guelph",
        image: "/michael.jpg",
        bio: "Dr. Michael Steele is a Professor at the University of Guelph, where his research focuses on how colostrum, milk programs, and early feeding strategies influence calf health, metabolism, and long-term performance. He collaborates with producers and industry partners to transform science into practical on-farm solutions. He has authored over 100 high-impact publications and is widely recognized for advancing calf welfare and dairy sustainability.",
        highlights: [
            "Professor at University of Guelph",
            "Leader in calf nutrition and colostrum research",
            "100+ peer-reviewed publications",
            "Strong industry collaboration",
        ],
    },
]

export default function ProducerDayPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-100">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
                <div className="bg-white shadow-md rounded-xl p-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Producer Day 2026
                    </h1>

                    {/* DATE */}
                    <div className="flex items-center gap-3 text-gray-700 mb-4">
                        <Calendar className="w-5 h-5" />
                        <p className="font-medium">
                            Saturday, May 23rd, 2026 — 10:00 AM to 2:30 PM
                        </p>
                    </div>

                    {/* LOCATION */}
                    <div className="flex items-center gap-3 text-gray-700 mb-4">
                        <MapPin className="w-5 h-5" />
                        <p className="font-medium">
                            Rozanski Hall, University of Guelph
                        </p>
                    </div>

                    {/* DESCRIPTION */}
                    <div className="text-gray-600 leading-relaxed mb-6 space-y-3">
                        <p>
                            <span className="font-semibold text-gray-800">
                                About Producer Day:
                            </span>{" "}
                            Ask your calf management, health, and nutrition questions when you
                            register, and our keynote speakers will shape the morning program
                            around them.
                        </p>

                        <p>
                            After lunch, the focus turns to on-farm application with a producer
                            panel, followed by an optional tour of the Ontario Dairy Research
                            Centre and Ontario Beef Research Centre.
                        </p>

                        <div>
                            <p className="font-semibold text-gray-800 mb-1">Schedule:</p>
                            <ul className="list-disc list-inside space-y-1">
                                <li>10:00 AM to 12:00 PM – Keynote presentations</li>
                                <li>12:00 PM to 1:00 PM – Lunch</li>
                                <li>1:00 PM to 2:30 PM – Producer panel</li>
                            </ul>
                        </div>

                        <p>
                            Followed by an optional tour of the state-of-the-art Ontario Dairy
                            Research Center in Elora, ON.
                        </p>
                    </div>

                    {/* BUTTON */}
                    <a
                        href="https://uguelph.sabreconnect.com/registration/Register/default.aspx?code=ISMC2026"
                        className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                        Register — $35 per person
                    </a>
                </div>

                {/* LOCATION AND PARKING */}
                <div className="bg-white shadow-md rounded-xl p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <ParkingCircle className="w-6 h-6 text-blue-600" />
                        Location and Parking
                    </h2>
                    <p className="text-gray-600 leading-relaxed mb-6">
                        Parking is free in every lot at the University on weekends. However, please see below for the
                        most convenient parking options and how to walk to Rozanski Hall from each parking lot.
                    </p>
                    <div className="relative w-full rounded-lg overflow-hidden border border-gray-200">
                        <Image
                            src="/PD MAP.jpeg"
                            alt="Parking map showing convenient lots and walking routes to Rozanski Hall"
                            width={1200}
                            height={900}
                            className="w-full h-auto object-contain"
                        />
                    </div>
                </div>

                <div className="grid gap-10 md:gap-12">
                    {producerSpeakers.map((speaker, index) => (
                        <Card key={speaker.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                            <CardContent className="p-0">
                                <div className={`grid lg:grid-cols-5 gap-0 ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}>
                                    <div className={`lg:col-span-2 ${index % 2 === 1 ? "lg:col-start-4" : ""}`}>
                                        <div className="relative w-full aspect-[3/4] md:aspect-[4/5] bg-gray-100">
                                            <Image
                                                src={speaker.image || "/placeholder.svg"}
                                                alt={speaker.name}
                                                fill
                                                className="object-cover object-center"
                                            />
                                        </div>
                                    </div>

                                    <div className={`lg:col-span-3 p-8 lg:p-12 ${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                                        <h2 className="text-3xl font-bold text-gray-900 mb-2">{speaker.name}</h2>
                                        <p className="text-xl text-blue-600 font-semibold mb-1">{speaker.role}</p>

                                        <div className="flex items-start gap-2 text-gray-600 mb-4">
                                            <MapPin className="w-5 h-5 mt-0.5" />
                                            <p className="font-medium">{speaker.affiliation}</p>
                                        </div>

                                        <h3 className="text-sm font-semibold text-gray-700 mb-3">BIOGRAPHY</h3>
                                        <p className="text-gray-600 leading-relaxed mb-6">{speaker.bio}</p>

                                        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                            <Award className="w-4 h-4" /> KEY HIGHLIGHTS
                                        </h3>
                                        <ul className="space-y-2">
                                            {speaker.highlights.map((h, idx) => (
                                                <li key={idx} className="flex items-start gap-3">
                                                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                                                    <span className="text-gray-600 text-sm">{h}</span>
                                                </li>
                                            ))}
                                        </ul>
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