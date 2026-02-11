import { Card, CardContent } from "@/components/ui/card"
import { Info, Users, ClipboardList, FileText } from "lucide-react"

export default function InfoPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 flex items-center justify-center p-6">
            <Card className="w-full max-w-4xl shadow-lg border border-blue-200">
                <CardContent className="p-8 sm:p-10 space-y-10">
                    {/* Header */}
                    <div className="flex items-center gap-3">
                        <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center shadow-md">
                            <Info className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                            Conference Information
                        </h1>
                    </div>

                    {/* Sections */}
                    <div className="space-y-10">
                        {/* Overview */}
                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-blue-700 flex items-center gap-2">
                                <Info className="w-5 h-5" /> Overview
                            </h2>
                            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                                The <span className="font-semibold">2026 International Scientific Meeting on Colostrum</span> will be held from{" "}
                                <span className="font-semibold">May 20 to 22, 2026</span>, bringing together leading experts to explore the
                                latest research on colostrogenesis and colostrum bioactivity. This event features keynote presentations,
                                student competitions, and networking opportunities.
                            </p>
                        </section>

                        {/* Producer Day */}
                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-blue-700 flex items-center gap-2">
                                <Users className="w-5 h-5" /> Producer Day
                            </h2>
                            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                                The conference culminates with a <span className="font-semibold">Producer Day on May 23rd</span>,
                                offering direct engagement between scientists and producers to discuss practical innovations in colostrum
                                management.
                            </p>
                        </section>

                        {/* Registration */}
                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-blue-700 flex items-center gap-2">
                                <ClipboardList className="w-5 h-5" /> Registration
                            </h2>
                            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                                Registration will be available on a <span className="font-semibold">first-come, first-served basis</span>.
                            </p>
                        </section>

                        {/* abstract-submission */}
                        <section className="space-y-3">
                            <h2 className="text-xl font-semibold text-blue-700 flex items-center gap-2">
                                <FileText className="w-5 h-5" /> Abstract Submission
                            </h2>
                            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                                Submissions for 15-min oral and poster presentations will open on{" "}
                                <span className="font-semibold">January 15th, 2026</span> and close on{" "}
                                <span className="font-semibold">March 15th, 2026</span>. More details will be available soon!
                            </p>
                        </section>
                    </div>


                </CardContent>
            </Card>
        </div>
    )
}
