import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

export default function AccommodationPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

                {/* HEADER */}
                <Card className="bg-white shadow-lg rounded-2xl">
                    <CardContent className="p-10 space-y-6">
                        <h1 className="text-4xl font-bold text-gray-900">Accommodation</h1>
                        <p className="text-gray-700 text-lg leading-relaxed">
                            The Committee has secured discounted rates at hotels near The University of Guelph’s Arboretum.
                            Transportation to and from hotels on the morning and evening after the conference will be provided.
                        </p>
                    </CardContent>
                </Card>

                {/* DELTA HOTEL */}
                <section>
                    <h2 className="text-3xl font-bold text-blue-700 mb-8">Delta Hotel by Marriott</h2>

                    <Card className="bg-white shadow rounded-xl overflow-hidden">
                        <Image
                            src="/accommodation/image18.png"
                            alt="Delta Hotel by Marriott"
                            width={1200}
                            height={700}
                            className="w-full object-cover aspect-[16/9]"
                        />

                        <CardContent className="p-6 space-y-4">
                            <p className="text-gray-700 leading-relaxed">
                                Delta Guelph Hotel is located at the corner of Stone Road & Gordon Street and is located on
                                University property. Guelph’s only 4-star hotel features 148 contemporary guest rooms & suites
                                with on-site fitness. Guests also enjoy complimentary access to Movati Athletic. Please note,
                                there is an additional parking fee.
                            </p>

                            <a
                                href="https://www.marriott.com/event-reservations/reservation-link.mi?id=1763668271180&key=GRP&app=resvlink&_branch_match_id=1463522075352223834&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXTywo0MtNLCrKzC8p0UvOz9UvSi3OyczLtgdK2ALZZSCOWmaKraG5mbGZmYWRuaGhhYFadmqlrXtQgFpdUWpaKlB3Xnp8UlF%2BeXFqka1zRlF%2BbioAI3K0gmAAAAA%3D"
                                target="_blank"
                                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                            >
                                Book Delta Hotel
                            </a>
                        </CardContent>
                    </Card>
                </section>

                {/* ON CAMPUS */}
                <section>
                    <h2 className="text-3xl font-bold text-blue-700 mb-8">
                        On Campus Accommodations (ideal for students)
                    </h2>

                    <Card className="bg-white shadow rounded-xl overflow-hidden">
                        <Image
                            src="/accommodation/image17.png"
                            alt="On Campus Accommodations"
                            width={1400}
                            height={900}
                            className="w-full object-cover aspect-[16/9]"
                        />

                        <CardContent className="p-6 space-y-4">
                            <p className="text-gray-700 leading-relaxed">
                                Enjoy the convenience of staying on The University of Guelph campus. We offer a variety of
                                single or shared room styles in our traditional residences or townhouses. Our new
                                <span className="font-semibold"> “Hotel-Style” </span>
                                offering, Gordon Hall, is located just a short 5-minute walk from the heart of campus, and is
                                directly across the street from a shopping centre.
                            </p>

                            <p className="text-gray-700 leading-relaxed">
                                Our residences include WiFi in every room, complimentary laundry facilities and complimentary parking.
                            </p>

                            {/* ✅ Booking link */}
                            <a
                                href="https://uoguelph.starrezhousing.com/StarRezConferenceX/E7000C24/108/1598/Book_Now-Group_Selection?GroupCode=COLOSTRUM26&HadEmptyContext=True"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block mt-4 bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                            >
                                Book On-Campus Accommodation
                            </a>
                        </CardContent>
                    </Card>
                </section>

                {/* STAYBRIDGE SUITES */}
                <section>
                    <h2 className="text-3xl font-bold text-blue-700 mb-8">Staybridge Suites</h2>

                    <Card className="bg-white shadow rounded-xl overflow-hidden">
                        <Image
                            src="/accommodation/image19.png"
                            alt="Staybridge Suites"
                            width={1200}
                            height={700}
                            className="w-full object-cover aspect-[16/9]"
                        />

                        <CardContent className="p-6 space-y-4">
                            <p className="text-gray-700 leading-relaxed">
                                Located in Guelph, Staybridge Suites Guelph by IHG is in the business district, within a
                                10-minute drive to Stone Road Mall and University of Guelph. Enjoy recreation amenities such
                                as an indoor pool or take in the view from a garden. Additional amenities include complimentary
                                wireless internet access, an arcade/game room, and gift shops/newsstands.
                            </p>

                            <p className="text-gray-700 leading-relaxed">
                                Featured amenities include a 24-hour business center, limo/town car service, and express
                                check-in. Guests may use a train station pick-up service for a surcharge, and free self
                                parking is available onsite. A complimentary on-the-go breakfast is served on weekdays from
                                6:30 AM to 9:30 AM.
                            </p>

                            <a
                                href="https://www.ihg.com/staybridge/hotels/us/en/find-hotels/select-roomrate?fromRedirect=true&qSrt=sBR&qIta=99801505&icdv=99801505&qSlH=YGUHP&qCiD=19&qCiMy=042026&qCoD=24&qCoMy=042026&qGrpCd=UOG&qAAR=6CBARC&qRtP=6CBARC&setPMCookies=true&qSHBrC=SB&qDest=11%20Corporate%20Court,%20Guelph,%20ON,%20CA&showApp=true&adjustMonth=false&srb_u=1&qRmFltr="
                                target="_blank"
                                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                            >
                                Book Staybridge Suites
                            </a>
                        </CardContent>
                    </Card>
                </section>

            </div>
        </div>
    )
}
