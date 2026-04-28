import { Card, CardContent } from "@/components/ui/card"
import { Calendar, MapPin } from "lucide-react"
import Link from "next/link"

const program = [
    {
        day: "Wednesday, May 20",
        venues: [
            {
                location: "The Summerlee Science Complex, University of Guelph",
                maps: "https://maps.google.com/?q=Summerlee+Science+Complex,+University+of+Guelph",
                sessions: [
                    { time: "17:00–20:00", activity: "Dinner and Social" },
                    { time: "18:00", activity: "Opening Remarks" },
                    { time: "18:05", activity: 'Keynote – Dr. Bruce German, UC Davis — "Colostrum: guiding a fragile gut into the real world"' },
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
                    {
                        time: "08:30",
                        activity:
                            'Keynote Presentation – Dr. Chantal Farmer, AAFC — "Feeding to maximize mammary development in pregnant swine"',
                    },
                    {
                        time: "09:15",
                        activity:
                            'Keynote Presentation – Dr. Russ Hovey, UC Davis — "Cellular dynamics in the mammary gland during the transition to lactation"',
                    },
                    { time: "10:00", activity: "Coffee Break" },
                    { time: "10:30", activity: "15-min Oral Presentations" },
                    {
                        time: "10:30",
                        activity:
                            'Anja Strathe, University of Copenhagen — "Effect of increasing dose of histidine during transition and lactation of sows on sow blood parameters and colostrum and milk composition"',
                    },
                    {
                        time: "10:45",
                        activity:
                            'Eduardo Ribiero, University of Guelph — "Late-gestation factors associated with IgG yield in colostrum"',
                    },
                    {
                        time: "11:00",
                        activity:
                            'Sierra Stillabower, Ohio State University — "Effect of gestation stage and mammary tissue regional on mammary epithelial and endothelial cell proliferation in primigravid dairy heifers"',
                    },
                    {
                        time: "11:15",
                        activity:
                            'Craig Baumrucker, Pennsylvania State University — "Relationship Between IgG1 and Lactoferrin in Bovine Colostrum"',
                    },
                    { time: "11:30", activity: "Discussion Panel" },
                    { time: "12:00", activity: "Lunch" },
                    {
                        time: "13:00",
                        activity:
                            'Keynote Presentation – Dr. Marta Gonzalez-Cabrera, University Las Palmas de Gran Canaria — "Hacking colostrogenesis through the lens of small ruminants"',
                    },
                    {
                        time: "13:45",
                        activity:
                            'Keynote Presentation – Dr. Stephanie Langel, Case Western Reserve University School of Medicine — "From Mucosa to Milk: Trafficking Pathways That Shape Colostral Antibody Immunity"',
                    },
                    { time: "14:30", activity: "Discussion Panel" },
                    { time: "15:00", activity: "Coffee Break" },
                    { time: "15:30", activity: "Student Oral Competition" },
                    {
                        time: "15:30",
                        activity:
                            'Nicole Moran, University of Guelph — "Impact of Selenium Supplementation in Late Gestation on Ovine Colostrum Selenium, Fatty Acid and Immunoglobulin Content"',
                    },
                    {
                        time: "15:45",
                        activity:
                            'Philipp Egli, University of Bern — "Influence of different sow and farrowing parameters on colostrum quality in a free farrowing system"',
                    },
                    {
                        time: "16:00",
                        activity:
                            'Lucia Ayala, University of Murcia — "In Vitro Effects of Goat and Sow Colostrum on IPEC-J2 Cell Proliferation and Escherichia coli Growth"',
                    },
                    {
                        time: "16:15",
                        activity:
                            'Paiton McDonald, Michigan State University — "Characterizing glycosylation profile of secretory immunoglobulin A from bovine saliva and colostrum and impacts on neutrophil function"',
                    },
                    {
                        time: "16:30",
                        activity:
                            'Talia Groening, University of Guelph — "Late Gestation Lysine (Protein) Supply Marginally Alters Mammary Development in Gilts"',
                    },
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
                    {
                        time: "08:30",
                        activity:
                            'Keynote Presentation – Dr. Caitlin Vonderohe, Baylor College of Medicine — "Piglets on a Mission: Neonatal Swine as Powerful Models for Human Nutrition, Health, and Development"',
                    },
                    {
                        time: "09:15",
                        activity:
                            'Keynote Presentation – Dr. Josef Gross, University of Bern — "Beyond IgG: The impact of colostrum components on neonatal calf physiology and development"',
                    },
                    { time: "10:00", activity: "Coffee Break" },
                    { time: "10:30", activity: "15-min Oral Presentations" },
                    {
                        time: "10:30",
                        activity:
                            'Helene Quesnel, INRAE — "Evolution of milk oligosaccharide profiles in porcine colostrum and mature milk"',
                    },
                    {
                        time: "10:45",
                        activity:
                            'Alexander Grahofer, University of Bern — "Colostrum progesterone, albumin, and α-lactalbumin concentrations in relation to farrowing dynamics and reproductive performance of sows"',
                    },
                    {
                        time: "11:00",
                        activity:
                            'Lisa Gamsjager, North Carolina State University — "Comparison of early fecal microbiota establishment and IgG absorption in dairy calves receiving colostrum replacer or maternal colostrum"',
                    },
                    {
                        time: "11:15",
                        activity:
                            'Terese Jarltoft, Aarhus University — "Ultrafiltration reduces osmolality of bovine colostrum and may enhance IgG absorption in newborn calves"',
                    },
                    { time: "11:30", activity: "Discussion Panel" },
                    { time: "12:00", activity: "Lunch" },
                    {
                        time: "13:00",
                        activity:
                            'Keynote Presentation – Dr. Nilusha Malmuthuge, University of Calgary — "Colostrum Management To Nurture the Neonatal Calf Gut Microbiome: Moving Beyond Passive Immunity"',
                    },
                    {
                        time: "13:45",
                        activity:
                            'Keynote Presentation – Dr. Sabine Mann, Cornell University — "Navigating colostrum production, harvest, and feeding management to achieve excellent transfer of passive immunity"',
                    },
                    { time: "14:30", activity: "Coffee Break" },
                    { time: "15:00", activity: "15-min Oral Presentations" },
                    {
                        time: "15:00",
                        activity:
                            'Donald Sockett, Wisconsin Veterinary Diagnostic Laboratory — "Transfer of passive immunity: Limitations of refractometry"',
                    },
                    {
                        time: "15:15",
                        activity:
                            'Ben Enger, Ohio State University — "Utility and interpretation of colostrum Brix degree values in industry and research: Is everyone on the same page?"',
                    },
                    {
                        time: "15:30",
                        activity:
                            'Ryan Davies, Veterinary Technical Consulting Ltd. — "Correlation of serum IgG and indirect measures of passive immunity in dairy and dairy-cross calves given a colostrum replacer: A diagnostic accuracy study"',
                    },
                    {
                        time: "15:45",
                        activity:
                            'Dave Renaud, University of Guelph — "Beyond the first feeding: Colostrum use during diarrhea and weaning in dairy calves"',
                    },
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