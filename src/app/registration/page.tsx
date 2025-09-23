'use client';
import { Button } from "@/components/ui/button"

export default function RegistrationPage() {
    // Redirect to the external registration page
    function Onpress() {
        location.replace("https://uguelph.sabreconnect.com/registration/Register/default.aspx?code=ISMC2026");
    }

  return (
    <div className="min-h-screen bg-white flex justify-center p-4">
              <Button onClick={Onpress} className="w-full max-w h-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg rounded shadow-lg transition-colors duration-200">
                  Click here to register for the II Colostrum Conference
              </Button>
    </div>
  )
}
