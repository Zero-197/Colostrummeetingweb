import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Award, Calendar, ParkingCircle, Clock, Mic, Users } from "lucide-react"

const schedule = [
    { time: "10:00 AM – 12:00 PM", label: "Keynote Presentations", icon: Mic },
    { time: "12:00 PM – 1:00 PM",  label: "Lunch",                  icon: Users },
    { time: "1:00 PM – 2:30 PM",   label: "Producer Panel",          icon: Users },
]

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

            {/* HERO */}
            <div className="bg-gradient-to-r from-orange-600 to-amber-500 text-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
                    <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
                        Producer Day 2026
                    </h1>
                    <p className="text-base sm:text-lg text-orange-100 mb-8 max-w-2xl leading-relaxed">
                        A dedicated day for dairy producers to ask questions, learn from world-class experts,
                        and connect with peers from across the industry.
                    </p>
                    <div className="flex flex-wrap gap-3 mb-8">
                        <span className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                            <Calendar className="w-4 h-4" />
                            Saturday, May 23rd, 2026
                        </span>
                        <span className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                            <Clock className="w-4 h-4" />
                            10:00 AM – 2:30 PM
                        </span>
                        <span className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                            <MapPin className="w-4 h-4" />
                            Rozanski Hall, University of Guelph
                        </span>
                    </div>
                    <a
                        href="https://uguelph.sabreconnect.com/registration/Register/default.aspx?code=ISMC2026"
                        className="inline-block bg-white text-orange-600 px-6 py-3 rounded-xl font-semibold hover:bg-orange-50 transition shadow-md text-sm sm:text-base"
                    >
                        Register — $35 per person
                    </a>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">

                {/* ABOUT + SCHEDULE */}
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-white shadow-md rounded-2xl p-6 sm:p-8">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">About Producer Day</h2>
                        <div className="text-gray-600 leading-relaxed space-y-3 text-sm sm:text-base">
                            <p>
                                Ask your calf management, health, and nutrition questions when you register,
                                and our keynote speakers will shape the morning program around them.
                            </p>
                            <p>
                                After lunch, the focus turns to on-farm application with a producer panel,
                                followed by an optional tour of the Ontario Dairy Research Centre and Ontario
                                Beef Research Centre.
                            </p>
                            <p>
                                The day ends with an optional visit to the state-of-the-art Ontario Dairy
                                Research Center in Elora, ON.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white shadow-md rounded-2xl p-6 sm:p-8">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Day Schedule</h2>
                        <ol className="space-y-4">
                            {schedule.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-4">
                                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-100 border-2 border-orange-300 flex items-center justify-center">
                                        <item.icon className="w-5 h-5 text-orange-600" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-800 text-sm sm:text-base">{item.label}</p>
                                        <p className="text-orange-600 text-xs sm:text-sm font-medium">{item.time}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>

                {/* LOCATION AND PARKING */}
                <div className="bg-white shadow-md rounded-2xl p-6 sm:p-8">
                    <div className="grid lg:grid-cols-[1fr_1.4fr] gap-8 items-start">
                        <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm max-w-xs mx-auto w-full">
                            <Image
                                src="/PD MAP.jpeg"
                                alt="Parking map showing convenient lots and walking routes to Rozanski Hall"
                                width={600}
                                height={450}
                                className="w-full h-auto object-contain"
                            />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <ParkingCircle className="w-6 h-6 text-blue-600" />
                                Location and Parking
                            </h2>
                            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                                Parking is free in every lot at the University on weekends. Please see the
                                map for the most convenient parking options and walking routes to Rozanski Hall.
                            </p>
                        </div>
                    </div>
                </div>

                {/* SPEAKERS */}
                <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center">
                        Keynote Speakers
                    </h2>
                    <div className="grid gap-8">
                        {producerSpeakers.map((speaker, index) => (
                            <Card
                                key={speaker.id}
                                className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-2xl border-0"
                            >
                                <CardContent className="p-0">
                                    <div className={`flex flex-col lg:flex-row ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                                        {/* PHOTO */}
                                        <div className="lg:w-2/5 relative">
                                            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[260px] sm:min-h-[320px] bg-gray-100">
                                                <Image
                                                    src={speaker.image || "/placeholder.svg"}
                                                    alt={speaker.name}
                                                    fill
                                                    className="object-cover object-top"
                                                />
                                            </div>
                                        </div>

                                        {/* TEXT */}
                                        <div className="lg:w-3/5 p-6 sm:p-8 lg:p-10">
                                            <span className="inline-block bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full mb-3 uppercase tracking-wide">
                                                {speaker.role}
                                            </span>
                                            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
                                                {speaker.name}
                                            </h3>
                                            <div className="flex items-start gap-2 text-gray-500 mb-5">
                                                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                                                <p className="text-sm">{speaker.affiliation}</p>
                                            </div>
                                            <p className="text-gray-600 leading-relaxed text-sm sm:text-base mb-6">
                                                {speaker.bio}
                                            </p>
                                            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                                                <Award className="w-4 h-4" /> Key Highlights
                                            </h4>
                                            <ul className="space-y-2">
                                                {speaker.highlights.map((h, idx) => (
                                                    <li key={idx} className="flex items-start gap-3">
                                                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 shrink-0" />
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
        </div>
    )
}
