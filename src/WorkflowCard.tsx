import { useState } from "react"
import {
  Play,
  Clock,
  Activity,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertCircle,
  Loader2
} from "lucide-react"
import { Button } from "./components/ui/Button"
import { Card } from "./components/ui/Card"
import { Badge } from "./components/ui/Badge"

type Workflow = {
  id: number
  name: string
  description: string
  schedule: string
  webhook: string
}

type WorkflowResult = {
  sheetUrl?: string
  [key: string]: unknown
}

export default function WorkflowCard({ workflow }: { workflow: Workflow }) {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<WorkflowResult | string | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [lastRun, setLastRun] = useState<string | null>(null)

  const [status, setStatus] = useState<'idle' | 'running' | 'success' | 'error'>('idle')

  const runWorkflow = async () => {
    setLoading(true)
    setStatus('running')

    try {
      const res = await fetch(workflow.webhook, { method: "GET" })

      if (!res.ok) {
        throw new Error(`HTTP error: ${res.status}`)
      }

      const text = await res.text()

      let data: WorkflowResult | string = text
      try {
        data = JSON.parse(text)
      } catch {}

      setResult(data)
      setLastRun(new Date().toLocaleTimeString())
      setStatus('success')
      setShowResult(true)
    } catch (err) {
      console.error("Workflow failed:", err)
      setStatus('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card style={{ position: "relative" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600 }}>
            {workflow.name}
          </h2>
          <p style={{ color: "var(--muted-foreground)", fontSize: "0.875rem" }}>
            {workflow.description}
          </p>
        </div>

        <Badge variant={status === 'success' ? 'success' : 'outline'}>
          {status === 'running' ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Loader2 size={12} className="spin" />
              Running
            </div>
          ) : status === 'success' ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <CheckCircle2 size={12} />
              Active
            </div>
          ) : status === 'error' ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ef4444' }}>
              <AlertCircle size={12} />
              Failed
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Activity size={12} />
              Idle
            </div>
          )}
        </Badge>
      </div>

      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        color: "var(--muted-foreground)",
        fontSize: "0.75rem"
      }}>
        <Clock size={14} />
        <span>Next Run: {workflow.schedule}</span>

        {lastRun && (
          <>
            <span style={{ margin: "0 4px", opacity: 0.5 }}>•</span>
            <span>Last run: {lastRun}</span>
          </>
        )}
      </div>

      <div style={{ marginTop: "0.5rem", display: "flex", gap: "0.75rem" }}>
        <Button onClick={runWorkflow} disabled={loading} size="sm">
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            {loading ? (
              <Loader2 size={14} className="spin" />
            ) : (
              <Play size={14} />
            )}
            {loading ? "Running..." : "Run Now"}
          </div>
        </Button>

        {result && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowResult(prev => !prev)}
            style={{ color: 'var(--muted-foreground)' }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              {showResult ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              {showResult ? 'Hide Results' : 'View Results'}
            </div>
          </Button>
        )}
      </div>

      {showResult && result && (
        <div style={{
          marginTop: "1rem",
          background: "var(--background)",
          padding: "1rem",
          borderRadius: "var(--radius)",
          border: "1px solid var(--border)"
        }}>
          <span style={{
            fontSize: '0.7rem',
            fontWeight: 600,
            color: 'var(--muted-foreground)',
            textTransform: 'uppercase'
          }}>
            Response Data
          </span>

          {typeof result === 'object' && result?.sheetUrl ? (
            <a
              href={result.sheetUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#4ade80' }}
            >
              View Google Sheet
            </a>
          ) : (
            <pre style={{
              fontSize: "0.75rem",
              color: "#cbd5e1",
              maxHeight: "200px",
              overflow: "auto"
            }}>
              {typeof result === 'object'
                ? JSON.stringify(result, null, 2)
                : String(result)}
            </pre>
          )}
        </div>
      )}
    </Card>
  )
}