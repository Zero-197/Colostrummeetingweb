import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Award } from "lucide-react"

const committee = [
    {
        id: 1,
        name: "Dr. Michael Steele",
        role: "Co-chair",
        affiliation: "Department of Animal Biosciences, University of Guelph",
        image: "/michael.jpg?height=300&width=300", // reemplazar con ruta real
        expertise: ["Ruminant Physiology", "Gastrointestinal Development", "Colostrum Bioactivity", "Calf Health"],
        bio: "Dr. Michael Steele is a Professor in the Department of Animal Biosciences at the University of Guelph, where he leads an internationally recognized research program in ruminant physiology. His work takes a systems-level approach to understanding physiological development, spanning from molecular mechanisms to whole-animal outcomes. A primary focus of his research is advancing knowledge of how pre-weaning nutritional and management strategies influence gastrointestinal development and metabolic function in livestock species, particularly the bioactivity of colostrum and factors affecting passive immunity transfer.",
        highlights: [
            "Professor at University of Guelph",
            "Leader in colostrum bioactivity research",
            "Focus on calf health and long-term productivity",
            "Collaborative, applied livestock research",
        ],
    },
    {
        id: 2,
        name: "Dr. Amanda Fischer-Tlustos",
        role: "Co-chair",
        affiliation: "Department of Animal Science, University of California, Davis",
        image: "/amanda.jpg?height=300&width=300", // reemplazar con ruta real
        expertise: ["Colostrogenesis", "Mammary Energetics", "Calf Gastrointestinal Development", "Colostrum Composition"],
        bio: "Dr. Amanda Fischer-Tlustos is an NSERC Postdoctoral Fellow at UC Davis. She received her M.Sc. from the University of Alberta on colostrum management practices, and her Ph.D. at the University of Guelph on maternal, metabolic, and mammary-level factors influencing colostrum composition. Her current work focuses on characterizing mammary energetics during the dry and lactating periods and unraveling the prepartum process of colostrogenesis, with the ultimate goal of improving cow and calf production efficiency.",
        highlights: [
            "NSERC Postdoctoral Fellow at UC Davis",
            "Ph.D. in bovine colostrum composition",
            "Focus on mammary energetics and colostrogenesis",
            "Bridges maternal and calf nutrition",
        ],
    },
    {
        id: 3,
        name: "Dr. Rupert Bruckmaier",
        role: "Committee Member",
        affiliation: "Department of Veterinary Physiology, University of Bern",
        image: "/rupert.png?height=300&width=300", // reemplazar con ruta real
        expertise: ["Lactation Biology", "Colostrum Immunology", "Endocrine & Metabolic Regulation", "Passive Immunity Transfer"],
        bio: "Dr. Rupert Bruckmaier is Professor Emeritus of Veterinary Physiology at the University of Bern. His career produced foundational contributions to understanding lactation, mammary gland function, and colostrum biology. His research addressed immunological, endocrine, and metabolic regulation of colostrum production and factors influencing passive immunity transfer in calves. He is internationally recognized, receiving the ASAS President’s Award for International Achievements and being named an ADSA Fellow.",
        highlights: [
            "Professor Emeritus, University of Bern",
            "Pioneer in colostrum immunology research",
            "ASAS President’s Award recipient",
            "ADSA Fellow",
        ],
    },
    {
        id: 4,
        name: "Dr. Anastasio Argüello Henriquez",
        role: "Committee Member",
        affiliation: "Department of Animal Pathology, Production, Food Science and Technology, ULPGC",
        image: "/tacho.png?height=300&width=300", // reemplazar con ruta real
        expertise: ["Small Ruminant Production", "Milk & Cheese Quality", "Goat Passive Immunity", "Animal Physiology"],
        bio: "Dr. Arguello Henriquez is Professor at ULPGC since 2003, focusing on small ruminant meat and cheese production, quality, and passive immunity in goat kids. He has authored over 150 scientific papers and proceedings. He founded and chaired the inaugural International Scientific Meeting on Colostrum in 2022, held in Las Palmas, Gran Canaria, establishing a global platform for advancing neonatal immunity research.",
        highlights: [
            "Professor at ULPGC since 2003",
            "Founder of the International Scientific Meeting on Colostrum",
            "150+ scientific publications",
            "Leader in goat passive immunity research",
        ],
    },
    {
        id: 5,
        name: "Dr. Chantal Farmer",
        role: "Committee Member",
        affiliation: "Agriculture and Agri-Food Canada (AAFC)",
        image: "/chantal.jpg?height=300&width=300", // reemplazar con ruta real
        expertise: ["Sow Lactation", "Mammary Gland Development", "Neonatal Piglet Survival", "Endocrinology"],
        bio: "Dr. Farmer is a world-renowned scientist working in sow lactation biology. Her research goal has" +
            " always been to improve sow milk yield and performance of suckling piglets. She was a pioneer in" +
            " studying mammary development in gilts and her work focuses on the impacts of hormones," +
            " management and nutrition in this crucial process. Dr. Farmer is the sole editor of two books on" +
            " gestating and lactating sow, and suckling and weaned piglets, which were also translated and published in Chinese.",
        highlights: [
            "Expert in sow lactation",
            "Pioneer in the study of mammary development in swine",
            "International recognition as guest-speaker",
            "175 scientific articles published in peer-reviewed journals",
        ],
    },
]

