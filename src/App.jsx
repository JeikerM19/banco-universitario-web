import { BANK_INFO } from './data/institutionalData'

export default function App() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAFA] px-6 text-center text-[#0F292A]">
      <span className="mb-3 rounded-full bg-[#E6F7F6] px-4 py-1 text-xs font-semibold tracking-wider text-[#085F63] uppercase">
        {BANK_INFO.name} · Base Frontend Lista
      </span>
      <h1 className="max-w-xl text-3xl font-bold text-[#085F63] sm:text-4xl">
        {BANK_INFO.tagline}
      </h1>
      <p className="mt-4 max-w-lg text-sm text-slate-600 sm:text-base">
        {BANK_INFO.mission}
      </p>
    </main>
  )
}
