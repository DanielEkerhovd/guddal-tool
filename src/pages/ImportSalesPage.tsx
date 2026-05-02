import { Upload } from 'lucide-react'

export function ImportSalesPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Importer salg</h1>
        <p className="text-text-secondary mt-1">Last opp rådata fra PayPal Zettle i Excel-format.</p>
      </div>
      <div className="flex flex-col items-center justify-center py-20 text-text-secondary">
        <Upload size={48} className="mb-4 opacity-40" />
        <p className="text-lg font-medium">Kommer snart</p>
        <p className="text-sm mt-1">Denne funksjonen er under utvikling.</p>
      </div>
    </div>
  )
}