export default function CommitteesPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid gap-8 md:gap-12">
                    {committee.map((member, index) => (
                        <Card
                            key={member.id}
                            className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                        >
                            <CardContent className="p-0">
                                <div
                                    className={`grid lg:grid-cols-5 gap-0 ${
                                        index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                                    }`}
                                >
                                    {/* Image */}
                                    <div
                                        className={`lg:col-span-2 ${
                                            index % 2 === 1 ? "lg:col-start-4" : ""
                                        }`}
                                    >
                                        <div className="relative w-full aspect-[3/4] md:aspect-[4/5] bg-gray-100">
                                            <Image
                                                src={member.image || "/placeholder.svg"}
                                                alt={member.name}
                                                fill
                                                className="object-cover object-center"
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div
                                        className={`lg:col-span-3 p-8 lg:p-12 ${
                                            index % 2 === 1 ? "lg:col-start-1" : ""
                                        }`}
                                    >
                                        <div className="space-y-6">
                                            {/* Header */}
                                            <div>
                                                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                                                    {member.name}
                                                </h2>
                                                <p className="text-xl text-blue-600 font-semibold mb-1">
                                                    {member.role}
                                                </p>
                                                <div className="flex items-start gap-2 text-gray-600 mb-2">
                                                    <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                                                    <p className="font-medium">{member.affiliation}</p>
                                                </div>
                                            </div>

                                            {/* Expertise */}
                                            <div>
                                                <h3 className="text-sm font-semibold text-gray-700 mb-3">
                                                    AREAS OF EXPERTISE
                                                </h3>
                                                <div className="flex flex-wrap gap-2">
                                                    {member.expertise.map((area, idx) => (
                                                        <Badge
                                                            key={idx}
                                                            variant="secondary"
                                                            className="bg-blue-100 text-blue-800 hover:bg-blue-200"
                                                        >
                                                            {area}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Biography */}
                                            <div>
                                                <h3 className="text-sm font-semibold text-gray-700 mb-3">
                                                    BIOGRAPHY
                                                </h3>
                                                <p className="text-gray-600 leading-relaxed">
                                                    {member.bio}
                                                </p>
                                            </div>

                                            {/* Highlights */}
                                            <div>
                                                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                                    <Award className="w-4 h-4" />
                                                    KEY HIGHLIGHTS
                                                </h3>
                                                <ul className="space-y-2">
                                                    {member.highlights.map((highlight, idx) => (
                                                        <li key={idx} className="flex items-start gap-3">
                                                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                                                            <span className="text-gray-600 text-sm">
                                      {highlight}
                                    </span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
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
