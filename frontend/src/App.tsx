import { Button } from "@/components/ui/button"
import { useQuery } from "@tanstack/react-query"

type Health = { ok: boolean }

function App() {
  const { data, isLoading, error } = useQuery<Health>({
    queryKey: ["health"],
    queryFn: async () => {
      const res = await fetch("/api/health")
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return res.json()
    },
  })

  return (
    <div className="p-8 space-y-4">
      <h1 className="text-2xl font-bold">Conversational Analytics</h1>
      <div className="text-sm">
        Backend: {isLoading && <span className="text-muted-foreground">checking…</span>}
        {error && <span className="text-red-600">error — {error.message}</span>}
        {data && <span className="text-green-600">{data.ok ? "ok" : "down"}</span>}
      </div>
      <Button>Hello</Button>
    </div>
  )
}

export default App
