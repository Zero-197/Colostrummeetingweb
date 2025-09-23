

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-8">
          {/* Main Content */}
          <div className="space-y-6">
            <div className="border-b-2 border-gray-200 pb-4">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome</h1>
            </div>
            <div className="text-gray-700">
              <p className="text-xl font-semibold mb-2">As a follow-up to the first International Scientific Meeting on Colostrum held in Las Palmas, Gran Canaria in 2022, we are excited to announce the second meeting, which will take place in Guelph, Canada. We warmly invite you to join us and contribute to making this event a great success. Renowned speakers will present the latest research on various aspects of colostrogenesis across multiple species. This meeting offers a valuable opportunity to connect with scientists from around the world who are engaged in lactation biology.</p>
              <p className={"font-bold text-black mt-3 align-text-bottom"}>Organizing Committee</p>
            </div>



          </div>
        </div>
      </div>
    </div>
  )
}
