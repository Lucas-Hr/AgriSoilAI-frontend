"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
   const res = await fetch('https://agrisoilai-backend.onrender.com/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });
    setLoading(true);
    const data = await res.json();
    if (data.token) {
      localStorage.setItem("token", data.token);
      router.push("/dashboard");
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f0f2f5] px-4 py-10 font-sans">
      <div className="flex flex-col md:flex-row w-full max-w-3xl rounded-2xl overflow-hidden shadow-xl">

        {/* ── Left panel ── */}
        <div className="flex flex-col items-center justify-center gap-6 w-full md:w-[340px] px-8 py-10 md:py-12 bg-gradient-to-br from-[#3dc9b0] via-[#52d48a] to-[#a8e85a] rounded-t-2xl md:rounded-t-none md:rounded-l-2xl">
          <span className="text-white text-2xl font-bold tracking-tight">
            AgrisolAI
          </span>
        </div>

        {/* ── Right panel ── */}
        <div className="flex items-center justify-center w-full md:w-[400px] bg-[#f7f8fa] px-8 py-10 md:py-12 rounded-b-2xl md:rounded-b-none md:rounded-r-2xl">
          <div className="w-full">
            <div className="flex justify-center gap-4">
              <Image width={100} height={100} alt="logoISPM" src='/ISPM.jpg' className="rounded-full w-[50px] h-[50px]"/>
              <h1 className="text-[1.7rem] font-semibold text-gray-900 text-center mb-8">
                Connectez-vous
              </h1>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {/* Email */}
              <div className="mb-5">
                <label htmlFor="email" className="block text-sm text-gray-500 mb-1.5">
                  Adresse électronique
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#dde1e7] bg-white text-gray-900 text-sm outline-none transition-colors duration-200 focus:border-[#3dba9c] focus:ring-2 focus:ring-[#3dba9c]/20"
                />
              </div>

              {/* Password */}
              <div className="mb-2">
                <label htmlFor="password" className="block text-sm text-gray-500 mb-1.5">
                  Mot de passe
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#dde1e7] bg-white text-gray-900 text-sm outline-none transition-colors duration-200 focus:border-[#3dba9c] focus:ring-2 focus:ring-[#3dba9c]/20"
                />
              </div>

              {/* Forgot password */}
              <div className="flex justify-end mt-1 mb-6">
                <a href="/forgot-password" className="text-[0.82rem] text-gray-500 hover:text-[#3dba9c] transition-colors duration-200">
                  Mot de passe oublié?
                </a>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg bg-[#3dba9c] text-white font-semibold text-sm tracking-wide transition-colors duration-200 hover:bg-[#32a688] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Connexion…" : "Se connecter"}
              </button>
            </form>

            {/* Register link */}
            <div className="flex justify-center mt-4 mb-6">
              <span className="text-[0.82rem] text-gray-500">Vous avez déjà un compte?</span>
              <a href="/register" className="text-[0.82rem] ms-2 text-[#3dba9c] transition-colors duration-200">
                S'inscrire
              </a>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
