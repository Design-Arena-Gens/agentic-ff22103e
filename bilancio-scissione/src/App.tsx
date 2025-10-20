import { useState } from 'react'
import { Building2, FileText, TrendingUp, ArrowRightLeft, CheckCircle2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import './App.css'

interface BalanceSheetItem {
  code: string
  description: string
  category: 'attivo' | 'passivo' | 'patrimonio'
  subcategory: string
  notes: string
}

function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const balanceSheetItems: BalanceSheetItem[] = [
    {
      code: 'B.II.1',
      description: 'Terreni e fabbricati',
      category: 'attivo',
      subcategory: 'Immobilizzazioni materiali',
      notes: 'Valore contabile dell\'immobile trasferito alla società beneficiaria'
    },
    {
      code: 'D.3',
      description: 'Debiti verso banche (mutuo ipotecario)',
      category: 'passivo',
      subcategory: 'Debiti',
      notes: 'Debito residuo del mutuo ipotecario gravante sull\'immobile trasferito'
    },
    {
      code: 'B.III.1',
      description: 'Partecipazioni in imprese controllate',
      category: 'attivo',
      subcategory: 'Immobilizzazioni finanziarie',
      notes: 'Valore della partecipazione nella società beneficiaria ricevuta in cambio (se applicabile)'
    },
    {
      code: 'A.VII',
      description: 'Riserva da scissione',
      category: 'patrimonio',
      subcategory: 'Patrimonio netto',
      notes: 'Differenza tra attività e passività trasferite, iscritta nel patrimonio netto'
    },
    {
      code: 'E.20',
      description: 'Plusvalenze/Minusvalenze da scissione',
      category: 'patrimonio',
      subcategory: 'Conto economico',
      notes: 'Eventuale differenza tra valore contabile e valore di scissione dell\'immobile'
    },
    {
      code: 'B.II.5',
      description: 'Immobilizzazioni in corso e acconti',
      category: 'attivo',
      subcategory: 'Immobilizzazioni materiali',
      notes: 'Eventuali lavori in corso sull\'immobile al momento della scissione'
    },
    {
      code: 'D.12',
      description: 'Debiti tributari',
      category: 'passivo',
      subcategory: 'Debiti',
      notes: 'Imposte differite o altri debiti fiscali collegati all\'immobile'
    },
    {
      code: 'B.2',
      description: 'Fondi per rischi e oneri',
      category: 'passivo',
      subcategory: 'Fondi',
      notes: 'Eventuali fondi per manutenzioni straordinarie o contenziosi relativi all\'immobile'
    },
    {
      code: 'A.I-IX',
      description: 'Capitale sociale e riserve',
      category: 'patrimonio',
      subcategory: 'Patrimonio netto',
      notes: 'Riduzione proporzionale del patrimonio netto della società scissa'
    },
    {
      code: 'C.II',
      description: 'Crediti',
      category: 'attivo',
      subcategory: 'Attivo circolante',
      notes: 'Eventuali crediti collegati alla gestione dell\'immobile (es. depositi cauzionali)'
    }
  ]

  const filteredItems = selectedCategory === 'all' 
    ? balanceSheetItems 
    : balanceSheetItems.filter(item => item.category === selectedCategory)

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'attivo': return 'bg-green-100 text-green-800 border-green-300'
      case 'passivo': return 'bg-red-100 text-red-800 border-red-300'
      case 'patrimonio': return 'bg-blue-100 text-blue-800 border-blue-300'
      default: return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case 'attivo': return <TrendingUp className="w-4 h-4" />
      case 'passivo': return <ArrowRightLeft className="w-4 h-4" />
      case 'patrimonio': return <CheckCircle2 className="w-4 h-4" />
      default: return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Building2 className="w-10 h-10 text-blue-600" />
            <h1 className="text-4xl font-bold text-slate-800">
              Scissione Societaria
            </h1>
          </div>
          <p className="text-lg text-slate-600 mb-2">
            Voci di bilancio interessate nell'operazione straordinaria
          </p>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <FileText className="w-4 h-4" />
            <span>Trasferimento immobile gravato da mutuo ipotecario alla società beneficiaria</span>
          </div>
        </div>

        <Card className="mb-6 border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="text-blue-900">Contesto dell'operazione</CardTitle>
            <CardDescription className="text-blue-700">
              Nella scissione con trasferimento di immobile gravato da mutuo ipotecario, 
              le seguenti voci di bilancio sono coinvolte nell'operazione straordinaria.
            </CardDescription>
          </CardHeader>
        </Card>

        <Tabs defaultValue="all" className="w-full" onValueChange={setSelectedCategory}>
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="all">Tutte le voci</TabsTrigger>
            <TabsTrigger value="attivo">Attivo</TabsTrigger>
            <TabsTrigger value="passivo">Passivo</TabsTrigger>
            <TabsTrigger value="patrimonio">Patrimonio Netto</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedCategory} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
              {filteredItems.map((item, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-200 border-l-4" 
                      style={{borderLeftColor: item.category === 'attivo' ? '#22c55e' : item.category === 'passivo' ? '#ef4444' : '#3b82f6'}}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className={getCategoryColor(item.category)}>
                            <span className="flex items-center gap-1">
                              {getCategoryIcon(item.category)}
                              {item.category.toUpperCase()}
                            </span>
                          </Badge>
                          <Badge variant="secondary" className="font-mono text-xs">
                            {item.code}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg text-slate-800">
                          {item.description}
                        </CardTitle>
                        <CardDescription className="text-sm font-medium text-slate-600 mt-1">
                          {item.subcategory}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {item.notes}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <Card className="mt-8 border-amber-200 bg-amber-50">
          <CardHeader>
            <CardTitle className="text-amber-900 flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Note importanti
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-amber-900">
            <p>
              <strong>1. Neutralità fiscale:</strong> La scissione può beneficiare del regime di neutralità fiscale 
              previsto dall'art. 173 del TUIR, se rispetta i requisiti previsti dalla normativa.
            </p>
            <p>
              <strong>2. Accollo del mutuo:</strong> Il mutuo ipotecario viene trasferito alla società beneficiaria 
              insieme all'immobile, con necessario consenso della banca finanziatrice.
            </p>
            <p>
              <strong>3. Valutazione:</strong> L'immobile deve essere valutato da un esperto indipendente 
              per determinare il valore di scissione e garantire la correttezza dell'operazione.
            </p>
            <p>
              <strong>4. Progetto di scissione:</strong> Tutte queste voci devono essere dettagliate nel progetto 
              di scissione redatto dagli amministratori ai sensi dell'art. 2506-bis c.c.
            </p>
          </CardContent>
        </Card>

        <footer className="mt-12 text-center text-sm text-slate-500 pb-8">
          <p>Documento informativo sulle voci di bilancio coinvolte in operazioni di scissione societaria</p>
          <p className="mt-2">Per consulenza specifica, rivolgersi a professionisti qualificati</p>
        </footer>
      </div>
    </div>
  )
}

export default App
