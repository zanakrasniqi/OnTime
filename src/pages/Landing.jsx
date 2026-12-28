import { Link } from 'react-router-dom'
import { Bell, CalendarDays, FileText, Receipt } from 'lucide-react'
import StatusBadge from '../components/ui/StatusBadge'

const features = [
  {
    icon: FileText,
    title: 'Dokumentet',
    text: 'Pasaporta, letërnjoftimi, regjistrimi i veturës: e sheh kur skadon secili, dhe çka të duhet për ripërtëritje.',
  },
  {
    icon: Receipt,
    title: 'Faturat mujore',
    text: 'Rryma, uji, interneti, qiraja: sa ke pagu këtë muaj, çka ka mbetur dhe si ndryshojnë shpenzimet.',
  },
  {
    icon: CalendarDays,
    title: 'Kalendari',
    text: 'Të gjitha afatet në një vend, ditë për ditë, me ngjyra sipas statusit.',
  },
  {
    icon: Bell,
    title: 'Kujtesa',
    text: 'Një ditë para afatit të del kujtesë, që mos me u vonu kurrë më.',
  },
]

const steps = [
  { title: 'Regjistrohu', text: 'Krijo llogari për më pak se një minutë.' },
  { title: 'Shto afatet', text: 'Shëno dokumentet dhe faturat që i ke.' },
  { title: 'Rri i qetë', text: 'OnTime të kujton kur afrohet diçka.' },
]

// Shembull statik për pamjen e app-it (jo të dhëna të vërteta)
const preview = [
  { name: 'Pasaporta', detail: 'Dokument · skadoi më 01.12.2026', status: { key: 'expired', label: 'Ka skaduar' } },
  { name: 'Interneti', detail: 'Faturë · €19.99', status: { key: 'soon', label: 'Për 3 ditë' } },
  { name: 'Regjistrimi i veturës', detail: 'Dokument · skadon më 01.01.2027', status: { key: 'soon', label: 'Për 19 ditë' } },
  { name: 'Letërnjoftimi', detail: 'Dokument · skadon më 12.03.2028', status: { key: 'ok', label: 'Në rregull' } },
]

function Landing() {
  return (
    <div className="flex flex-col gap-20 py-6">
      {/* Hyrja */}
      <section className="flex flex-wrap items-center gap-12">
        <div className="flex-[1_1_420px]">
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">Mos harro më asnjë afat.</h1>
          <p className="mt-4 text-lg text-muted max-w-xl">
            OnTime i mban në një vend dokumentet që skadojnë dhe faturat që duhet me i pagu çdo muaj, dhe të
            kujton me kohë.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/regjistrohu"
              className="px-6 py-3.5 rounded-md bg-brand text-white font-semibold hover:opacity-90"
            >
              Krijo llogari falas
            </Link>
            <Link
              to="/kycu"
              className="px-6 py-3.5 rounded-md border border-brand text-brand font-semibold bg-white hover:bg-brand-light"
            >
              Kam llogari, kyçu
            </Link>
          </div>
        </div>

        <div className="flex-[1_1_360px] bg-white border border-gray-200 rounded-lg p-6 shadow-sm" aria-label="Shembull i pamjes së app-it">
          <div className="text-sm font-semibold text-muted">Çka po vjen</div>
          <ul className="mt-3 divide-y divide-gray-100">
            {preview.map((item) => (
              <li key={item.name} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <div className="font-semibold">{item.name}</div>
                  <div className="text-sm text-muted">{item.detail}</div>
                </div>
                <StatusBadge status={item.status} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Veçoritë */}
      <section>
        <h2 className="text-2xl font-bold">Çka mundesh me bo me OnTime</h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature) => (
            <div key={feature.title} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="size-11 grid place-items-center rounded-md bg-brand-light text-brand">
                <feature.icon size={22} aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-semibold">{feature.title}</h3>
              <p className="mt-1 text-sm text-muted">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Si funksionon */}
      <section>
        <h2 className="text-2xl font-bold">Si funksionon</h2>
        <ol className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {steps.map((step, index) => (
            <li key={step.title} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="size-9 grid place-items-center rounded-full bg-brand text-white font-bold">{index + 1}</div>
              <h3 className="mt-4 font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Thirrja e fundit */}
      <section className="rounded-lg bg-brand px-8 py-10 text-white flex flex-wrap items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold">Gati me fillu?</h2>
          <p className="mt-1 text-white/80">Regjistrohu dhe shto afatin e parë sot.</p>
        </div>
        <Link to="/regjistrohu" className="px-6 py-3.5 rounded-md bg-white text-brand font-semibold hover:bg-brand-light">
          Regjistrohu
        </Link>
      </section>
    </div>
  )
}

export default Landing
