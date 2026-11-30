"use client"

import { useState } from "react"
import { Calendar, MapPin, Award } from "lucide-react"
import Link from "next/link"

type EventType =
  | "keynote"
  | "oral"
  | "student-oral"
  | "break"
  | "social"
  | "discussion"
  | "remarks"
  | "lunch"
  | "session-header"
  | "orals-header"
  | "competition-header"

interface ProgramEvent {
  time?: string
  type: EventType
  title?: string
  speaker?: string
  institution?: string
  talk?: string
  chair?: string
  chairInstitution?: string
}

interface ProgramVenue {
  location: string
  maps: string
  events: ProgramEvent[]
}

interface ProgramDay {
  day: string
  id: string
  venues: ProgramVenue[]
}

const program: ProgramDay[] = [
  {
    day: "Wednesday, May 20",
    id: "wed",
    venues: [
      {
        location: "The Science Complex, University of Guelph",
        maps: "https://maps.google.com/?q=Science+Complex,+University+of+Guelph",
        events: [
          { time: "17:00–20:00", type: "social", title: "Dinner and Social" },
          {
            time: "18:00",
            type: "remarks",
            title: "Opening Remarks",
            speaker: "Dr. Michael Steele and Dr. Amanda Fischer-Tlustos",
            institution: "University of Guelph",
          },
          {
            time: "18:05",
            type: "keynote",
            title: "Keynote Presentation",
            speaker: "Dr. Bruce German",
            institution: "UC Davis",
          },
        ],
      },
    ],
  },
  {
    day: "Thursday, May 21",
    id: "thu",
    venues: [
      {
        location: "The Arboretum, University of Guelph",
        maps: "https://maps.google.com/?q=The+Arboretum,+University+of+Guelph",
        events: [
          { time: "08:00", type: "break", title: "Coffee Break" },
          {
            time: "08:25",
            type: "remarks",
            title: "Opening Remarks",
            speaker: "Dr. Rupert Bruckmaier",
            institution: "University of Bern",
          },
          {
            type: "session-header",
            title: "Session 1",
            chair: "Dr. Lee-Anne Huber",
            chairInstitution: "University of Guelph",
          },
          {
            time: "08:30",
            type: "keynote",
            title: "Keynote Presentation",
            speaker: "Dr. Chantal Farmer",
            institution: "AAFC",
            talk: "Feeding to maximize mammary development in pregnant swine",
          },
          {
            time: "09:15",
            type: "keynote",
            title: "Keynote Presentation",
            speaker: "Dr. Russ Hovey",
            institution: "UC Davis",
            talk: "Cellular dynamics in the mammary gland during the transition to lactation",
          },
          { time: "10:00", type: "break", title: "Coffee Break" },
          { type: "orals-header", title: "15-Minute Oral Presentations" },
          {
            time: "10:30",
            type: "oral",
            speaker: "Anja Strathe",
            institution: "University of Copenhagen",
            talk: "Effect of increasing dose of histidine during transition and lactation of sows on sow blood parameters and colostrum and milk composition",
          },
          {
            time: "10:45",
            type: "oral",
            speaker: "Eduardo Ribiero",
            institution: "University of Guelph",
            talk: "Late-gestation factors associated with IgG yield in colostrum",
          },
          {
            time: "11:00",
            type: "oral",
            speaker: "Sierra Stillabower",
            institution: "Ohio State University",
            talk: "Effect of gestation stage and mammary tissue regional on mammary epithelial and endothelial cell proliferation in primigravid dairy heifers",
          },
          {
            time: "11:15",
            type: "oral",
            speaker: "Craig Baumrucker",
            institution: "Pennsylvania State University",
            talk: "Relationship Between IgG1 and Lactoferrin in Bovine Colostrum",
          },
          { time: "11:30", type: "discussion", title: "Discussion Panel" },
          { time: "12:00", type: "lunch", title: "Lunch" },
          {
            type: "session-header",
            title: "Session 2",
            chair: "Dr. Adam Geiger",
            chairInstitution: "Superior Cattle Solutions",
          },
          {
            time: "13:00",
            type: "keynote",
            title: "Keynote Presentation",
            speaker: "Dr. Marta Gonzalez-Cabrera",
            institution: "ULPGC",
            talk: "Hacking colostrogenesis through the lens of small ruminants",
          },
          {
            time: "13:45",
            type: "keynote",
            title: "Keynote Presentation",
            speaker: "Dr. Stephanie Langel",
            institution: "Case Western Reserve University School of Medicine",
            talk: "From Mucosa to Milk: Trafficking Pathways That Shape Colostral Antibody Immunity",
          },
          { time: "14:30", type: "discussion", title: "Discussion Panel" },
          { time: "15:00", type: "break", title: "Coffee Break" },
          {
            type: "competition-header",
            title: "Student Oral Competition",
            chair: "Sabine Mann",
          },
          {
            time: "15:30",
            type: "student-oral",
            speaker: "Nicole Moran",
            institution: "University of Guelph",
            talk: "Impact of Selenium Supplementation in Late Gestation on Ovine Colostrum Selenium, Fatty Acid and Immunoglobulin Content",
          },
          {
            time: "15:45",
            type: "student-oral",
            speaker: "Philipp Egli",
            institution: "University of Bern",
            talk: "Influence of different sow and farrowing parameters on colostrum quality in a free farrowing system",
          },
          {
            time: "16:00",
            type: "student-oral",
            speaker: "Lucia Ayala",
            institution: "University of Murcia",
            talk: "In Vitro Effects of Goat and Sow Colostrum on IPEC-J2 Cell Proliferation and Escherichia coli Growth",
          },
          {
            time: "16:15",
            type: "student-oral",
            speaker: "Paiton McDonald",
            institution: "Michigan State University",
            talk: "Characterizing glycosylation profile of secretory immunoglobulin A from bovine saliva and colostrum and impacts on neutrophil function",
          },
          {
            time: "16:30",
            type: "student-oral",
            speaker: "Talia Groening",
            institution: "University of Guelph",
            talk: "Late Gestation Lysine (Protein) Supply Marginally Alters Mammary Development in Gilts",
          },
          { time: "16:45", type: "remarks", title: "Closing Remarks" },
        ],
      },
      {
        location: "Elora Mill, Elora, ON",
        maps: "https://maps.google.com/?q=Elora+Mill,+Elora,+ON",
        events: [
          { time: "17:00–20:00", type: "social", title: "Dinner and Social" },
        ],
      },
    ],
  },
  {
    day: "Friday, May 22",
    id: "fri",
    venues: [
      {
        location: "The Arboretum, University of Guelph",
        maps: "https://maps.google.com/?q=The+Arboretum,+University+of+Guelph",
        events: [
          { time: "08:00", type: "break", title: "Coffee Break" },
          {
            time: "08:25",
            type: "remarks",
            title: "Opening Remarks",
            speaker: "Dr. Chantal Farmer",
            institution: "AAFC",
          },
          {
            type: "session-header",
            title: "Session 3",
            chair: "Dr. Carol Bagnell",
            chairInstitution: "Rutgers University",
          },
          {
            time: "08:30",
            type: "keynote",
            title: "Keynote Presentation",
            speaker: "Dr. Caitlin Vonderohe",
            institution: "Baylor College of Medicine",
            talk: "Piglets on a Mission: Neonatal Swine as Powerful Models for Human Nutrition, Health, and Development",
          },
          {
            time: "09:15",
            type: "keynote",
            title: "Keynote Presentation",
            speaker: "Dr. Josef Gross",
            institution: "University of Bern",
            talk: "Beyond IgG: The impact of colostrum components on neonatal calf physiology and development",
          },
          { time: "10:00", type: "break", title: "Coffee Break" },
          { type: "orals-header", title: "15-Minute Oral Presentations" },
          {
            time: "10:30",
            type: "oral",
            speaker: "Helene Quesnel",
            institution: "INRAE",
            talk: "Evolution of milk oligosaccharide profiles in porcine colostrum and mature milk",
          },
          {
            time: "10:45",
            type: "oral",
            speaker: "Alexander Grahofer",
            institution: "University of Bern",
            talk: "Colostrum progesterone, albumin, and α-lactalbumin concentrations in relation to farrowing dynamics and reproductive performance of sows",
          },
          {
            time: "11:00",
            type: "oral",
            speaker: "Lisa Gamsjager",
            institution: "North Carolina State University",
            talk: "Comparison of early fecal microbiota establishment and IgG absorption in dairy calves receiving colostrum replacer or maternal colostrum",
          },
          {
            time: "11:15",
            type: "oral",
            speaker: "Terese Jarltoft",
            institution: "Aarhus University",
            talk: "Ultrafiltration reduces osmolality of bovine colostrum and may enhance IgG absorption in newborn calves",
          },
          { time: "11:30", type: "discussion", title: "Discussion Panel" },
          { time: "12:00", type: "lunch", title: "Lunch" },
          {
            type: "session-header",
            title: "Session 4",
            chair: "Dr. Peter Erickson",
            chairInstitution: "University of New Hampshire",
          },
          {
            time: "13:00",
            type: "keynote",
            title: "Keynote Presentation",
            speaker: "Dr. Nilusha Malmuthuge",
            institution: "University of Calgary",
            talk: "Colostrum Management To Nurture the Neonatal Calf Gut Microbiome: Moving Beyond Passive Immunity",
          },
          {
            time: "13:45",
            type: "keynote",
            title: "Keynote Presentation",
            speaker: "Dr. Sabine Mann",
            institution: "Cornell University",
            talk: "Navigating colostrum production, harvest, and feeding management to achieve excellent transfer of passive immunity",
          },
          { time: "14:30", type: "break", title: "Coffee Break" },
          { type: "orals-header", title: "15-Minute Oral Presentations" },
          {
            time: "15:00",
            type: "oral",
            speaker: "Donald Sockett",
            institution: "Wisconsin Veterinary Diagnostic Laboratory",
            talk: "Transfer of passive immunity: Limitations of refractometry",
          },
          {
            time: "15:15",
            type: "oral",
            speaker: "Ben Enger",
            institution: "Ohio State University",
            talk: "Utility and interpretation of colostrum Brix degree values in industry and research: Is everyone on the same page?",
          },
          {
            time: "15:30",
            type: "oral",
            speaker: "Ryan Davies",
            institution: "Veterinary Technical Consulting Ltd.",
            talk: "Correlation of serum IgG and indirect measures of passive immunity in dairy and dairy-cross calves given a colostrum replacer: A diagnostic accuracy study",
          },
          {
            time: "15:45",
            type: "oral",
            speaker: "Dave Renaud",
            institution: "University of Guelph",
            talk: "Beyond the first feeding: Colostrum use during diarrhea and weaning in dairy calves",
          },
          { time: "16:00", type: "discussion", title: "Discussion Panel" },
          {
            time: "16:30",
            type: "remarks",
            title: "Closing Remarks",
            speaker: "Dr. Michael Steele",
            institution: "University of Guelph",
          },
        ],
      },
    ],
  },
]

