'use client'
import { useState } from "react"
import { Cpu, Save, FlaskConical } from "lucide-react"
import ResultCapteur from "@/components/ResultCapteur"
<<<<<<< HEAD
// import { useRouter } from "next/router"
=======
>>>>>>> c3ca70a22779742d08e33f007376bf30dbf4607a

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

export default function PredictionPage() {
  const [form, setForm] = useState(defaultForm)
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)
<<<<<<< HEAD
  // const router = useRouter()
=======
>>>>>>> c3ca70a22779742d08e33f007376bf30dbf4607a

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handlePredict = async () => {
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
        console.log("Résultat de la prédiction : ", data);
        setResult(data)
      }
    } catch (err) {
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

    // ✅ Backend reads pred.get("crop") or pred.get("nom")
    // ✅ Backend reads pred.get("confidence") or pred.get("score")
    // ✅ score × 100 as requested
    top3_predictions: result.top3_predictions.map((pred) => ({
      nom: pred.crop,
      score: (pred.confidence * 100).toPrecision(3),
    })),
  }

  console.log("Saving payload:", JSON.stringify(payload, null, 2))

  try {
    const res = await fetch('https://agrisoilai-backend.onrender.com/api/mesures/from-prediction', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })

    const raw = await res.text()
    console.log("Save response:", raw)

    if (res.ok) {
<<<<<<< HEAD
      setSaved(true)
=======
      setSaved(true);
>>>>>>> c3ca70a22779742d08e33f007376bf30dbf4607a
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
  } catch (err) {
    setError("Erreur réseau lors de la sauvegarde.")
  } finally {
    setSaving(false)
  }
}

  // Field groups for clean layout
  const sensorFields = [
    { name: "temperature", label: "Température (°C)", placeholder: "ex: 25.5" },
    { name: "humidite", label: "Humidité (%)", placeholder: "ex: 60" },
    { name: "ph", label: "pH", placeholder: "ex: 6.5" },
    { name: "luminosite", label: "Luminosité (Lux)", placeholder: "ex: 500" },
    { name: "conductivite", label: "Conductivité (mS/cm)", placeholder: "ex: 1.2" },
    { name: "altitude", label: "Altitude (m)", placeholder: "ex: 1200" },
  ]

  const geoFields = [
    { name: "latitude", label: "Latitude", placeholder: "ex: -18.91" },
    { name: "longitude", label: "Longitude", placeholder: "ex: 47.53" },
  ]

  const soilFields = [
    { name: "soc", label: "SOC (%)", placeholder: "ex: 1.5" },
    { name: "clay", label: "Argile (%)", placeholder: "ex: 30" },
    { name: "nitrogen", label: "Azote (%)", placeholder: "ex: 0.15" },
    { name: "cec", label: "CEC (cmol/kg)", placeholder: "ex: 20" },
  ]

  return (
    <div className="p-8 min-h-screen">
      <div className="flex items-center gap-4 mb-6">
        <Cpu className="w-6 h-6" />
        <h1 className="text-xl">Prédiction de culture</h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">

        {/* ── Form panel ── */}
        <div className="lg:w-1/2 flex flex-col gap-6">

          {/* Station */}
          <div className="bg-white rounded-xl p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Nom de la station</h2>
            <input
              name="station_nom"
              value={form.station_nom}
              onChange={handleChange}
              placeholder="ex: Station Merimanjaka"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#dde1e7] bg-gray-50 text-gray-900 text-sm outline-none transition-colors focus:border-[#3dba9c] focus:ring-2 focus:ring-[#3dba9c]/20"
            />
            <p className="text-xs text-gray-400 mt-1">Doit commencer par "Station"</p>
          </div>

          {/* Sensor fields */}
          <div className="bg-white rounded-xl p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Mesures des capteurs</h2>
            <div className="grid grid-cols-2 gap-4">
              {sensorFields.map((f) => (
                <div key={f.name}>
                  <label className="block text-xs text-gray-500 mb-1">{f.label}</label>
                  <input
                    name={f.name}
                    value={form[f.name as keyof typeof form]}
                    onChange={handleChange}
                    placeholder={f.placeholder}
                    type="number"
                    step="any"
                    className="w-full px-3 py-2 rounded-lg border border-[#dde1e7] bg-gray-50 text-gray-900 text-sm outline-none transition-colors focus:border-[#3dba9c] focus:ring-2 focus:ring-[#3dba9c]/20"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Geo + Soil fields */}
          <div className="bg-white rounded-xl p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Géolocalisation & Sol</h2>
            <div className="grid grid-cols-2 gap-4">
              {[...geoFields, ...soilFields].map((f) => (
                <div key={f.name}>
                  <label className="block text-xs text-gray-500 mb-1">{f.label}</label>
                  <input
                    name={f.name}
                    value={form[f.name as keyof typeof form]}
                    onChange={handleChange}
                    placeholder={f.placeholder}
                    type="number"
                    step="any"
                    className="w-full px-3 py-2 rounded-lg border border-[#dde1e7] bg-gray-50 text-gray-900 text-sm outline-none transition-colors focus:border-[#3dba9c] focus:ring-2 focus:ring-[#3dba9c]/20"
                  />
                </div>
              ))}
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

        {/* ── Results panel ── */}
        <div className="lg:w-1/2 flex flex-col gap-4">

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl p-4">
              {error}
            </div>
          )}

          {/* Results */}
          <div className="bg-white rounded-xl p-6 flex flex-col gap-4 min-h-[200px]">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-700">Résultats</h2>
              {result?.region_detectee && (
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
                  Région : {result.region_detectee}
                </span>
              )}
            </div>

            {result?.top3_predictions && result.top3_predictions.length > 0 ? (
              result.top3_predictions.map((r,index) => (
                <ResultCapteur
                  key={index}
                  name={r.crop}
                  percentage={r.confidence*100}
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

          {/* Station info */}
          {result?.station_message && (
            <div className="bg-blue-50 border border-blue-100 text-blue-600 text-xs rounded-xl p-3">
              {result.station_message}
            </div>
          )}

          {/* Save button */}
          <button
            onClick={handleSave}
            disabled={!result || saving || saved}
            className="w-full py-3 rounded-xl font-semibold text-sm tracking-wide transition-colors flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed bg-gray-900 text-white hover:bg-gray-700"
          >
            <Save className="w-4 h-4" />
            {saved ? "Sauvegardé ✓" : saving ? "Sauvegarde…" : "Sauvegarder en base"}
          </button>
        </div>
      </div>
    </div>
  )
}
