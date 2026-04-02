'use client';
import {Card, CardContent} from "@/components/ui/card";

export default function RegistrationPage() {

  return (
    <div className="min-h-screen bg-white flex justify-center p-4">
              <Card>
                  <CardContent className={"text-2xl px-4"}>Registration for the scientific portion of the 2026 International Scientific Meeting on Colostrum is full. If you would like to join the waitlist, please email <a
                      href="mailto:ismc@uoguelph.ca"
                      className="text-blue-600 hover:underline ml-1"
                  >
                      ismc@uoguelph.ca
                  </a>. If you are interested, we still have space available for the Producer Day on Saturday, May 23rd, 2026. To view the program and register for the Producer Day, please navigate to the “Producer Day” tab.</CardContent>
              </Card>
    </div>
  )
}
