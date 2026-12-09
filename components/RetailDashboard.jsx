import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'

const FIELDS = ['month', 'country', 'baseline', 'comparison', 'product']
const EMPTY = { year: '', month: '', country: '', baseline: '', comparison: '', product: '' }
const COPY = {
  en: {
    eyebrow: 'Explore the data', title: 'E-commerce analysis dashboard',
    intro: 'Select a month, country, product group or customer segment. The revenue views respond together; the RFM transition table reflects the full observation period.',
    allYears: 'All years', year: 'Year', metric: 'Measure', reset: 'Reset selections', export: 'Download selected data (CSV)', print: 'Print selected view', figures: 'Report figures (PDF)',
    net: 'Net revenue', cancellations: 'Cancellation impact', lines: 'Transaction lines',
    month: 'By month', country: 'By country', product: 'By product group',
    baseline: 'By baseline segment', transitions: 'RFM segment transitions', missing: 'Lines without customer ID',
    matrixNote: 'Rows: all-invoice baseline. Columns: purchase activity. Select a cell to filter the revenue views by customers in that transition. These lifetime labels do not recalculate by month or product.',
    baselineLabel: 'All invoices', comparisonLabel: 'Purchases', noPurchase: 'No observed purchase',
    unidentified: 'Unidentified', otherProducts: 'Other products', otherCountries: 'Other countries',
    postage: 'Postage/fees', adjustments: 'Other codes/adjustments',
    partial: 'Partial month', selected: 'Selected', noData: 'No transactions match this selection.',
    scope: 'Net revenue includes returns and anonymous sales. The 61 customers without a purchase have no purchase-activity RFM score. Segments use each customer’s entire observed history, so a month selection changes revenue, not their RFM assignment. Top product groups and top countries are fixed by the full dataset.',
    loading: 'Loading the analysis…', error: 'The interactive dataset could not be loaded.',
    monthTable: 'Monthly values for the current selection', amount: 'Net revenue',
  },
  it: {
    eyebrow: 'Esplora i dati', title: 'Dashboard dell’analisi e-commerce',
    intro: 'Seleziona un mese, paese, gruppo di prodotti o segmento clienti. Le viste dei ricavi si aggiornano insieme; la matrice RFM riguarda l’intero periodo osservato.',
    allYears: 'Tutti gli anni', year: 'Anno', metric: 'Misura', reset: 'Azzera filtri', export: 'Scarica i dati selezionati (CSV)', print: 'Stampa la selezione', figures: 'Grafici per il report (PDF)',
    net: 'Ricavi netti', cancellations: 'Impatto delle cancellazioni', lines: 'Righe delle transazioni',
    month: 'Per mese', country: 'Per paese', product: 'Per gruppo di prodotti',
    baseline: 'Per segmento iniziale', transitions: 'Passaggi tra segmenti RFM', missing: 'Righe senza ID cliente',
    matrixNote: 'Righe: modello iniziale su tutte le fatture. Colonne: attività di acquisto. Seleziona una cella per filtrare i ricavi dei clienti coinvolti. Questi segmenti sull’intero periodo non vengono ricalcolati per mese o prodotto.',
    baselineLabel: 'Tutte le fatture', comparisonLabel: 'Acquisti', noPurchase: 'Nessun acquisto osservato',
    unidentified: 'Non identificato', otherProducts: 'Altri prodotti', otherCountries: 'Altri paesi',
    postage: 'Spedizione/spese', adjustments: 'Altri codici/rettifiche',
    partial: 'Mese parziale', selected: 'Selezionato', noData: 'Nessuna transazione corrisponde alla selezione.',
    scope: 'I ricavi netti comprendono resi e vendite anonime. I 61 clienti senza acquisti non hanno un punteggio RFM basato sugli acquisti. I segmenti usano l’intera cronologia osservata: il filtro mensile modifica i ricavi, non l’assegnazione RFM. I principali gruppi di prodotti e paesi sono fissi per l’intero dataset.',
    loading: 'Caricamento dell’analisi…', error: 'Impossibile caricare i dati interattivi.',
    monthTable: 'Valori mensili per la selezione attuale', amount: 'Ricavi netti',
  },
}

function matches(row, filters, except = '') {
  return (!filters.year || row[0].startsWith(filters.year)) && FIELDS.every((field, index) =>
    field === except || !filters[field] || row[index] === filters[field]
  )
}

function total(rows) {
  return rows.reduce((acc, row) => {
    acc[0] += row[5]
    acc[1] += row[6]
    acc[2] += row[7]
    return acc
  }, [0, 0, 0])
}

function groups(rows, index, measure) {
  const amounts = new Map()
  rows.forEach(row => amounts.set(row[index], (amounts.get(row[index]) || 0) + row[measure]))
  return [...amounts.entries()].sort((a, b) => measure === 6 ? Math.abs(b[1]) - Math.abs(a[1]) : b[1] - a[1])
}

