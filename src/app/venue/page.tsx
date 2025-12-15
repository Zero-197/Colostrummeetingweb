import Image from "next/image"
import { MapPin, Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function VenuePage() {
    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-4xl mx-auto space-y-8">

                {/* Header */}
                <Card className="text-center shadow-lg border">
                    <CardContent className="p-8">
                        <div className="flex items-center justify-center gap-2 text-2xl text-gray-700 mb-4">
                            <MapPin className="w-6 h-6 text-green-600" />
                            <span>University of Guelph, Guelph, ON, Canada</span>
                        </div>
                        <div className="flex items-center justify-center gap-6 text-lg text-gray-600">
                            <div className="flex items-center gap-1">
                                <Calendar className="w-5 h-5 text-blue-600" />
                                <span>May 20–22, 2026</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Venue Information */}
                <Card className="shadow-lg border">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-gray-800">
                            <MapPin className="w-5 h-5 text-green-600" />
                            Venue Information
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-10">

                        {/* 🔹 BLOQUE ORIGINAL TAL CUAL */}
                        <section className="space-y-4">
                            <div>
                                <h3 className="font-semibold text-lg mb-2">
                                    The Arboretum, University of Guelph
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    A beautiful natural setting providing an inspiring environment
                                    for scientific collaboration and networking.
                                </p>
                            </div>
                            <div className="relative w-full h-64 rounded-lg overflow-hidden">
                                <Image
                                    src="/Arboretum.png"
                                    alt="The Arboretum"
                                    fill
                                    className="object-cover object-center"
                                    quality={100}
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 40vw"
                                />
                            </div>
                        </section>

                        {/* 🔹 TEXTO NUEVO ARBORETUM + NUEVA IMAGEN */}
                        <section className="space-y-4">
                            <p className="text-gray-600">
                                The Arboretum encompasses 400 acres adjacent to the University of Guelph campus
                                featuring walking trails, natural woodlands, meadows and gardens.
                            </p>
                            <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden">
                                <Image
                                    src="/accommodation/image20.png"
                                    alt="The Arboretum at University of Guelph"
                                    fill
                                    className="object-cover object-center"
                                    quality={100}
                                />
                            </div>
                        </section>

                        {/* 🔹 NUEVA SECCIÓN CAMPUS + IMAGEN */}
                        <section className="space-y-4">
                            <h3 className="font-semibold text-lg">University of Guelph Campus</h3>
                            <p className="text-gray-600">
                                A 5-minute walk from The Arboretum you can find the University of Guelph campus.
                                The University of Guelph is a beautiful campus to tour, with its mix of historic stone
                                buildings, vibrant green spaces, and tree-lined pathways creating a welcoming and
                                peaceful atmosphere.
                            </p>
                            <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden">
                                <Image
                                    src="/accommodation/image21.png"
                                    alt="University of Guelph Campus"
                                    fill
                                    className="object-cover object-center"
                                    quality={100}
                                />
                            </div>
                        </section>

                    </CardContent>
                </Card>


            </div>
        </div>
    )
}
