import { json, type LoaderFunctionArgs } from "@remix-run/node"
import { useLoaderData, useRevalidator } from "@remix-run/react"

interface Quote {
  sentence : string
  character : {
    name : string
    house : {
      name : string
    }
  }
}


export const loader = async () => {
  try {
    const response = await fetch("https://api.gameofthronesquotes.xyz/v1/random")
    
    if (!response.ok) {
      throw new Error("Failed to fetch quote")
    }
    
    const quote = (await response.json()) as Quote
    return json({ quote })
  } catch (error) {
    throw new Response("Failed to load quote", { status: 500 })
  }
}

const Fetch = () => {

const { quote } = useLoaderData<typeof loader>()
const revalidator = useRevalidator()

const handleNewQuote = () => {
  revalidator.revalidate()
}



return (
  <div className="min-h-screen bg-[radial-gradient(120%_120%_at_10%_-10%,#1f283a_0%,#0b1220_55%,#0a0f1a_100%)] overflow-hidden relative">
    <div className="flex justify-center items-center min-h-screen p-6 ">
      <div className="text-center border-cyan-400 border-4 p-16 rounded-xl shadow-2xl backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-all duration-300 w-full max-w-2xl mx-auto flex flex-col gap-6 ">
        <h2 className="text-4xl font-bold text-cyan-300 tracking-wider">
          {quote.character.name}
        </h2>
        <span className="text-gray-300">From house : {quote.character.house.name}</span>
        <p className="text-gray-300 text-xl leading-relaxed">
          {quote.sentence}
        </p>
        <button 
          onClick={handleNewQuote} 
          disabled={revalidator.state === "loading"}
          className="rounded-lg text-white bg-cyan-700 hover:bg-cyan-600 px-6 py-3 transition-colors duration-300 disabled:opacity-50"
        >
          {revalidator.state === "loading" ? "Loading..." : "Get New Quote"}
        </button>
      </div>
    </div>
  </div>
)


}

export default Fetch