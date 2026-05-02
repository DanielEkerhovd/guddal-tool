import { useNavigate } from 'react-router-dom'
import { FileText, Upload, BarChart3, Clock, Settings } from 'lucide-react'
import { Card } from '../components/ui/Card'

const features = [
  {
    title: 'Kommisjon',
    description: 'Lag rapporter for kunstnere over valgte perioder.',
    icon: FileText,
    path: '/kommisjon',
  },
  {
    title: 'Importer salg',
    description: 'Last opp salgsdata fra PayPal Zettle (Excel).',
    icon: Upload,
    path: '/import-sales',
  },
  {
    title: 'Salgsdata',
    description: 'Se salgsdata og koble til riktig kunstner.',
    icon: BarChart3,
    path: '/sales-data',
  },
  {
    title: 'Arbeidstimer',
    description: 'Registrer og oppdater arbeidstimer for ansatte.',
    icon: Clock,
    path: '/work-hours',
  },
  {
    title: 'Ansatte',
    description: 'Innstillinger for ansatte, timelønn og mer.',
    icon: Settings,
    path: '/employee-settings',
  },
]

export function DashboardPage() {
  const navigate = useNavigate()

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Oversikt</h1>
        <p className="text-text-secondary mt-1">Velkommen til gudtool. Velg en funksjon nedenfor.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {features.map(feature => (
          <Card
            key={feature.path}
            hoverable
            onClick={() => navigate(feature.path)}
          >
            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-lg bg-accent-soft text-accent">
                <feature.icon size={22} />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-text-primary">{feature.title}</h3>
                <p className="text-sm text-text-secondary mt-1">{feature.description}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
