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
  const renderWindowBar = (path: string, statusLabel: string) => (
    <div className="h-9 bg-slate-900 text-slate-200 px-3.5 flex items-center justify-between border-b border-slate-800">
      <div className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />
        <span className="ml-2 font-mono text-[10px] text-slate-300 tracking-wide truncate max-w-[180px] sm:max-w-[240px]">
          {path}
        </span>
      </div>
      <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 bg-slate-800 text-emerald-400 border border-slate-700 shrink-0">
        {statusLabel}
      </span>
    </div>
  );

  switch (project.id) {
    case "mercados":
      return (
        <div className="bg-white border border-slate-200 shadow-lg overflow-hidden corner-brackets">
          {renderWindowBar("app.mercados.gob.pe / recaudacion", "EN LÍNEA")}
          <div className="p-4 sm:p-5 bg-slate-50 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-blue-600 text-white">
                  <Store className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-bold text-xs uppercase text-slate-900">
                    Panel de Recaudación y Padrón
                  </p>
                  <p className="font-mono text-[10px] text-slate-500">Mercado Central · Sector A-D</p>
                </div>
              </div>
              <span className="font-mono text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5">
                93.5% AL DÍA
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="bg-white border border-slate-200 p-2.5">
                <span className="block font-mono text-[9px] text-slate-500 uppercase">Recaudado Hoy</span>
                <span className="font-display font-bold text-sm sm:text-base text-slate-900">S/ 14,820</span>
              </div>
              <div className="bg-white border border-slate-200 p-2.5">
                <span className="block font-mono text-[9px] text-slate-500 uppercase">Puestos Activos</span>
                <span className="font-display font-bold text-sm sm:text-base text-blue-700">318 / 340</span>
              </div>
              <div className="bg-white border border-slate-200 p-2.5">
                <span className="block font-mono text-[9px] text-slate-500 uppercase">Recibos Emit.</span>
                <span className="font-display font-bold text-sm sm:text-base text-emerald-700">294</span>
              </div>
            </div>

            <div className="bg-white border border-slate-200 divide-y divide-slate-100 text-[11px]">
              {[
                { puesto: "Puesto A-12", giro: "Abarrotes", monto: "S/ 120.00", estado: "Pagado", ok: true },
                { puesto: "Puesto B-04", giro: "Carnes", monto: "S/ 180.00", estado: "Pendiente", ok: false },
                { puesto: "Puesto C-19", giro: "Frutas y Verd.", monto: "S/ 95.00", estado: "Pagado", ok: true },
              ].map((row) => (
                <div key={row.puesto} className="px-3 py-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono font-bold text-slate-800">{row.puesto}</span>
                    <span className="text-slate-500 truncate">{row.giro}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono font-semibold text-slate-700">{row.monto}</span>
                    <span
                      className={`font-mono text-[9px] uppercase font-bold px-1.5 py-0.5 border ${
                        row.ok
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-amber-50 text-amber-800 border-amber-200"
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
        <div className="bg-white border border-slate-200 shadow-lg overflow-hidden corner-brackets">
          {renderWindowBar("catastro.cementerio.pe / pabellones", "REGISTRO")}
          <div className="p-4 sm:p-5 bg-slate-50 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-indigo-600 text-white">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-bold text-xs uppercase text-slate-900">
                    Mapa de Pabellones y Nichos
                  </p>
                  <p className="font-mono text-[10px] text-slate-500">Pabellón San Pedro · Niveles 1-4</p>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 bg-white border border-slate-200 px-2.5 py-1 text-[10px] text-slate-500 font-mono">
                <Search className="w-3 h-3 text-indigo-600" />
                <span>Buscar titular / acta...</span>
              </div>
            </div>

            {/* Visual Niche Grid */}
            <div className="bg-white border border-slate-200 p-3 space-y-2">
              <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                <span>BLOQUE B · FILAS A-C</span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 bg-indigo-600 inline-block" /> Ocupado
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 bg-emerald-500 inline-block" /> Libre
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 bg-amber-400 inline-block" /> Reservado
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
                    className={`h-6 text-[9px] font-mono flex items-center justify-center font-bold border ${
                      state === "sel"
                        ? "bg-indigo-600 text-white border-indigo-700 ring-2 ring-indigo-300"
                        : state === "occ"
                        ? "bg-indigo-100 text-indigo-800 border-indigo-200"
                        : state === "res"
                        ? "bg-amber-100 text-amber-800 border-amber-200"
                        : "bg-emerald-50 text-emerald-700 border-emerald-200"
                    }`}
                  >
                    B{idx + 1}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border-l-4 border-indigo-600 border-y border-r border-slate-200 p-3 flex items-center justify-between gap-3 text-[11px]">
              <div>
                <p className="font-mono text-[10px] font-bold text-indigo-700 uppercase">
                  Nicho Seleccionado: B-13 · Nivel 2
                </p>
                <p className="text-slate-600 font-medium">Acta N.° 2024-0891 · Constancia Digital Lista</p>
              </div>
              <span className="font-mono text-[9px] font-bold uppercase px-2 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                Al día
              </span>
            </div>
          </div>
        </div>
      );

    case "citas_medicas":
      return (
        <div className="bg-white border border-slate-200 shadow-lg overflow-hidden corner-brackets">
          {renderWindowBar("clinica.salud.pe / agenda-hce", "HCE + CITA")}
          <div className="p-4 sm:p-5 bg-slate-50 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-teal-600 text-white">
                  <Stethoscope className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-bold text-xs uppercase text-slate-900">
                    Agenda Médica e Historia Clínica
                  </p>
                  <p className="font-mono text-[10px] text-slate-500">24 citas programadas · 4 especialidades</p>
                </div>
              </div>
              <span className="font-mono text-[10px] font-bold text-teal-700 bg-teal-50 border border-teal-200 px-2 py-0.5 inline-flex items-center gap-1">
                <Video className="w-3 h-3" /> WebRTC
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
              <span className="px-2 py-1 bg-teal-600 text-white font-bold">Cardiología</span>
              <span className="px-2 py-1 bg-white border border-slate-200 text-slate-600 font-semibold">Medicina Gen.</span>
              <span className="px-2 py-1 bg-white border border-slate-200 text-slate-600 font-semibold">Pediatría</span>
              <span className="px-2 py-1 bg-white border border-slate-200 text-slate-600 font-semibold">Laboratorio</span>
            </div>

            <div className="space-y-2 text-[11px]">
              {[
                { hora: "09:00", paciente: "M. Quispe · Control EKG", modo: "Presencial", badge: "Atendido", done: true },
                { hora: "09:30", paciente: "R. Paredes · Evaluación", modo: "Teleconsulta", badge: "En curso", done: false },
                { hora: "10:15", paciente: "L. Castillo · Resultados", modo: "WhatsApp OK", badge: "Confirmada", done: true },
              ].map((slot) => (
                <div
                  key={slot.hora}
                  className="bg-white border border-slate-200 px-3 py-2 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono font-bold text-teal-700 bg-teal-50 border border-teal-100 px-1.5 py-0.5 shrink-0">
                      {slot.hora}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-800 truncate">{slot.paciente}</p>
                      <p className="font-mono text-[9px] text-slate-500">{slot.modo}</p>
                    </div>
                  </div>
                  <span
                    className={`font-mono text-[9px] uppercase font-bold px-2 py-0.5 border shrink-0 inline-flex items-center gap-1 ${
                      slot.done
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-teal-50 text-teal-800 border-teal-200"
                    }`}
                  >
                    {slot.done ? <CheckCircle2 className="w-2.5 h-2.5" /> : <Clock className="w-2.5 h-2.5" />}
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
        <div className="bg-white border border-slate-200 shadow-lg overflow-hidden corner-brackets">
          {renderWindowBar("flota.logistica.pe / rutas-pasajes", "GPS ACTIVO")}
          <div className="p-4 sm:p-5 bg-slate-50 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-amber-600 text-white">
                  <Bus className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-bold text-xs uppercase text-slate-900">
                    Control de Flota, Pasajes y Encomiendas
                  </p>
                  <p className="font-mono text-[10px] text-slate-500">Ruta Lima → Trujillo · Unidad #14</p>
                </div>
              </div>
              <span className="font-mono text-[10px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5">
                82% OCUP.
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Mini Seat Picker */}
              <div className="bg-white border border-slate-200 p-3 space-y-2">
                <span className="font-mono text-[9px] uppercase font-bold text-slate-500 block">
                  Distribución de Asientos (Piso 1)
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {["01", "02", "03", "04", "05", "06", "07", "08"].map((seat, idx) => {
                    const isFree = idx === 2 || idx === 6;
                    const isPicked = idx === 5;
                    return (
                      <div
                        key={seat}
                        className={`py-1 text-center font-mono text-[10px] font-bold border ${
                          isPicked
                            ? "bg-amber-600 text-white border-amber-700"
                            : isFree
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-slate-100 text-slate-500 border-slate-200"
                        }`}
                      >
                        {seat}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Telemetry & Parcels */}
              <div className="bg-white border border-slate-200 p-3 flex flex-col justify-between space-y-2.5">
                <div>
                  <div className="flex justify-between font-mono text-[9px] text-slate-500 uppercase mb-1">
                    <span>Progreso Ruta GPS</span>
                    <span className="text-amber-700 font-bold">Km 310 / 560</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200">
                    <div className="w-[56%] h-full bg-amber-500" />
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[10px] font-mono">
                  <span className="inline-flex items-center gap-1 text-slate-700 font-bold">
                    <Package className="w-3.5 h-3.5 text-amber-600" /> 42 Encomiendas
                  </span>
                  <span className="text-emerald-700 font-bold">ETA 15:40</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="bg-white border border-slate-200 shadow-lg overflow-hidden corner-brackets">
          {renderWindowBar("enterprise.core / analytics-api", "SLA 99.98%")}
          <div className="p-4 sm:p-5 bg-slate-50 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-slate-900 text-white">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-display font-bold text-xs uppercase text-slate-900">
                    Arquitectura a Medida y BI Ejecutivo
                  </p>
                  <p className="font-mono text-[10px] text-slate-500">Microservicios Docker · APIs RENIEC/SUNAT</p>
                </div>
              </div>
              <span className="font-mono text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 inline-flex items-center gap-1">
                <Activity className="w-3 h-3" /> REALTIME
              </span>
            </div>

            {/* Clean Bar Chart Visualization */}
            <div className="bg-white border border-slate-200 p-3.5 space-y-2">
              <div className="flex justify-between font-mono text-[9px] text-slate-500 uppercase">
                <span>Eficiencia Operativa Mensual</span>
                <span className="text-emerald-700 font-bold">+38.4% YoY</span>
              </div>
              <div className="h-24 flex items-end justify-between gap-2 pt-2">
                {[38, 46, 52, 60, 58, 74, 82, 94].map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div
                      className={`w-full transition-all ${i >= 6 ? "bg-indigo-600" : "bg-slate-300"}`}
                      style={{ height: `${val}%` }}
                    />
                    <span className="font-mono text-[8px] text-slate-400">M{i + 1}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
              <div className="bg-white border border-slate-200 p-2 text-center">
                <span className="block text-emerald-700 font-bold">API SUNAT</span>
                <span className="text-[9px] text-slate-500">Conectado</span>
              </div>
              <div className="bg-white border border-slate-200 p-2 text-center">
                <span className="block text-indigo-700 font-bold">API RENIEC</span>
                <span className="text-[9px] text-slate-500">Validación OK</span>
              </div>
              <div className="bg-white border border-slate-200 p-2 text-center">
                <span className="block text-slate-800 font-bold">Docker CI</span>
                <span className="text-[9px] text-slate-500">Auto-deploy</span>
              </div>
            </div>
          </div>
        </div>
      );
  }
}
