"use client";

import React from 'react';
import { 
  Wrench, Fuel, User, ClipboardCheck, 
  Search, Filter, Clock, MapPin, CheckCircle2 
} from 'lucide-react';
import { reportesCampo } from '@/lib/data';

export default function ReportesCampoPage() {
  const getIcon = (tipo: string) => {
    switch (tipo) {
      case 'Mecanico': return <Wrench className="w-5 h-5 text-blue-500" />;
      case 'Pipero': return <Fuel className="w-5 h-5 text-orange-500" />;
      case 'Operador': return <User className="w-5 h-5 text-green-500" />;
      case 'Checador': return <ClipboardCheck className="w-5 h-5 text-purple-500" />;
      default: return <ClipboardCheck className="w-5 h-5 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">Bitácora de Campo (Live)</h1>
          <p className="text-slate-500 font-medium">Reportes en tiempo real enviados por el personal desde la App Móvil.</p>
        </div>
        <div className="flex gap-2">
           <div className="bg-green-50 text-green-700 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Sincronizado
           </div>
        </div>
      </div>

      {/* Summary Filter Chips */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {['Todos', 'Mecanico', 'Pipero', 'Operador', 'Checador'].map(tipo => (
          <button key={tipo} className="px-5 py-2 bg-white border border-slate-200 rounded-full text-xs font-black uppercase tracking-widest hover:border-primary hover:text-primary transition-all whitespace-nowrap">
            {tipo}
          </button>
        ))}
      </div>

      {/* Reports Feed */}
      <div className="grid grid-cols-1 gap-4">
        {reportesCampo.map((report) => (
          <div key={report.id} className="card group hover:border-primary/50 transition-all p-0 overflow-hidden flex flex-col md:flex-row">
             {/* Left Status Bar */}
             <div className={`w-2 md:w-4 ${
                report.tipo === 'Mecanico' ? 'bg-blue-500' : 
                report.tipo === 'Pipero' ? 'bg-orange-500' : 'bg-green-500'
             }`} />
             
             <div className="p-6 flex-1 flex flex-col md:flex-row gap-6">
                {/* User Info */}
                <div className="md:w-48 shrink-0">
                   <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-slate-50 rounded-lg">
                         {getIcon(report.tipo)}
                      </div>
                      <div className="font-black text-slate-900 text-sm">{report.usuario}</div>
                   </div>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{report.tipo}</p>
                   <div className="mt-4 space-y-1">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500">
                         <Clock className="w-3 h-3" /> {report.hora}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500">
                         <MapPin className="w-3 h-3" /> {report.obra}
                      </div>
                   </div>
                </div>

                {/* Report Content */}
                <div className="flex-1">
                   <div className="flex justify-between items-start mb-3">
                      <h4 className="font-bold text-slate-800 flex items-center gap-2">
                         ID Máquina: <span className="text-primary font-black uppercase tracking-widest">{report.maquinaId}</span>
                      </h4>
                      <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${
                         report.estado === 'Pendiente' ? 'bg-yellow-100 text-yellow-700' : 
                         report.estado === 'Visto' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                      }`}>
                         {report.estado}
                      </span>
                   </div>
                   <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 italic text-sm text-slate-600 font-medium">
                      "{report.descripcion}"
                   </div>
                   
                   {/* Conditional Details (e.g., for Pipero) */}
                   {report.detalles && (
                      <div className="mt-4 flex gap-4">
                         <div className="bg-orange-50 border border-orange-100 rounded-lg px-3 py-1.5">
                            <span className="text-[9px] font-black text-orange-400 uppercase tracking-widest block">Litros</span>
                            <span className="text-sm font-black text-orange-700">{report.detalles.litros} L</span>
                         </div>
                         <div className="bg-green-50 border border-green-100 rounded-lg px-3 py-1.5">
                            <span className="text-[9px] font-black text-green-400 uppercase tracking-widest block">Costo</span>
                            <span className="text-sm font-black text-green-700">${report.detalles.costo}</span>
                         </div>
                      </div>
                   )}
                </div>

                {/* Actions */}
                <div className="md:w-32 flex flex-col justify-center items-end gap-2">
                   <button className="w-full py-2 bg-slate-900 text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-primary transition-all">
                      Validar
                   </button>
                   <button className="w-full py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all">
                      Detalles
                   </button>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
