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
    <div className="h-10 bg-slate-50/90 px-4 flex items-center justify-between border-b border-slate-200/70">
      <div className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
        <span className="ml-2.5 text-[11px] font-medium text-slate-500 truncate max-w-[180px] sm:max-w-[240px]">
          {path}
        </span>
      </div>
      <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70 shrink-0">
        {statusLabel}
      </span>
    </div>
  );

  switch (project.id) {
    case "mercados":
      return (
        <div className="rounded-3xl bg-gradient-to-br from-blue-50/80 via-slate-50 to-slate-100/70 p-4 sm:p-6 border border-slate-200/70">
          <div className="rounded-2xl bg-white border border-slate-200/80 preview-frame overflow-hidden">
            {renderWindowChrome("app.mercados.gob.pe / recaudación", "En línea")}
            <div className="p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                    <Store className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-xs text-slate-900">
                      Recaudación y Padrón
                    </p>
                    <p className="text-[11px] text-slate-500">Mercado Central · Sectores A-D</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-blue-700 bg-blue-50 rounded-full px-2.5 py-0.5">
                  93.5% al día
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5">
                  <span className="block text-[10px] text-slate-500">Recaudado hoy</span>
                  <span className="font-display font-bold text-sm sm:text-base text-slate-900">S/ 14,820</span>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5">
                  <span className="block text-[10px] text-slate-500">Puestos activos</span>
                  <span className="font-display font-bold text-sm sm:text-base text-blue-600">318 / 340</span>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5">
                  <span className="block text-[10px] text-slate-500">Recibos emit.</span>
                  <span className="font-display font-bold text-sm sm:text-base text-emerald-600">294</span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200/70 divide-y divide-slate-100 text-xs">
                {[
                  { puesto: "Puesto A-12", giro: "Abarrotes", monto: "S/ 120.00", estado: "Pagado", ok: true },
                  { puesto: "Puesto B-04", giro: "Carnes", monto: "S/ 180.00", estado: "Pendiente", ok: false },
                  { puesto: "Puesto C-19", giro: "Frutas", monto: "S/ 95.00", estado: "Pagado", ok: true },
                ].map((row) => (
                  <div key={row.puesto} className="px-3 py-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-semibold text-slate-800">{row.puesto}</span>
                      <span className="text-slate-500 truncate">{row.giro}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-medium text-slate-700">{row.monto}</span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          row.ok
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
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
        </div>
      );

    case "cementerios":
      return (
        <div className="rounded-3xl bg-gradient-to-br from-indigo-50/80 via-slate-50 to-slate-100/70 p-4 sm:p-6 border border-slate-200/70">
          <div className="rounded-2xl bg-white border border-slate-200/80 preview-frame overflow-hidden">
            {renderWindowChrome("catastro.cementerio.pe / pabellones", "Catastro")}
            <div className="p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-xs text-slate-900">
                      Mapa de Pabellones y Nichos
                    </p>
                    <p className="text-[11px] text-slate-500">Pabellón San Pedro · Niveles 1-4</p>
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-[11px] text-slate-500">
                  <Search className="w-3 h-3 text-slate-400" />
                  <span>Buscar titular...</span>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3 space-y-2.5">
                <div className="flex justify-between items-center text-[10px] text-slate-500 font-medium">
                  <span>Bloque B · Filas A-C</span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-indigo-500" /> Ocupado
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" /> Libre
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-amber-400" /> Reservado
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
                      className={`h-6 rounded-md text-[10px] flex items-center justify-center font-semibold ${
                        state === "sel"
                          ? "bg-indigo-600 text-white shadow-xs ring-2 ring-indigo-200"
                          : state === "occ"
                          ? "bg-indigo-100/80 text-indigo-700"
                          : state === "res"
                          ? "bg-amber-100/80 text-amber-800"
                          : "bg-emerald-50 text-emerald-700 border border-emerald-200/70"
                      }`}
                    >
                      B{idx + 1}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-indigo-50/50 border border-indigo-100 p-3 flex items-center justify-between gap-3 text-xs">
                <div>
                  <p className="font-semibold text-indigo-900">Nicho B-13 · Nivel 2</p>
                  <p className="text-[11px] text-slate-600">Acta N.° 2024-0891 · Constancia digital lista</p>
                </div>
                <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white text-emerald-700 border border-emerald-200/70 shrink-0">
                  Al día
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    case "citas_medicas":
      return (
        <div className="rounded-3xl bg-gradient-to-br from-teal-50/80 via-slate-50 to-slate-100/70 p-4 sm:p-6 border border-slate-200/70">
          <div className="rounded-2xl bg-white border border-slate-200/80 preview-frame overflow-hidden">
            {renderWindowChrome("clinica.salud.pe / agenda-hce", "HCE activa")}
            <div className="p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center">
                    <Stethoscope className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-xs text-slate-900">
                      Agenda Médica e Historia Clínica
                    </p>
                    <p className="text-[11px] text-slate-500">24 citas hoy · 4 especialidades</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 rounded-full px-2.5 py-0.5 inline-flex items-center gap-1">
                  <Video className="w-3 h-3" /> Telemedicina
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 text-[11px]">
                <span className="px-3 py-1 rounded-full bg-teal-600 text-white font-medium">Cardiología</span>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 font-medium">Medicina Gen.</span>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 font-medium">Pediatría</span>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 font-medium">Laboratorio</span>
              </div>

              <div className="space-y-2 text-xs">
                {[
                  { hora: "09:00", paciente: "M. Quispe · Control EKG", modo: "Presencial", badge: "Atendido", done: true },
                  { hora: "09:30", paciente: "R. Paredes · Evaluación", modo: "Teleconsulta", badge: "En curso", done: false },
                  { hora: "10:15", paciente: "L. Castillo · Resultados", modo: "Recordatorio WA", badge: "Confirmada", done: true },
                ].map((slot) => (
                  <div
                    key={slot.hora}
                    className="rounded-xl bg-slate-50 border border-slate-200/70 px-3 py-2 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-[11px] font-semibold text-teal-700 bg-white border border-teal-100 rounded-lg px-2 py-0.5 shrink-0">
                        {slot.hora}
                      </span>
                      <div className="min-w-0">
                        <p className="font-medium text-slate-800 truncate">{slot.paciente}</p>
                        <p className="text-[10px] text-slate-500">{slot.modo}</p>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full shrink-0 inline-flex items-center gap-1 ${
                        slot.done ? "bg-emerald-50 text-emerald-700" : "bg-teal-50 text-teal-700"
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
        </div>
      );

    case "transporte":
      return (
        <div className="rounded-3xl bg-gradient-to-br from-amber-50/80 via-slate-50 to-slate-100/70 p-4 sm:p-6 border border-slate-200/70">
          <div className="rounded-2xl bg-white border border-slate-200/80 preview-frame overflow-hidden">
            {renderWindowChrome("flota.logistica.pe / rutas-pasajes", "GPS activo")}
            <div className="p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center">
                    <Bus className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-xs text-slate-900">
                      Control de Flota y Pasajes
                    </p>
                    <p className="text-[11px] text-slate-500">Ruta Lima → Trujillo · Unidad #14</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-amber-800 bg-amber-50 rounded-full px-2.5 py-0.5">
                  82% ocupación
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3 space-y-2">
                  <span className="text-[10px] font-medium text-slate-500 block">
                    Selección de asientos (Piso 1)
                  </span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {["01", "02", "03", "04", "05", "06", "07", "08"].map((seat, idx) => {
                      const isFree = idx === 2 || idx === 6;
                      const isPicked = idx === 5;
                      return (
                        <div
                          key={seat}
                          className={`py-1.5 rounded-lg text-center text-[11px] font-semibold ${
                            isPicked
                              ? "bg-amber-500 text-white shadow-xs"
                              : isFree
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200/70"
                              : "bg-white text-slate-400 border border-slate-200/80"
                          }`}
                        >
                          {seat}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex justify-between text-[10px] text-slate-500 mb-1.5">
                      <span>Avance de ruta</span>
                      <span className="text-amber-700 font-semibold">Km 310 / 560</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                      <div className="w-[56%] h-full rounded-full bg-amber-500" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2.5 border-t border-slate-200/70 text-[11px]">
                    <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium">
                      <Package className="w-3.5 h-3.5 text-amber-600" /> 42 encomiendas
                    </span>
                    <span className="text-emerald-700 font-semibold">ETA 15:40</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="rounded-3xl bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50/70 p-4 sm:p-6 border border-slate-200/70">
          <div className="rounded-2xl bg-white border border-slate-200/80 preview-frame overflow-hidden">
            {renderWindowChrome("analytics.empresa.pe / resumen", "SLA 99.9%")}
            <div className="p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                    <BarChart3 className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-xs text-slate-900">
                      Analítica y Arquitectura a Medida
                    </p>
                    <p className="text-[11px] text-slate-500">Integración APIs RENIEC / SUNAT</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-blue-700 bg-blue-50 rounded-full px-2.5 py-0.5 inline-flex items-center gap-1">
                  <Activity className="w-3 h-3" /> En vivo
                </span>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3.5 space-y-2">
                <div className="flex justify-between text-[11px] text-slate-500">
                  <span>Eficiencia operativa mensual</span>
                  <span className="text-emerald-700 font-semibold">+38.4% anual</span>
                </div>
                <div className="h-24 flex items-end justify-between gap-2 pt-2">
                  {[38, 46, 52, 60, 58, 74, 82, 94].map((val, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                      <div
                        className={`w-full rounded-t-md ${i >= 6 ? "bg-blue-600" : "bg-slate-300"}`}
                        style={{ height: `${val}%` }}
                      />
                      <span className="text-[9px] text-slate-400 font-medium">M{i + 1}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-[11px]">
                <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2 text-center">
                  <span className="block text-emerald-700 font-semibold">SUNAT</span>
                  <span className="text-[10px] text-slate-500">Conectado</span>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2 text-center">
                  <span className="block text-blue-700 font-semibold">RENIEC</span>
                  <span className="text-[10px] text-slate-500">Validado</span>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2 text-center">
                  <span className="block text-slate-800 font-semibold">Docker</span>
                  <span className="text-[10px] text-slate-500">Despliegue CI</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
  }
}
