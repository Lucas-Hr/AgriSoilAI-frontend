'use client'
import { useState } from "react"
import { Cpu, Save, FlaskConical } from "lucide-react"
import ResultCapteur from "@/components/ResultCapteur"
import Image from "next/image"
interface Recommandation {
  plante_id: number;
  crop: string;
  confidence: number;
  suggestions?: string;
}

interface PredictionResult {
  success: boolean;
  error?: string;
  prediction?: string;
  confidence?: number;
  top3_predictions?: Recommandation[];
  region_detectee?: string;
  station_valide?: boolean;
  station_message?: string;
}

const defaultForm = {
  station_nom: "",
  temperature: "",
  humidite: "",
  ph: "",
  luminosite: "",
  conductivite: "",
  altitude: "",
  latitude: "",
  longitude: "",
  soc: "",
  clay: "",
  nitrogen: "",
  cec: "",
  timestamp: new Date().toISOString(),
}

const requiredFields = [
  "station_nom", "temperature", "humidite", "ph", "luminosite",
  "conductivite", "altitude", "latitude", "longitude", "soc", "clay", "nitrogen", "cec"
]

// ✅ Field defined OUTSIDE the component — prevents remount on every render
const Field = ({
  name,
  label,
  placeholder,
  type = "number",
  value,
  onChange,
  error,
}: {
  name: string;
  label: string;
  placeholder: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}) => (
  <div>
    <label className="block text-xs text-gray-500 mb-1">{label}</label>
    <input
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      type={type}
      step="any"
      className={`w-full px-3 py-2 rounded-lg border text-gray-900 text-sm outline-none transition-colors bg-gray-50 ${
        error
          ? "border-red-400 focus:border-red-400 focus:ring-2 focus:ring-red-400/20"
          : "border-[#dde1e7] focus:border-[#3dba9c] focus:ring-2 focus:ring-[#3dba9c]/20"
      }`}
    />
    {error && (
      <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
        <span>⚠</span> {error}
      </p>
    )}
  </div>
)

