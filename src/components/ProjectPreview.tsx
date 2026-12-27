import { Project } from "../types";
import {
  Store,
  MapPin,
  Stethoscope,
  Bus,
  BarChart3,
  CheckCircle2,
  Clock,
  Search,
  Video,
  Package,
  Activity,
} from "lucide-react";

interface ProjectPreviewProps {
  project: Project;
}

export default function ProjectPreview({ project }: ProjectPreviewProps) {
  const renderWindowChrome = (path: string, statusLabel: string) => (
    <div className="h-9 bg-[#101829] px-4 flex items-center justify-between border-b border-white/[0.07]">
      <div className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        <span className="ml-2.5 text-[11px] font-mono text-slate-400 truncate max-w-[180px] sm:max-w-[230px]">
          {path}
        </span>
      </div>
      <span className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-400/25 shrink-0">
        {statusLabel}
      </span>
    </div>
  );

  switch (project.id) {
    case "mercados":
      return (
        <div className="rounded-2xl bg-[#0D1321] border border-white/10 overflow-hidden shadow-2xl">
          {renderWindowChrome("app.mercados.gob.pe / recaudacion", "EN LÍNEA")}
          <div className="p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/40 text-blue-400 flex items-center justify-center">
                  <Store className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-semibold text-xs text-white">Recaudación y Padrón</p>
                  <p className="text-[11px] text-slate-400">Mercado Central · Sectores A-D</p>
                </div>
              </div>
              <span className="text-[11px] font-mono font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-500/25 rounded-full px-2.5 py-0.5">
                93.5% al día
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-xl bg-[#121B2E] border border-white/[0.07] p-2.5">
                <span className="block text-[10px] text-slate-400">Recaudado hoy</span>
                <span className="font-display font-bold text-sm sm:text-base text-white">S/ 14,820</span>
              </div>
              <div className="rounded-xl bg-[#121B2E] border border-white/[0.07] p-2.5">
                <span className="block text-[10px] text-slate-400">Puestos activos</span>
                <span className="font-display font-bold text-sm sm:text-base text-blue-400">318 / 340</span>
              </div>
              <div className="rounded-xl bg-[#121B2E] border border-white/[0.07] p-2.5">
                <span className="block text-[10px] text-slate-400">Recibos emit.</span>
                <span className="font-display font-bold text-sm sm:text-base text-emerald-400">294</span>
              </div>
            </div>

            <div className="rounded-xl bg-[#11192B] border border-white/[0.07] divide-y divide-white/[0.06] text-xs">
              {[
                { puesto: "Puesto A-12", giro: "Abarrotes", monto: "S/ 120.00", estado: "Pagado", ok: true },
                { puesto: "Puesto B-04", giro: "Carnes", monto: "S/ 180.00", estado: "Pendiente", ok: false },
                { puesto: "Puesto C-19", giro: "Frutas", monto: "S/ 95.00", estado: "Pagado", ok: true },
              ].map((row) => (
                <div key={row.puesto} className="px-3 py-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono font-semibold text-white">{row.puesto}</span>
                    <span className="text-slate-400 truncate">{row.giro}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-slate-300">{row.monto}</span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        row.ok
                          ? "bg-emerald-500/15 text-emerald-300"
                          : "bg-amber-500/15 text-amber-300"
                      }`}
                    >
                      {row.estado}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "cementerios":
      return (
        <div className="rounded-2xl bg-[#0D1321] border border-white/10 overflow-hidden shadow-2xl">
          {renderWindowChrome("catastro.cementerio.pe / pabellones", "CATASTRO")}
          <div className="p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/40 text-blue-400 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-semibold text-xs text-white">Mapa de Pabellones y Nichos</p>
                  <p className="text-[11px] text-slate-400">Pabellón San Pedro · Niveles 1-4</p>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-white/[0.05] border border-white/10 px-3 py-1 text-[11px] text-slate-400">
                <Search className="w-3 h-3 text-blue-400" />
                <span>Buscar titular...</span>
              </div>
            </div>

            <div className="rounded-xl bg-[#11192B] border border-white/[0.07] p-3 space-y-2.5">
              <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
                <span>BLOQUE B · FILAS A-C</span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-blue-500" /> Ocupado
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" /> Libre
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-amber-400" /> Res.
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-8 gap-1.5">
                {[
                  "occ", "occ", "occ", "res", "occ", "free", "occ", "occ",
                  "occ", "free", "occ", "occ", "sel", "occ", "free", "occ",
                  "occ", "occ", "res", "occ", "occ", "occ", "free", "free",
                ].map((state, idx) => (
                  <div
                    key={idx}
                    className={`h-6 rounded-md text-[10px] font-mono flex items-center justify-center font-semibold border ${
                      state === "sel"
                        ? "bg-blue-600 text-white border-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.6)]"
                        : state === "occ"
                        ? "bg-blue-500/15 text-blue-300 border-blue-500/25"
                        : state === "res"
                        ? "bg-amber-500/15 text-amber-300 border-amber-500/25"
                        : "bg-emerald-500/15 text-emerald-300 border-emerald-500/25"
                    }`}
                  >
                    B{idx + 1}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-blue-500/10 border border-blue-400/25 p-3 flex items-center justify-between gap-3 text-xs">
              <div>
                <p className="font-semibold text-white">Nicho B-13 · Nivel 2</p>
                <p className="text-[11px] text-slate-300">Acta N.° 2024-0891 · Constancia digital lista</p>
              </div>
              <span className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 shrink-0">
                Al día
              </span>
            </div>
          </div>
        </div>
      );

    case "citas_medicas":
      return (
        <div className="rounded-2xl bg-[#0D1321] border border-white/10 overflow-hidden shadow-2xl">
          {renderWindowChrome("clinica.salud.pe / agenda-hce", "HCE ACTIVA")}
          <div className="p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-400/35 text-cyan-300 flex items-center justify-center">
                  <Stethoscope className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-semibold text-xs text-white">Agenda Médica e HCE</p>
                  <p className="text-[11px] text-slate-400">24 citas hoy · 4 especialidades</p>
                </div>
              </div>
              <span className="text-[11px] font-medium text-cyan-300 bg-cyan-500/15 border border-cyan-400/25 rounded-full px-2.5 py-0.5 inline-flex items-center gap-1">
                <Video className="w-3 h-3" /> Telemedicina
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 text-[11px]">
              <span className="px-3 py-1 rounded-full bg-blue-600 text-white font-medium">Cardiología</span>
              <span className="px-3 py-1 rounded-full bg-white/[0.05] text-slate-300 border border-white/10">Medicina Gen.</span>
              <span className="px-3 py-1 rounded-full bg-white/[0.05] text-slate-300 border border-white/10">Pediatría</span>
            </div>

            <div className="space-y-2 text-xs">
              {[
                { hora: "09:00", paciente: "M. Quispe · Control EKG", modo: "Presencial", badge: "Atendido", done: true },
                { hora: "09:30", paciente: "R. Paredes · Evaluación", modo: "Teleconsulta", badge: "En curso", done: false },
                { hora: "10:15", paciente: "L. Castillo · Resultados", modo: "Recordatorio WA", badge: "Confirmada", done: true },
              ].map((slot) => (
                <div
                  key={slot.hora}
                  className="rounded-xl bg-[#11192B] border border-white/[0.07] px-3 py-2 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-[11px] font-mono font-semibold text-blue-300 bg-blue-500/15 border border-blue-400/20 rounded-lg px-2 py-0.5 shrink-0">
                      {slot.hora}
                    </span>
                    <div className="min-w-0">
                      <p className="font-medium text-white truncate">{slot.paciente}</p>
                      <p className="text-[10px] text-slate-400">{slot.modo}</p>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full shrink-0 inline-flex items-center gap-1 ${
                      slot.done ? "bg-emerald-500/15 text-emerald-300" : "bg-blue-500/15 text-blue-300"
                    }`}
                  >
                    {slot.done ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                    {slot.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "transporte":
      return (
        <div className="rounded-2xl bg-[#0D1321] border border-white/10 overflow-hidden shadow-2xl">
          {renderWindowChrome("flota.logistica.pe / rutas-pasajes", "GPS ACTIVO")}
          <div className="p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/40 text-blue-400 flex items-center justify-center">
                  <Bus className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-semibold text-xs text-white">Control de Flota y Pasajes</p>
                  <p className="text-[11px] text-slate-400">Ruta Lima → Trujillo · Unidad #14</p>
                </div>
              </div>
              <span className="text-[11px] font-mono font-semibold text-blue-300 bg-blue-500/15 border border-blue-400/25 rounded-full px-2.5 py-0.5">
                82% ocup.
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#11192B] border border-white/[0.07] p-3 space-y-2">
                <span className="text-[10px] font-mono text-slate-400 block uppercase">Asientos (Piso 1)</span>
                <div className="grid grid-cols-4 gap-1.5">
                  {["01", "02", "03", "04", "05", "06", "07", "08"].map((seat, idx) => {
                    const isFree = idx === 2 || idx === 6;
                    const isPicked = idx === 5;
                    return (
                      <div
                        key={seat}
                        className={`py-1.5 rounded-lg text-center font-mono text-[11px] font-semibold border ${
                          isPicked
                            ? "bg-blue-600 text-white border-blue-400"
                            : isFree
                            ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/25"
                            : "bg-white/[0.04] text-slate-500 border-white/[0.06]"
                        }`}
                      >
                        {seat}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl bg-[#11192B] border border-white/[0.07] p-3 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex justify-between text-[10px] text-slate-400 mb-1.5">
                    <span>Progreso GPS</span>
                    <span className="text-blue-400 font-mono font-semibold">Km 310 / 560</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className="w-[56%] h-full rounded-full bg-blue-500" />
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2.5 border-t border-white/[0.07] text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-slate-300 font-medium">
                    <Package className="w-3.5 h-3.5 text-blue-400" /> 42 encomiendas
                  </span>
                  <span className="text-emerald-400 font-mono font-semibold">ETA 15:40</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="rounded-2xl bg-[#0D1321] border border-white/10 overflow-hidden shadow-2xl">
          {renderWindowChrome("analytics.empresa.pe / resumen", "SLA 99.9%")}
          <div className="p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/40 text-blue-400 flex items-center justify-center">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-semibold text-xs text-white">Analítica y Arquitectura a Medida</p>
                  <p className="text-[11px] text-slate-400">Integración APIs RENIEC / SUNAT</p>
                </div>
              </div>
              <span className="text-[11px] font-medium text-blue-300 bg-blue-500/15 border border-blue-400/25 rounded-full px-2.5 py-0.5 inline-flex items-center gap-1">
                <Activity className="w-3 h-3" /> En vivo
              </span>
            </div>

            <div className="rounded-xl bg-[#11192B] border border-white/[0.07] p-3.5 space-y-2">
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>Eficiencia operativa mensual</span>
                <span className="text-emerald-400 font-mono font-semibold">+38.4% YoY</span>
              </div>
              <div className="h-24 flex items-end justify-between gap-2 pt-2">
                {[38, 46, 52, 60, 58, 74, 82, 94].map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div
                      className={`w-full rounded-t-md ${
                        i >= 6 ? "bg-blue-500 shadow-[0_0_14px_rgba(59,130,246,0.45)]" : "bg-white/15"
                      }`}
                      style={{ height: `${val}%` }}
                    />
                    <span className="text-[9px] font-mono text-slate-500">M{i + 1}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[11px]">
              <div className="rounded-xl bg-[#11192B] border border-white/[0.07] p-2 text-center">
                <span className="block text-emerald-400 font-mono font-semibold">SUNAT</span>
                <span className="text-[10px] text-slate-400">Conectado</span>
              </div>
              <div className="rounded-xl bg-[#11192B] border border-white/[0.07] p-2 text-center">
                <span className="block text-blue-400 font-mono font-semibold">RENIEC</span>
                <span className="text-[10px] text-slate-400">Validado</span>
              </div>
              <div className="rounded-xl bg-[#11192B] border border-white/[0.07] p-2 text-center">
                <span className="block text-slate-200 font-mono font-semibold">Docker</span>
                <span className="text-[10px] text-slate-400">Despliegue CI</span>
              </div>
            </div>
          </div>
        </div>
      );
  }
}