const eventStyles: Record<string, { dot: string; border: string; bg: string; badge: string }> = {
  keynote:           { dot: "bg-amber-500",  border: "border-amber-400",  bg: "bg-amber-50",  badge: "bg-amber-100 text-amber-800" },
  oral:              { dot: "bg-sky-500",    border: "border-sky-400",    bg: "bg-sky-50",    badge: "bg-sky-100 text-sky-800" },
  "student-oral":    { dot: "bg-purple-500", border: "border-purple-400", bg: "bg-purple-50", badge: "bg-purple-100 text-purple-800" },
  break:             { dot: "bg-gray-400",   border: "border-gray-300",   bg: "bg-gray-50",   badge: "bg-gray-100 text-gray-500" },
  social:            { dot: "bg-emerald-500",border: "border-emerald-400",bg: "bg-emerald-50",badge: "bg-emerald-100 text-emerald-800" },
  discussion:        { dot: "bg-indigo-500", border: "border-indigo-400", bg: "bg-indigo-50", badge: "bg-indigo-100 text-indigo-800" },
  remarks:           { dot: "bg-orange-500", border: "border-orange-400", bg: "bg-orange-50", badge: "bg-orange-100 text-orange-800" },
  lunch:             { dot: "bg-teal-500",   border: "border-teal-400",   bg: "bg-teal-50",   badge: "bg-teal-100 text-teal-800" },
}

