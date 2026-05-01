"use client";
import { useState } from "react";

export default function Home() {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [monto, setMonto] = useState("");

  const enviarWhatsApp = () => {
    const mensaje =
      `Hola, soy ${nombre}. Estoy interesado en financiar un proyecto.%0A` +
      `WhatsApp: ${telefono}%0A` +
      `Monto requerido: ${monto}`;

    window.open(
      `https://wa.me/573186587575?text=${mensaje}`,
      "_blank"
    );
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black text-white">

      <header className="px-6 py-10 border-b border-yellow-500/20">
        <nav className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl md:text-5xl font-bold tracking-widest text-yellow-400">
            ASOC INGENIEROS
          </h1>

          <a
            href="https://wa.me/573186587575"
            target="_blank"
            className="bg-green-500 text-black px-5 py-3 rounded-xl font-bold hover:scale-105 transition"
          >
            WhatsApp
          </a>
        </nav>
      </header>

      <section className="px-6 py-20 text-center max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-bold leading-tight">
          Financiamos <span className="text-yellow-400">Proyectos Reales</span>
        </h2>

        <p className="mt-6 text-zinc-300 text-xl max-w-3xl mx-auto">
          Somos un grupo de ingenieros especializados en soluciones financieras,
          evaluación estratégica y crecimiento empresarial.
        </p>
      </section>

      <section className="px-6 py-10 max-w-6xl mx-auto grid md:grid-cols-3 gap-6">

        <article className="bg-zinc-900 rounded-2xl p-8 hover:-translate-y-2 transition shadow-xl">
          <h3 className="text-2xl font-bold text-yellow-400">
            Confianza
          </h3>
          <p className="mt-3 text-zinc-400">
            Procesos serios, claros y profesionales.
          </p>
        </article>

        <article className="bg-zinc-900 rounded-2xl p-8 hover:-translate-y-2 transition shadow-xl">
          <h3 className="text-2xl font-bold text-yellow-400">
            Rapidez
          </h3>
          <p className="mt-3 text-zinc-400">
            Evaluación ágil y acompañamiento directo.
          </p>
        </article>

        <article className="bg-zinc-900 rounded-2xl p-8 hover:-translate-y-2 transition shadow-xl">
          <h3 className="text-2xl font-bold text-yellow-400">
            Crecimiento
          </h3>
          <p className="mt-3 text-zinc-400">
            Impulsamos negocios con visión.
          </p>
        </article>

      </section>

      <section className="px-6 py-20">
        <form className="max-w-3xl mx-auto bg-zinc-900 rounded-3xl p-10 grid gap-5 shadow-2xl">

          <h3 className="text-4xl font-bold text-center text-yellow-400">
            Solicita Financiación
          </h3>

          <input
            type="text"
            placeholder="Nombre completo"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="p-4 rounded-xl bg-zinc-800 outline-none"
          />

          <input
            type="text"
            placeholder="Número de WhatsApp"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            className="p-4 rounded-xl bg-zinc-800 outline-none"
          />

          <input
            type="text"
            placeholder="Monto requerido"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            className="p-4 rounded-xl bg-zinc-800 outline-none"
          />

          <input
            type="file"
            accept=".pdf"
            className="p-4 rounded-xl bg-zinc-800"
          />

          <button
            type="button"
            onClick={enviarWhatsApp}
            className="bg-yellow-400 text-black font-bold p-4 rounded-xl hover:scale-105 transition"
          >
            Enviar Solicitud
          </button>

        </form>
      </section>

      <footer className="text-center py-10 border-t border-yellow-500/20 text-zinc-500">
        © 2026 ASOC Ingenieros | Ingeniería financiera premium
      </footer>

    </main>
  );
}