export default function RetailDashboard() {
  const { locale } = useRouter()
  const language = locale === 'it' ? 'it' : 'en'
  const t = COPY[language]
  const [data, setData] = useState(null)
  const [error, setError] = useState(false)
  const [filters, setFilters] = useState(EMPTY)
  const [metric, setMetric] = useState('net')
  const measure = { net: 5, cancellations: 6, lines: 7 }[metric]

  useEffect(() => {
    const controller = new AbortController()
    fetch('/assets/projects/retail-dashboard.json', { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('Dashboard data unavailable'); return response.json() })
      .then(setData)
      .catch(reason => { if (reason.name !== 'AbortError') setError(true) })
    return () => controller.abort()
  }, [])

  const selected = useMemo(() => data?.rows.filter(row => matches(row, filters)) || [], [data, filters])
  const kpis = useMemo(() => total(selected), [selected])
  const monthGroups = useMemo(() => data ? groups(data.rows.filter(row => matches(row, filters, 'month')), 0, measure).sort((a, b) => a[0].localeCompare(b[0])) : [], [data, filters, measure])
  const countryGroups = useMemo(() => data ? groups(data.rows.filter(row => matches(row, filters, 'country')), 1, measure) : [], [data, filters, measure])
  const baselineGroups = useMemo(() => data ? groups(data.rows.filter(row => matches(row, filters, 'baseline')), 2, measure) : [], [data, filters, measure])
  const productGroups = useMemo(() => data ? groups(data.rows.filter(row => matches(row, filters, 'product')), 4, measure) : [], [data, filters, measure])
  const number = value => new Intl.NumberFormat(language === 'it' ? 'it-IT' : 'en-GB').format(value)
  const money = mills => new Intl.NumberFormat(language === 'it' ? 'it-IT' : 'en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }).format(mills / 1000)
  const formatMeasure = value => metric === 'lines' ? number(value) : money(value)
  const label = value => ({ 'No observed purchase': t.noPurchase, Unidentified: t.unidentified,
    'Lost Customers': language === 'it' ? 'Clienti persi' : 'Lost Customers',
    'Loyal Customers': language === 'it' ? 'Clienti fedeli' : 'Loyal Customers',
    Champions: language === 'it' ? 'Clienti migliori' : 'Champions',
    'At Risk': language === 'it' ? 'A rischio' : 'At Risk',
    'Recent Customers': language === 'it' ? 'Clienti recenti' : 'Recent Customers',
    'Other products': t.otherProducts, 'Other countries': t.otherCountries,
    'Postage/fees': t.postage, 'Other codes/adjustments': t.adjustments })[value] || data?.products[value] || value
  const toggle = (field, value) => setFilters(current => ({ ...current, [field]: current[field] === value ? '' : value }))

  function exportRows() {
    const csv = [[...FIELDS, 'net_revenue_gbp', 'cancellation_revenue_gbp', 'lines'].join(','),
      ...selected.map(row => [...row.slice(0, 5), (row[5] / 1000).toFixed(3), (row[6] / 1000).toFixed(3), row[7]]
        .map(cell => `"${String(cell).replaceAll('"', '""')}"`).join(','))].join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'retail-dashboard-selection.csv'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  function bars(title, field, entries, limit = 12) {
    const max = Math.max(1, ...entries.map(([, value]) => Math.abs(value)))
    return <section className='retail-panel' aria-label={title}>
      <h3>{title}</h3>
      <div className='retail-bar-list'>
        {entries.slice(0, limit).map(([name, value]) => <button key={name} type='button' className={`retail-bar-row${filters[field] === name ? ' is-selected' : ''}`}
          aria-pressed={filters[field] === name} onClick={() => toggle(field, name)}>
          <span className='retail-bar-copy'><span title={label(name)}>{label(name)}</span><strong>{formatMeasure(value)}</strong></span>
          <span className='retail-bar-track'><span className={value < 0 ? 'is-negative' : ''} style={{ width: `${Math.max(1, Math.abs(value) / max * 100)}%` }} /></span>
        </button>)}
      </div>
    </section>
  }

  const maxMonth = Math.max(1, ...monthGroups.map(([, value]) => Math.abs(value)))
  return <section className='retail-dashboard' id='analysis-dashboard' aria-labelledby='retail-dashboard-title'>
    <p className='eyebrow'>{t.eyebrow}</p>
    <div className='retail-dashboard-heading'><div><h2 id='retail-dashboard-title'>{t.title}</h2><p>{t.intro}</p></div>
      {data && <div className='retail-actions'><button type='button' onClick={() => setFilters(EMPTY)}>{t.reset}</button><button type='button' onClick={exportRows}>{t.export}</button><button type='button' onClick={() => window.print()}>{t.print}</button><a href='/assets/projects/retail-report-figures.pdf' target='_blank' rel='noopener noreferrer'>{t.figures}</a></div>}</div>
    {error ? <p role='alert'>{t.error}</p> : !data ? <p role='status'>{t.loading}</p> : <>
      <div className='retail-toolbar'><label>{t.year} <select value={filters.year} onChange={event => setFilters(current => ({ ...current, year: event.target.value, month: '' }))}>
        <option value=''>{t.allYears}</option><option value='2009'>2009</option><option value='2010'>2010</option><option value='2011'>2011</option>
      </select></label>
      <label>{t.metric} <select value={metric} onChange={event => setMetric(event.target.value)}>
        <option value='net'>{t.net}</option><option value='cancellations'>{t.cancellations}</option><option value='lines'>{t.lines}</option>
      </select></label>
      {filters.year && <span className='retail-filter-chip'>{filters.year}</span>}
      {FIELDS.filter(field => filters[field]).map(field => <button type='button' className='retail-filter-chip' key={field} onClick={() => toggle(field, filters[field])}>{label(filters[field])} ×</button>)}
      </div>
      <div className='retail-kpis'>
        <div><span>{t.net}</span><strong>{money(kpis[0])}</strong></div>
        <div><span>{t.cancellations}</span><strong>{money(kpis[1])}</strong></div>
        <div><span>{t.lines}</span><strong>{number(kpis[2])}</strong></div>
        <div><span>{t.missing}</span><strong>{number(selected.filter(row => row[2] === 'Unidentified').reduce((count, row) => count + row[7], 0))}</strong></div>
      </div>
      {selected.length === 0 && <p role='status'>{t.noData}</p>}
      <section className='retail-panel retail-timeline' aria-label={`${t[metric]} · ${t.month}`}>
        <h3>{t[metric]} · {t.month}</h3>
        <div className='retail-month-bars' role='group' aria-label={t.month}>
          {monthGroups.map(([month, value], index) => <button key={month} type='button' title={`${month}: ${formatMeasure(value)}${data.partialMonths.includes(month) ? ` · ${t.partial}` : ''}`}
            aria-label={`${month}: ${formatMeasure(value)}${data.partialMonths.includes(month) ? `, ${t.partial}` : ''}`}
            aria-pressed={filters.month === month} className={`retail-month${filters.month === month ? ' is-selected' : ''}${data.partialMonths.includes(month) ? ' is-partial' : ''}`}
            onClick={() => toggle('month', month)}>
            <span className='retail-month-plot'><span className={value < 0 ? 'is-negative' : ''} style={{ height: `${Math.max(2, Math.abs(value) / maxMonth * 45)}%` }} /></span>
            <span className='retail-month-label'>{index % 3 === 0 || index === monthGroups.length - 1 ? month : ''}</span>
          </button>)}
        </div>
        <details><summary>{t.monthTable}</summary><div className='retail-month-table'><table><thead><tr><th scope='col'>{t.month}</th><th scope='col'>{t[metric]}</th></tr></thead><tbody>
          {monthGroups.map(([month, value]) => <tr key={month}><th scope='row'>{month}{data.partialMonths.includes(month) ? ` (${t.partial})` : ''}</th><td>{formatMeasure(value)}</td></tr>)}
        </tbody></table></div></details>
      </section>
      <div className='retail-panel-grid'>
        {bars(`${t[metric]} · ${t.country}`, 'country', countryGroups)}
        {bars(`${t[metric]} · ${t.product}`, 'product', productGroups, 16)}
      </div>
      <div className='retail-panel-grid retail-segment-grid'>
        {bars(`${t[metric]} · ${t.baseline}`, 'baseline', baselineGroups)}
        <section className='retail-panel'><h3>{t.transitions}</h3><p className='retail-note'>{t.matrixNote}</p>
          <div className='retail-matrix-scroll'><table className='retail-matrix'><caption>{t.baselineLabel} → {t.comparisonLabel}</caption><thead><tr><th scope='col'>{t.baselineLabel}</th>
            {[...data.segments, 'No observed purchase'].map(segment => <th scope='col' key={segment}><button type='button' aria-pressed={filters.comparison === segment} onClick={() => toggle('comparison', segment)}>{label(segment)}</button></th>)}
          </tr></thead><tbody>{data.segments.map((baseline, index) => <tr key={baseline}><th scope='row'><button type='button' aria-pressed={filters.baseline === baseline} onClick={() => toggle('baseline', baseline)}>{label(baseline)}</button></th>
            {data.transitions[index].map((count, column) => { const comparison = column === data.segments.length ? 'No observed purchase' : data.segments[column]
              const active = filters.baseline === baseline && filters.comparison === comparison
              return <td key={comparison}><button type='button' aria-pressed={active} className={active ? 'is-selected' : ''} style={{ '--cell-strength': count / 1722 }}
                aria-label={`${label(baseline)} → ${label(comparison)}: ${number(count)}`} onClick={() => setFilters(current => ({ ...current, baseline: active ? '' : baseline, comparison: active ? '' : comparison }))}>{number(count)}</button></td> })}</tr>)}</tbody></table></div>
        </section>
      </div>
      <p className='retail-scope'>{t.scope} {data.source}.</p>
    </>}
  </section>
}