const eventLabels: Record<string, string> = {
  keynote: "Keynote",
  oral: "Oral",
  "student-oral": "Student",
  break: "Break",
  social: "Social",
  discussion: "Panel",
  remarks: "Remarks",
  lunch: "Lunch",
}

function EventCard({ event }: { event: ProgramEvent }) {
  if (event.type === "session-header") {
    return (
      <div className="my-6 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 px-6 py-4 rounded-2xl shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div>
            <p className="text-orange-200 text-[10px] font-semibold uppercase tracking-[0.18em] mb-1">
              Scientific Program
            </p>
            <h3 className="text-white font-bold text-xl leading-tight">{event.title}</h3>
          </div>
          {event.chair && (
            <div className="bg-white/20 rounded-xl px-4 py-2.5 text-right backdrop-blur-sm">
              <p className="text-white/70 text-[10px] font-semibold uppercase tracking-[0.18em] mb-1">Chair</p>
              <p className="text-white font-bold text-base leading-tight">{event.chair}</p>
              {event.chairInstitution && (
                <p className="text-orange-100 text-sm mt-0.5">{event.chairInstitution}</p>
              )}
            </div>
          )}
        </div>
      </div>
    )
  }

  if (event.type === "orals-header") {
    return (
      <div className="flex items-center gap-3 my-4 pl-[108px]">
        <span className="text-sm font-semibold text-sky-700 uppercase tracking-wider whitespace-nowrap">
          {event.title}
        </span>
        <div className="flex-1 h-px bg-sky-200" />
      </div>
    )
  }

  if (event.type === "competition-header") {
    return (
      <div className="my-6 bg-gradient-to-r from-purple-600 via-purple-500 to-violet-400 px-6 py-4 rounded-2xl shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div className="flex items-start gap-3">
            <Award className="w-5 h-5 text-purple-200 mt-1 flex-none" />
            <div>
              <p className="text-purple-200 text-[10px] font-semibold uppercase tracking-[0.18em] mb-1">
                Competition
              </p>
              <h3 className="text-white font-bold text-xl leading-tight">{event.title}</h3>
            </div>
          </div>
          {event.chair && (
            <div className="bg-white/20 rounded-xl px-4 py-2.5 text-right backdrop-blur-sm">
              <p className="text-white/70 text-[10px] font-semibold uppercase tracking-[0.18em] mb-1">Chair</p>
              <p className="text-white font-bold text-base leading-tight">{event.chair}</p>
            </div>
          )}
        </div>
      </div>
    )
  }

  const style = eventStyles[event.type] ?? eventStyles.remarks
  const label = eventLabels[event.type] ?? ""
  const isSimple = !event.speaker && !event.talk

  if (isSimple) {
    return (
      <div className="flex items-center gap-3 py-1.5">
        <div className="w-[84px] flex-none text-right">
          {event.time && <span className="text-xs font-mono text-gray-400">{event.time}</span>}
        </div>
        <div className="flex-none w-2 h-2 rounded-full bg-gray-300 ring-2 ring-white" />
        <span className="text-sm text-gray-500">{event.title}</span>
      </div>
    )
  }

  return (
    <div className="flex items-start gap-3 py-1">
      {/* Time column */}
      <div className="w-[84px] flex-none text-right pt-2.5">
        {event.time && (
          <span className="text-xs font-mono text-gray-400">{event.time}</span>
        )}
      </div>

      {/* Dot */}
      <div className="flex-none pt-3">
        <div className={`w-2.5 h-2.5 rounded-full ${style.dot} ring-2 ring-white shadow-sm`} />
      </div>

      {/* Card */}
      <div className={`flex-1 rounded-lg border-l-4 ${style.border} ${style.bg} px-3 py-2.5 mb-1`}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            {event.title && (
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-0.5">
                {event.title}
              </p>
            )}
            <p className="font-bold text-gray-900 leading-tight">{event.speaker}</p>
            {event.institution && (
              <p className="text-sm text-gray-500 mt-0.5">{event.institution}</p>
            )}
          </div>
          <span
            className={`flex-none text-xs font-semibold px-2 py-0.5 rounded-full whitespace-nowrap mt-0.5 ${style.badge}`}
          >
            {label}
          </span>
        </div>
        {event.talk && (
          <p className="mt-2 text-sm text-gray-600 italic leading-snug border-t border-black/5 pt-2">
            &ldquo;{event.talk}&rdquo;
          </p>
        )}
      </div>
    </div>
  )
}

