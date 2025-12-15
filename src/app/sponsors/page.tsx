import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

const goldSponsors = [

    { id: 1, name: "Gober Nutricion", logo: "/logos/gober.jpg", url: "https://www.grobernutrition.com/" },
    { id: 2, name: "SCCL", logo: "/logos/sccl.png", url: "https://sccl.com/" }
]

const silverSponsors = [
    { id: 1, name: "Veal", logo: "/logos/veal.png" },
    { id: 2, name: "Mapleview Agri", logo: "/logos/maple.png" },
    { id: 3, name: "Phytobiotics", logo: "/logos/phytobiotics.png" }
]

const bronzeSponsors = [
     { id: 1, name: "Coloquick", logo: "/logos/coloquick.png" }
]

export default function SponsorsPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">

                {/* TITLE + INTRO */}
                <div className="bg-white p-10 rounded-2xl shadow-lg">
                    <h1 className="text-4xl font-bold text-gray-900 mb-6">Sponsors</h1>

                    <p className="text-gray-700 leading-relaxed text-lg">
                        The <strong>2026 International Scientific Meeting on Colostrum</strong> and
                        <strong> Producer Day</strong> would not be possible without the generous support
                        of our sponsors. Their commitment makes it possible for us to bring together
                        leading scientists and industry experts from across the world.
                    </p>
                </div>

                {/* GOLD */}
                <section>
                    <h2 className="text-3xl font-bold text-yellow-700 mb-6">Gold Sponsors</h2>

                    {goldSponsors.length === 0 ? (
                        <p className="text-gray-600 italic">No gold sponsors have been added yet.</p>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
                            {goldSponsors.map((sponsor) => (
                                <Card key={sponsor.id} className="p-6 bg-white shadow hover:shadow-xl transition rounded-xl">
                                    <CardContent className="flex items-center justify-center">
                                            <div className="relative w-full h-32">
                                                <Image
                                                    src={sponsor.logo}
                                                    alt={sponsor.name}
                                                    fill
                                                    className="object-contain"
                                                />
                                            </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </section>

                {/* SILVER */}
                <section>
                    <h2 className="text-3xl font-bold text-gray-700 mb-6">Silver Sponsors</h2>

                    {silverSponsors.length === 0 ? (
                        <p className="text-gray-600 italic">No silver sponsors have been added yet.</p>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
                            {silverSponsors.map((sponsor) => (
                                <Card key={sponsor.id} className="p-6 bg-white shadow hover:shadow-xl transition rounded-xl">
                                    <CardContent className="flex items-center justify-center">
                                            <div className="relative w-full h-32">
                                                <Image
                                                    src={sponsor.logo}
                                                    alt={sponsor.name}
                                                    fill
                                                    className="object-contain"
                                                />
                                            </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </section>

                {/* BRONZE */}
                <section>
                    <h2 className="text-3xl font-bold text-orange-700 mb-6">Bronze Sponsors</h2>

                    {bronzeSponsors.length === 0 ? (
                        <p className="text-gray-600 italic">No bronze sponsors have been added yet.</p>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
                            {bronzeSponsors.map((sponsor) => (
                                <Card key={sponsor.id} className="p-6 bg-white shadow hover:shadow-xl transition rounded-xl">
                                    <CardContent className="flex items-center justify-center">
                                            <div className="relative w-full h-32">
                                                <Image
                                                    src={sponsor.logo}
                                                    alt={sponsor.name}
                                                    fill
                                                    className="object-contain"
                                                />
                                            </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </section>

            </div>
        </div>
    )
}
