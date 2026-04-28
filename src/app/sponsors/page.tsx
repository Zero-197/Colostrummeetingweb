import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

const goldSponsors = [
    { id: 1, name: "Grober Nutrition", logo: "/logos/gober.jpg", url: "https://www.grobernutrition.com/" },
    { id: 2, name: "SCCL", logo: "/logos/sccl.png", url: "https://sccl.com/" },
    { id: 3, name: "Merck&MSD", logo: "/logos/merck&msd.png", url: "https://www.merck.com/" },
    { id: 4, name: "Oxford Cattle Company", logo: "/logos/LogoOCC.jpg", url: "https://oxfordcattlecompany.com/" },

]

const silverSponsors = [
    { id: 1, name: "Veal Farmers of Ontario", logo: "/logos/veal.png", url: "https://vealfarmers.ca/" },
    { id: 2, name: "Mapleview Agri", logo: "/logos/maple2.png", url: "https://mapleviewagri.ca/" },
    { id: 3, name: "Phytobiotics", logo: "/logos/phytobiotics.png", url: "https://www.phytobiotics.com/en_nam/" },
    { id: 4, name: "First Defense Calf Health", logo: "/logos/first-defense.png", url: "https://firstdefensecalfhealth.com/" },
    { id: 5, name: "Dairy Tech", logo: "/logos/dairytech.png", url: "https://dairytechinc.com/" },
    { id: 6, name: "Holm Laue", logo: "/logos/holmlaue.png", url: "https://www.holm-laue.com/?lang=en" },
]

const bronzeSponsors = [
    { id: 1, name: "Coloquick", logo: "/logos/Coloquick_logo_CMYK_2022.png", url: "https://coloquick.com/" },
    { id: 2, name: "Lallemand", logo: "/logos/lallemand.png", url: "https://www.lallemand.com/en/" },
    { id: 3, name: "Förster-Technik", logo: "/logos/foerster-technik.png", url: "https://www.foerster-technik.com/" },
    { id: 4, name: "Semex&EastGen", logo: "/logos/Semex&EastGen.png", url: "https://www.semex.com/" },
    { id: 5, name: "Trouw Nutrition", logo: "/logos/trouw.png", url: "https://www.trouwnutrition.ca/" },
    { id: 6, name: "TechMix", logo: "/logos/techmix.png", url: "https://www.techmixglobal.com/" },
    { id: 7, name: "Urban GmbH", logo: "/logos/LogoUrban.png", url: "https://www.urbanonline.de/" },
    { id: 8, name: "Calf Star", logo: "/logos/CalfStar.png", url: "https://calfstar.com/" },
    { id: 9, name: "Upper Grand Veterinary Clinic", logo: "/logos/UpperGrandVeterinaryClinic.png", url: "https://uppergrandvets.ca/" },
    { id: 10, name: "Purina", logo: "/logos/PurinaVertiCMYK.png", url: "https://www.purina.ca/" },
    { id: 11, name: "Floradale", logo: "/logos/Logo_November_2022PDATED__FINAL_CMYK.png", url: "https://www.floradalefeed.ca/" },
    { id: 12, name: "Elanco", logo: "/logos/Elanco_Logo_Blue.jpg", url: "https://www.elanco.com/en-ca" },
    { id: 13, name: "Grand valley", logo: "/logos/GVFLogo.png", url: "https://www.grandvalley.com/" },
    { id: 14, name: "Farmers depot", logo: "/logos/FarmersDepot.png", url: "https://farmersdepot.ca/?gad_source=1&gad_campaignid=22709008064&gbraid=0AAAAAqTfxxKEqTpMxR1jPng0af-RiBw-_&gclid=EAIaIQobChMI5vLHjpyOlAMVfxStBh3FBRS_EAAYASAAEgIq9fD_BwE" },
]

function SponsorGrid({ sponsors }: { sponsors: { id: number; name: string; logo: string; url?: string }[] }) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
            {sponsors.map((sponsor) => (
                <Card key={sponsor.id} className="p-6 bg-white shadow hover:shadow-xl transition rounded-xl">
                    <CardContent className="flex items-center justify-center">
                        {sponsor.url ? (
                            <a
                                href={sponsor.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Visit ${sponsor.name} website`}
                                className="w-full"
                            >
                                <div className="relative w-full h-32">
                                    <Image src={sponsor.logo} alt={sponsor.name} fill className="object-contain" />
                                </div>
                            </a>
                        ) : (
                            <div className="relative w-full h-32">
                                <Image src={sponsor.logo} alt={sponsor.name} fill className="object-contain" />
                            </div>
                        )}
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}

export default function SponsorsPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
                {/* TITLE + INTRO */}
                <div className="bg-white p-10 rounded-2xl shadow-lg">
                    <h1 className="text-4xl font-bold text-gray-900 mb-6">Sponsors</h1>

                    <p className="text-gray-700 leading-relaxed text-lg">
                        The <strong>2026 International Scientific Meeting on Colostrum</strong> and <strong>Producer Day</strong>{" "}
                        would not be possible without the generous support of our sponsors. Their commitment makes it possible for
                        us to bring together leading scientists and industry experts from across the world.
                    </p>
                </div>

                {/* GOLD */}
                <section>
                    <h2 className="text-3xl font-bold text-yellow-700 mb-6">Gold Sponsors</h2>
                    {goldSponsors.length === 0 ? (
                        <p className="text-gray-600 italic">No gold sponsors have been added yet.</p>
                    ) : (
                        <SponsorGrid sponsors={goldSponsors} />
                    )}
                </section>

                {/* SILVER */}
                <section>
                    <h2 className="text-3xl font-bold text-gray-700 mb-6">Silver Sponsors</h2>
                    {silverSponsors.length === 0 ? (
                        <p className="text-gray-600 italic">No silver sponsors have been added yet.</p>
                    ) : (
                        <SponsorGrid sponsors={silverSponsors} />
                    )}
                </section>

                {/* BRONZE */}
                <section>
                    <h2 className="text-3xl font-bold text-orange-700 mb-6">Bronze Sponsors</h2>
                    {bronzeSponsors.length === 0 ? (
                        <p className="text-gray-600 italic">No bronze sponsors have been added yet.</p>
                    ) : (
                        <SponsorGrid sponsors={bronzeSponsors} />
                    )}
                </section>
            </div>
        </div>
    )
}
