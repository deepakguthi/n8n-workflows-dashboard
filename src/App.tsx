import WorkflowCard from "./WorkflowCard"
import { Bot, CheckCircle, Clock, AlertCircle } from "lucide-react"
import { Badge } from "./components/ui/Badge"

type Workflow = {
  id: number
  name: string
  description: string
  schedule: string
  webhook: string
}

const workflows: Workflow[] = [
  {
    id: 1,
    name: "Jobs Workflow",
    description: "Fetch latest jobs using Apify",
    schedule: "Daily 06:30 PM",
    webhook: import.meta.env.VITE_WEBHOOK_URL1
  },
  {
    id: 2,
    name: "News Workflow",
    description: "Fetch tech news updates",
    schedule: "Daily 10:00 AM",
    webhook: import.meta.env.VITE_WEBHOOK_URL2
  }
]

export default function App() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--background)",
      color: "var(--foreground)",
      fontFamily: "var(--font-family)",
      padding: "2rem",
      display: "flex",
      flexDirection: "column",
      gap: "2rem",
      maxWidth: "1200px",
      margin: "0 auto"
    }}>
      
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid var(--border)",
        paddingBottom: "1.5rem"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <div style={{
            background: "var(--primary)",
            padding: "0.5rem",
            borderRadius: "0.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <Bot color="white" size={24} />
          </div>
          <div>
            <h1 style={{ fontSize: "1.5rem", fontWeight: "bold", letterSpacing: "-0.025em" }}>
              AI Automations Dashboard
            </h1>
            <p style={{ color: "var(--muted-foreground)", fontSize: "0.875rem" }}>
              Monitor and trigger your automated workflows
            </p>
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
          <Badge variant="outline">
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} />
              System Online
            </div>
          </Badge>
        </div>
      </header>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "1.5rem"
      }}>
        <StatCard 
          icon={<CheckCircle size={20} color="#22c55e" />} 
          label="Total Workflows" 
          value={workflows.length.toString()} 
        />
        <StatCard 
          icon={<Clock size={20} color="var(--primary)" />} 
          label="Schedules Active" 
          value="2" 
        />
        <StatCard 
          icon={<AlertCircle size={20} color="#94a3b8" />} 
          label="Incidents (24h)" 
          value="0" 
        />
      </section>

      <main>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
          gap: "1.5rem"
        }}>
          {workflows.map(w => (
            <WorkflowCard key={w.id} workflow={w} />
          ))}
        </div>
      </main>

      <footer style={{
        marginTop: "auto",
        paddingTop: "2rem",
        borderTop: "1px solid var(--border)",
        textAlign: "center",
        color: "var(--muted-foreground)",
        fontSize: "0.75rem"
      }}>
        &copy; 2026 n8n AI Automations Dashboard • Made with ❤️ by <b>Deepak</b>
      </footer>
    </div>
  )
}

function StatCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div style={{
      background: "var(--card)",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius)",
      padding: "1.25rem",
      display: "flex",
      alignItems: "center",
      gap: "1rem"
    }}>
      <div style={{
        background: "var(--background)",
        padding: "0.75rem",
        borderRadius: "0.5rem",
        border: "1px solid var(--border)"
      }}>
        {icon}
      </div>
      <div>
        <p style={{ color: "var(--muted-foreground)", fontSize: "0.75rem", fontWeight: 500 }}>{label}</p>
        <p style={{ fontSize: "1.25rem", fontWeight: "bold" }}>{value}</p>
      </div>
    </div>
  )
}
