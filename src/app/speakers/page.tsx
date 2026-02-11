import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, GraduationCap, Award } from "lucide-react"

const speakers = [
    {
        id: 1,
        name: "Dr. John Bruce German",
        title: "Professor & Director",
        affiliation: "Department of Food Science and Technology, University of California, Davis",
        institute: "Foods for Health Institute",
        education: "Ph.D. in Food Chemistry, Cornell University",
        image: "/jhon.jpg?height=300&width=300",
        expertise: ["Food Chemistry", "Personalized Nutrition", "Milk Glycobiome", "Infant Development"],
        bio: "Dr. German is a distinguished professor and Director of the Foods for Health Institute at UC Davis. His research focuses on understanding how foods can improve health, using milk as a model due to its evolutionary purpose of nourishing growing mammals. He explores the physical, functional, and nutritional properties of food components, with particular interest in personalized nutrition and early life nutrition's impact on infant development and long-term health.",
        highlights: [
            "Director of Foods for Health Institute",
            "Expert in human milk glycobiome",
            "Pioneer in personalized nutrition research",
            "Extensive publications in peer-reviewed journals",
        ],
    },
    {
        id: 2,
        name: "Dr. Sabine Mann",
        title: "Associate Professor",
        affiliation: "Department of Population Medicine and Diagnostic Sciences, Cornell University",
        specialization: "Ambulatory and Production Medicine",
        education: "DVM (Hannover), Veterinary Doctorate (LMU Munich), PhD (Cornell)",
        image: "/sabine.png?height=300&width=300",
        expertise: ["Transition Cow Nutrition", "Metabolism & Immunology", "Host Resilience", "Veterinary Medicine"],
        bio: "Dr. Mann is an Associate Professor specializing in the intersection of metabolism, nutrition, and immunology. Her research focuses on nutritional strategies and interventions to improve host resilience in newborn calves and postpartum cows, with expertise in transition cow nutrition, physiology, and epidemiology.",
        highlights: [
            "Expert in transition cow nutrition and physiology",
            "Research focus on metabolism-nutrition-immunology intersection",
            "International education background",
            "Specialist in host resilience strategies",
        ],
    },
    {
        id: 3,
        name: "Dr. Nilusha Malmuthuge",
        title: "Assistant Professor",
        affiliation: "Faculty of Veterinary Medicine, University of Calgary",
        previousRole: "Lethbridge Research and Development Center, Agriculture Agri-Food Canada",
        image: "/nilusha.jpg?height=300&width=300",
        expertise: ["Calf Gut Microbiome", "Host-Microbe Interactions", "Early-Life Programs", "Livestock Health"],
        bio: "Dr. Malmuthuge is a leading researcher in calf gut microbiome and health, focusing on developing enhanced early-life programs for calves to improve long-term health and productivity. She developed an innovative animal model to study host-microbe interactions in neonates and continues to shape how early-life microbiome interventions can drive healthier, more resilient livestock.",
        highlights: [
            "Pioneer in calf gut microbiome research",
            "Developer of innovative neonatal animal models",
            "Expert in host-microbe interactions",
            "Leader in early-life microbiome interventions",
        ],
    },
    {
        id: 4,
        name: "Dr. Russ Hovey",
        title: "Professor",
        affiliation: "Department of Animal Science, University of California, Davis",
        additionalRole: "UC Davis Cancer Center",
        education: "B.Ag.Sci (First Class Honors, University of Queensland), PhD (Massey University)",
        image: "/russ.png?height=300&width=300",
        expertise: ["Mammary Gland Biology", "Lactation Physiology", "Milk Production", "Breast Cancer Research"],
        bio: "Dr. Hovey's research focuses on the regulation of mammary gland growth and lactation, comparing these processes across species. His work aims to enhance and modify milk production composition and reduce breast cancer risk. He teaches over 400 students annually in Introductory Animal Science and over 100 in Lactation Physiology.",
        highlights: [
            "Expert in mammary gland growth and lactation",
            "Cross-species comparative research",
            "Funded by USDA, NIH, and Department of Defense",
            "Educator to 500+ students annually",
        ],
    },
    {
        id: 5,
        name: "Dr. Chantal Farmer",
        title: "Professor",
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
    {
        id: 6,
        name: "Dr. Marta González-Cabrera",
        title: "Postdoctoral Researcher",
        affiliation: "Department of Animal Production, University of Las Palmas de Gran Canaria (ULPGC)",
        image: "/marta.jpg", // reemplazar al subir archivo
        expertise: [
            "Dairy goat physiology",
            "Neonatal performance",
            "Colostrogenesis research",
            "Veterinary medicine"
        ],
        bio: "Dr. González-Cabrera is a postdoctoral researcher in the Department of Animal Production at the University of Las Palmas de Gran Canaria (Spain). Her research focuses on the physiological, nutritional, and immunological mechanisms that shape colostrum quality and neonatal health in small ruminants, with an emphasis on dairy goats as a translational model for maternal–neonatal health.",
        highlights: [
            "Research focus on mammary gland physiology",
            "Prepartum nutritional strategies",
            "Experienced in animal welfare assessment in small ruminants",
            "International education background"
        ]
    },
    {
        id: 7,
        name: "Dr. Stephanie Langel",
        title: "Assistant Professor",
        affiliation: "Department of Pathology, Case Western Reserve University School of Medicine",
        image: "/stephanie.jpg", // reemplazar al subir archivo
        expertise: [
            "Maternal and mucosal immunology",
            "Viral immunology",
            "Breast milk antibodies",
            "Vaccine strategies"
        ],
        bio: "Dr. Stephanie Langel is an Assistant Professor in the Department of Pathology at Case Western Reserve University School of Medicine. Her research focuses on mucosal immunology and maternal-infant immunity, particularly how antibodies—especially those transferred through breast milk—protect newborns from viral infections. She previously completed her Ph.D. in Virology and Immunology at The Ohio State University and postdoctoral training at Duke University’s Human Vaccine Institute, where she studied mucosal vaccine strategies against viral infections.",
        highlights: [
            "Expert in maternal and mucosal immunology",
            "Recipient of multiple awards and fellowships in immunology and virology",
            "Research advancing maternal vaccination to increase breast milk antibodies and neonatal immune protection"
        ]
    },
    {
        id: 8,
        name: "Dr. Josef Gross",
        title: "Professor",
        affiliation: "Department of Veterinary Physiology, University of Bern, Switzerland",
        image: "/Josef.jpg", // reemplazar al subir archivo
        expertise: [
            "Transition dairy cow physiology",
            "Neonatal calf metabolism",
            "Colostrum composition variability",
            "Endocrine regulation of energy metabolism",
            "Mammary immune responsiveness"
        ],
        bio: "Dr. Josef Gross is Professor and head of the Veterinary Physiology group at the University of Bern, Switzerland. He received his PhD from the Technical University of Munich, Germany, in 2011. His research primarily focuses on the impact of nutrition on the adaptive physiology of transition dairy cows and neonatal calves. His work addresses animal-related factors influencing variation in colostrum composition in farm animals, as well as the role of individual nutrients and metabolites in the endocrine regulation of energy metabolism, periparturient blood–milk barrier formation, and mammary immune responsiveness.",
        highlights: [
            "Head of the Veterinary Physiology group at the University of Bern",
            "Expert in nutrition-driven adaptive physiology of dairy cows and calves",
            "Research linking metabolism, colostrum quality, and mammary immunity"
        ]
    },
    {
        id: 9,
        name: "Dr. Caitlin Vonderohe",
        title: "Assistant Professor",
        affiliation: "Department of Pediatrics, Baylor College of Medicine",
        image: "/Caitlin.jpg", // reemplazar al subir archivo
        expertise: [
            "Pediatric and neonatal nutrition",
            "Preterm infant inflammatory conditions",
            "Preclinical animal models",
            "Translational cell culture models",
            "Nutritional and pharmaceutical interventions"
        ],
        bio: "Dr. Caitlin Vonderohe is an Assistant Professor in the Department of Pediatrics at Baylor College of Medicine. She completed her PhD and DVM at Purdue University, followed by postdoctoral research in pediatric nutrition at Baylor College of Medicine. Her research program focuses on developmental and inflammatory conditions affecting preterm infants, using preterm neonatal piglet models alongside translational cell culture approaches. She integrates her training as a veterinarian and animal scientist to develop preclinical models for studying nutritional, surgical, and pharmaceutical interventions in pediatric health.",
        highlights: [
            "Dual training as veterinarian and animal scientist",
            "Leader in translational models for preterm infant research",
            "Research advancing nutritional and therapeutic strategies in pediatrics"
        ]
    }
]

export default function SpeakersPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid gap-8 md:gap-12">
                    {speakers.map((speaker, index) => (
                        <Card key={speaker.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                            <CardContent className="p-0">
                                <div className={`grid lg:grid-cols-5 gap-0 ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}>
                                    {/* Image Section */}
                                    <div className={`lg:col-span-2 ${index % 2 === 1 ? "lg:col-start-4" : ""}`}>
                                        <div className="relative w-full aspect-[3/4] md:aspect-[4/5] bg-gray-100">
                                            <Image
                                                src={speaker.image || "/placeholder.svg"}
                                                alt={speaker.name}
                                                fill
                                                className="object-cover object-center"
                                                quality={100}
                                                priority={index < 2}
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                                                unoptimized={false}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                                        </div>
                                    </div>

                                    {/* Content Section */}
                                    <div className={`lg:col-span-3 p-8 lg:p-12 ${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                                        <div className="space-y-6">
                                            {/* Header */}
                                            <div>
                                                <h2 className="text-3xl font-bold text-gray-900 mb-2">{speaker.name}</h2>
                                                <p className="text-xl text-blue-600 font-semibold mb-1">{speaker.title}</p>
                                                <div className="flex items-start gap-2 text-gray-600 mb-2">
                                                    <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                                                    <div>
                                                        <p className="font-medium">{speaker.affiliation}</p>
                                                        {speaker.institute && <p className="text-sm">{speaker.institute}</p>}
                                                        {speaker.specialization && <p className="text-sm">{speaker.specialization}</p>}
                                                    </div>
                                                </div>
                                                {speaker.education && (
                                                    <div className="flex items-center gap-2 text-gray-600">
                                                        <GraduationCap className="w-5 h-5" />
                                                        <p className="text-sm">{speaker.education}</p>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Expertise Tags */}
                                            <div>
                                                <h3 className="text-sm font-semibold text-gray-700 mb-3">AREAS OF EXPERTISE</h3>
                                                <div className="flex flex-wrap gap-2">
                                                    {speaker.expertise.map((area, idx) => (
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
                                                <h3 className="text-sm font-semibold text-gray-700 mb-3">BIOGRAPHY</h3>
                                                <p className="text-gray-600 leading-relaxed">{speaker.bio}</p>
                                            </div>

                                            {/* Key Highlights */}
                                            <div>
                                                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                                    <Award className="w-4 h-4" />
                                                    KEY HIGHLIGHTS
                                                </h3>
                                                <ul className="space-y-2">
                                                    {speaker.highlights.map((highlight, idx) => (
                                                        <li key={idx} className="flex items-start gap-3">
                                                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                                                            <span className="text-gray-600 text-sm">{highlight}</span>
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
