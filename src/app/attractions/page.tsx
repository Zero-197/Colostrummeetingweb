import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

export default function AttractionsPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

                {/* HEADER */}
                <Card className="bg-white shadow-lg rounded-2xl">
                    <CardContent className="p-10">
                        <h1 className="text-4xl font-bold text-gray-900 mb-6">Attractions</h1>
                        <p className="text-gray-700 text-lg leading-relaxed">
                            There are countless fun and memorable things to do within just two hours of Guelph,
                            making it an ideal hub for exploring some of Ontario’s best attractions. From vibrant
                            cities like Toronto to natural wonders like Niagara Falls, plus charming small towns,
                            scenic trails, and cultural hotspots, there’s truly something for everyone.
                        </p>
                    </CardContent>
                </Card>

                {/* SECTION – AROUND GUELPH */}
                <section>
                    <h2 className="text-3xl font-bold text-emerald-800 mb-8">In and Around Guelph</h2>

                    <div className="space-y-14">

                        {/* Elora Town */}
                        <Card className="bg-white shadow rounded-xl overflow-hidden">
                            <Image
                                src="/places/image10.png"
                                alt="Town of Elora"
                                width={1200}
                                height={700}
                                className="w-full object-cover aspect-[16/9]"
                            />
                            <CardContent className="p-6">
                                <h3 className="text-2xl font-semibold text-gray-900">Town of Elora</h3>
                                <p className="text-gray-700">
                                    The beautiful, charming town of Elora, ON.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Elora Gorge */}
                        <Card className="bg-white shadow rounded-xl overflow-hidden">
                            <Image
                                src="/places/image11.png"
                                alt="Elora Gorge"
                                width={1200}
                                height={700}
                                className="w-full object-cover aspect-[16/9]"
                            />
                            <CardContent className="p-6">
                                <h3 className="text-2xl font-semibold text-gray-900">Elora Gorge</h3>
                                <p className="text-gray-700">
                                    One of Ontario’s most stunning natural attractions.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Webster’s Falls */}
                        <Card className="bg-white shadow rounded-xl overflow-hidden">
                            <Image
                                src="/places/image12.png"
                                alt="Webster’s Falls"
                                width={1200}
                                height={700}
                                className="w-full object-cover aspect-[16/9]"
                            />
                            <CardContent className="p-6">
                                <h3 className="text-2xl font-semibold text-gray-900">Webster’s Falls</h3>
                                <p className="text-gray-700">
                                    One of the most iconic waterfalls in the Hamilton area.
                                </p>
                            </CardContent>
                        </Card>

                    </div>
                </section>

                {/* SECTION – TORONTO */}
                <section className="space-y-10 mt-12">
                    <h2 className="text-3xl font-bold text-emerald-800">Nearby Cities & Day Trips</h2>

                    {/* Toronto */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold text-gray-900">Toronto (1–1.25 hours)</h3>

                        <ul className="list-disc pl-6 text-gray-700 space-y-2">
                            <li>Blue Jays Game at Rogers Centre</li>
                            <li>CN Tower</li>
                            <li>Ripley’s Aquarium</li>
                            <li>Kensington Market</li>
                            <li>Royal Ontario Museum or Art Gallery of Ontario</li>
                            <li>Harbourfront & Toronto Islands</li>
                            <li>Casa Loma</li>
                        </ul>

                        <Image
                            src="/places/image13.png"
                            alt="Toronto skyline"
                            width={1200}
                            height={700}
                            className="w-full rounded-xl shadow object-cover aspect-[16/9]"
                        />
                    </div>

                    {/* Niagara Falls */}
                    <div className="space-y-6 mt-12">
                        <h3 className="text-2xl font-semibold text-gray-900">Niagara Region (1.5–2 hours)</h3>

                        <ul className="list-disc pl-6 text-gray-700 space-y-2">
                            <li>Niagara Falls – Horseshoe Falls & American Falls</li>
                            <li>Clifton Hill – Arcades, attractions, museums</li>
                            <li>Niagara-on-the-Lake – Wineries & historic charm</li>
                            <li>Wine Tours – Icewine tastings & vineyards</li>
                        </ul>

                        <Image
                            src="/places/image14.png"
                            alt="Niagara Falls"
                            width={1200}
                            height={700}
                            className="w-full rounded-xl shadow object-cover aspect-[16/9]"
                        />
                    </div>

                </section>

            </div>
        </div>
    )
}
