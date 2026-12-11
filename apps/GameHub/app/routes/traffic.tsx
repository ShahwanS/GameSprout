import { useEffect, useState } from "react"

const RED_DELAY = 5000
const YELLOW_DELAY=1000
const GREEN_DELAY=5000
const RED = "red"
const YELLOW = "yellow"
const GREEN = "green"
const Traffic = () => {



const [light,setLight] = useState<"red" | "yellow" | "green">(RED)



useEffect(() => {
  let timeoutId: NodeJS.Timeout;

  if(light === RED) {
    timeoutId = setTimeout(() => {
      setLight(GREEN)
    }, RED_DELAY);
  }
   if(light === GREEN) {
    timeoutId = setTimeout(() => {
      setLight(YELLOW)
    }, GREEN_DELAY);
  }
   if(light === YELLOW) {
    timeoutId = setTimeout(() => {
      setLight(RED)
    }, YELLOW_DELAY);
  }

  return () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
  };
}, [light])


function isActive(color : string) {
  return light === color
}




return <div className="min-h-screen bg-[radial-gradient(120%_120%_at_10%_-10%,#1f283a_0%,#0b1220_55%,#0a0f1a_100%)] overflow-hidden relative flex flex-col gap-4">
  <div className={`bg-red-600 rounded-full size-24 ${isActive(RED) ? "opacity-100" : "opacity-50"}`}></div>
  <div className={`bg-yellow-600 rounded-full size-24 ${isActive(YELLOW) ? "opacity-100" : "opacity-50"}`}></div>
  <div className={`bg-green-600 rounded-full size-24 ${isActive(GREEN) ? "opacity-100" : "opacity-50"}`}></div>
</div>
}

export default Traffic