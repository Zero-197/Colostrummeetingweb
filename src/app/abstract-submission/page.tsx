import { FileText, Calendar, Users, GraduationCap } from "lucide-react"

export default function AbstractSubmissionNotice() {
    return (
        <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-3">
                <FileText className="w-7 h-7 text-orange-600" />
                Abstract Submission Now Open
            </h2>

            <ul className="space-y-4 text-gray-700 leading-relaxed">
                <li>
                    <strong>Abstract submission for 15-min oral presentations and posters is now open.</strong>{" "}
                    To submit an abstract, please download the abstract template below and follow the instructions enclosed.
                </li>

                <li className="flex gap-3">
                    <Users className="w-5 h-5 mt-1 text-orange-500 shrink-0" />
                    <span>
            <strong>All researchers</strong> are welcome to submit abstracts for General Session{" "}
                        <strong>15-min oral presentations</strong> and <strong>poster sessions</strong>.
          </span>
                </li>

                <li className="flex gap-3">
                    <GraduationCap className="w-5 h-5 mt-1 text-orange-500 shrink-0" />
                    <span>
            <strong>Graduate students</strong> are encouraged to apply for the{" "}
                        <strong>Graduate Student Oral Competition</strong> (5 students selected) or the{" "}
                        <strong>Graduate Student Poster Competition</strong> (10 students selected). If not selected,
            abstracts will be considered for the General Session (oral or poster, as indicated).
          </span>
                </li>

                <li>
                    <strong>Notification date:</strong> Abstract decisions and competition selections will be communicated by{" "}
                    <strong>April 10, 2026</strong>. Competition guidelines will be emailed to selected students.
                </li>

                <li>
                    <strong>Registration requirement:</strong> All presenters and student competitors must be registered for the
                    conference by <strong>April 20, 2026</strong>.
                </li>

                <li className="flex gap-3 items-center">
                    <Calendar className="w-5 h-5 text-orange-500 shrink-0" />
                    <span>
            <strong>Abstract submission deadline:</strong>{" "}
                        <span className="text-orange-700 font-semibold">March 15, 2026</span>
          </span>
                </li>
            </ul>

            {/* Download button */}
            <div className="pt-4">
                <a
                    href="/ISMC_abstracttemplate.docx"
                    download="ISMC_Abstract_Template.docx"
                    className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                >
                    <FileText className="w-5 h-5" />
                    Download Abstract Template
                </a>
            </div>
        </div>
    )
}