export default function PredictionPage() {
  const [form, setForm] = useState(defaultForm)
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const validate = (): boolean => {
    const errors: Record<string, string> = {}
    for (const field of requiredFields) {
      const value = form[field as keyof typeof form]
      if (!value || value.toString().trim() === "") {
        errors[field] = "Ce champ est obligatoire"
      }
    }
    if (form.station_nom && !form.station_nom.startsWith("Station")) {
      errors["station_nom"] = 'Doit commencer par "Station" (ex: Station Merimanjaka)'
    }
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handlePredict = async () => {
    if (!validate()) return
    setLoading(true)
    setError(null)
    setResult(null)
    setSaved(false)
    try {
      const res = await fetch('https://agrisoilai-backend.onrender.com/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          station_nom: form.station_nom,
          temperature: parseFloat(form.temperature),
          humidite: parseFloat(form.humidite),
          ph: parseFloat(form.ph),
          luminosite: parseFloat(form.luminosite),
          conductivite: parseFloat(form.conductivite),
          altitude: parseFloat(form.altitude),
          latitude: parseFloat(form.latitude),
          longitude: parseFloat(form.longitude),
          soc: parseFloat(form.soc),
          clay: parseFloat(form.clay),
          nitrogen: parseFloat(form.nitrogen),
          cec: parseFloat(form.cec),
          timestamp: form.timestamp,
        })
      })
      const data: PredictionResult = await res.json()
      if (!data.success) {
        setError(data.error ?? "Erreur de prédiction")
      } else {
        setResult(data)
      }
    } catch {
      setError("Erreur réseau, vérifiez votre connexion.")
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    if (!result || !result.top3_predictions?.length) return
    setSaving(true)
    setError(null)
    const payload = {
      station_nom: form.station_nom,
      timestamp: form.timestamp,
      position: {
        latitude: parseFloat(form.latitude),
        longitude: parseFloat(form.longitude),
        altitude: parseFloat(form.altitude),
      },
      capteurs: {
        ph: parseFloat(form.ph),
        humidite: parseFloat(form.humidite),
        temperature: parseFloat(form.temperature),
        luminosite: parseFloat(form.luminosite),
        conductivite: parseFloat(form.conductivite),
      },
      top3_predictions: result.top3_predictions.map((pred) => ({
        nom: pred.crop,
        score: pred.confidence * 100,
      })),
    }
    try {
      const res = await fetch('https://agrisoilai-backend.onrender.com/api/mesures/from-prediction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      const raw = await res.text()
      if (res.ok) {
        setSaved(true)
      } else {
        try {
          const data = JSON.parse(raw)
          if (Array.isArray(data.detail)) {
            const messages = data.detail
              .map((d: any) => `${d.loc?.slice(1).join(' → ')}: ${d.msg}`)
              .join('\n')
            setError(messages)
          } else {
            setError(typeof data.detail === 'string' ? data.detail : JSON.stringify(data.detail))
          }
        } catch {
          setError(raw || "Erreur lors de la sauvegarde")
        }
      }
    } catch {
      setError("Erreur réseau lors de la sauvegarde.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="p-8 h-screen flex flex-col overflow-hidden">
      <div className="flex gap-4">
        <Image width={100} height={100} alt="logoISPM" src='/ISPM.jpg' className="rounded-full w-[50px] h-[50px] mb-4"/>
        <div className="flex items-center gap-4 mb-6 shrink-0">
          <Cpu className="w-6 h-6" />
          <h1 className="text-xl">Prédiction de culture</h1>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">

        {/* ── Left panel: scrollable ── */}
        <div className="lg:w-1/2 flex flex-col gap-3 overflow-y-auto pr-1">

          {/* Station */}
          <div className="bg-white rounded-xl p-4">
            <h2 className="text-sm font-semibold text-gray-700 mb-3">Nom de la station</h2>
            <Field
              name="station_nom"
              label="Nom de la station"
              placeholder="ex: Station Merimanjaka"
              type="text"
              value={form.station_nom}
              onChange={handleChange}
              error={fieldErrors.station_nom}
            />
          </div>

          {/* Sensor fields */}
          <div className="bg-white rounded-xl p-4">
            <h2 className="text-sm font-semibold text-gray-700 mb-3">Mesures des capteurs</h2>
            <div className="grid grid-cols-2 gap-4">
              <Field name="temperature" label="Température (°C)" placeholder="ex: 25.5" value={form.temperature} onChange={handleChange} error={fieldErrors.temperature} />
              <Field name="humidite" label="Humidité (%)" placeholder="ex: 60" value={form.humidite} onChange={handleChange} error={fieldErrors.humidite} />
              <Field name="ph" label="pH" placeholder="ex: 6.5" value={form.ph} onChange={handleChange} error={fieldErrors.ph} />
              <Field name="luminosite" label="Luminosité (Lux)" placeholder="ex: 500" value={form.luminosite} onChange={handleChange} error={fieldErrors.luminosite} />
              <Field name="conductivite" label="Conductivité (uS/cm)" placeholder="ex: 1.2" value={form.conductivite} onChange={handleChange} error={fieldErrors.conductivite} />
            </div>
          </div>

          {/* Geo fields */}
          <div className="bg-white rounded-xl p-4">
            <h2 className="text-sm font-semibold text-gray-700 mb-3">Géolocalisation</h2>
            <div className="grid grid-cols-2 gap-4">
              <Field name="latitude" label="Latitude" placeholder="ex: -18.91" value={form.latitude} onChange={handleChange} error={fieldErrors.latitude} />
              <Field name="longitude" label="Longitude" placeholder="ex: 47.53" value={form.longitude} onChange={handleChange} error={fieldErrors.longitude} />
              <Field name="altitude" label="Altitude (m)" placeholder="ex: 1200" value={form.altitude} onChange={handleChange} error={fieldErrors.altitude} />
            </div>
          </div>

          {/* Soil fields */}
          <div className="bg-white rounded-xl p-4">
            <h2 className="text-sm font-semibold text-gray-700 mb-3">Sol</h2>
            <div className="grid grid-cols-2 gap-4">
              <Field name="soc" label="SOC (%)" placeholder="ex: 1.5" value={form.soc} onChange={handleChange} error={fieldErrors.soc} />
              <Field name="clay" label="Argile (%)" placeholder="ex: 30" value={form.clay} onChange={handleChange} error={fieldErrors.clay} />
              <Field name="nitrogen" label="Azote (%)" placeholder="ex: 0.15" value={form.nitrogen} onChange={handleChange} error={fieldErrors.nitrogen} />
              <Field name="cec" label="CEC (cmol/kg)" placeholder="ex: 20" value={form.cec} onChange={handleChange} error={fieldErrors.cec} />
            </div>
          </div>

          {/* Predict button */}
          <button
            onClick={handlePredict}
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#3dba9c] text-white font-semibold text-sm tracking-wide transition-colors hover:bg-[#32a688] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <FlaskConical className="w-4 h-4" />
            {loading ? "Analyse en cours…" : "Prédire"}
          </button>
        </div>

        {/* ── Right panel ── */}
        <div className="lg:w-1/2 flex flex-col gap-4 min-h-0">

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl p-4 shrink-0">
              {error}
            </div>
          )}

          <div className="bg-white rounded-xl p-6 flex flex-col gap-4 flex-1 overflow-y-auto">
            <div className="flex items-center justify-between shrink-0">
              <h2 className="text-sm font-semibold text-gray-700">Résultats</h2>
              {result?.region_detectee && (
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
                  Région : {result.region_detectee}
                </span>
              )}
            </div>

            {result?.top3_predictions && result.top3_predictions.length > 0 ? (
              result.top3_predictions.map((r, index) => (
                <ResultCapteur
                  key={index}
                  name={r.crop}
                  percentage={r.confidence * 100}
                  suggestion={r.suggestions ?? ""}
                  colorValue={r.confidence > 0.9 ? "#06AB00" : r.confidence < 0.6 ? "#FF6651" : "#FFBD44"}
                />
              ))
            ) : (
              <p className="text-gray-400 text-sm text-center my-auto">
                {loading ? "Analyse en cours…" : "Aucun résultat pour le moment"}
              </p>
            )}
          </div>

          {result?.station_message && (
            <div className="bg-blue-50 border border-blue-100 text-blue-600 text-xs rounded-xl p-3 shrink-0">
              {result.station_message}
            </div>
          )}

          <button
            onClick={handleSave}
            disabled={!result || saving || saved}
            className="w-full py-3 rounded-xl font-semibold text-sm tracking-wide transition-colors flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed bg-gray-900 text-white hover:bg-gray-700 shrink-0"
          >
            <Save className="w-4 h-4" />
            {saved ? "Sauvegardé ✓" : saving ? "Sauvegarde…" : "Sauvegarder en base"}
          </button>
        </div>
      </div>
    </div>
  )
}