export default function ProgramPage() {
  const [activeDay, setActiveDay] = useState("wed")
  const currentDay = program.find((d) => d.id === activeDay)!

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-orange-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Header */}
        <header className="mb-10 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 flex items-center justify-center gap-3">
            <Calendar className="w-8 h-8 text-orange-600" />
            Conference Program
          </h1>
          <p className="mt-2 text-gray-500 text-sm">May 20–22, 2026 · University of Guelph</p>
        </header>

        {/* Day tabs */}
        <div className="flex gap-1.5 mb-8 bg-orange-100/80 p-1.5 rounded-xl shadow-inner">
          {program.map((day) => (
            <button
              key={day.id}
              onClick={() => setActiveDay(day.id)}
              className={`flex-1 py-2.5 px-2 rounded-lg text-sm font-semibold transition-all duration-150 ${
                activeDay === day.id
                  ? "bg-white text-orange-700 shadow-md"
                  : "text-orange-600/70 hover:text-orange-700 hover:bg-white/50"
              }`}
            >
              {day.day}
            </button>
          ))}
        </div>

        {/* Day content */}
        <div className="space-y-6">
          {currentDay.venues.map((venue, vidx) => (
            <div
              key={vidx}
              className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden"
            >
              {/* Venue header */}
              <div className="bg-gradient-to-r from-orange-600 to-amber-500 px-5 py-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-white/80 flex-none" />
                <Link
                  href={venue.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-semibold text-sm hover:text-white/80 transition-colors"
                >
                  {venue.location}
                </Link>
              </div>

              {/* Events */}
              <div className="px-5 py-4">
                {venue.events.map((event, eidx) => (
                  <EventCard key={eidx} event={event} />
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
