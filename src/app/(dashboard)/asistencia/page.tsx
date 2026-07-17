"use client";

import React, { useState } from 'react';
import { Clock, MapPin, UserCheck, UserX, Search, Filter, Calendar } from 'lucide-react';
import { registrosAsistencia, trabajadores } from '@/lib/data';
import { useToast } from '@/components/layout/Toast';

export default function AsistenciaPage() {
  const { showToast } = useToast();
  const [search, setSearch] = useState('');

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Puntual': return 'bg-green-500 text-white';
      case 'Retardo': return 'bg-yellow-500 text-secondary';
      case 'Falta': return 'bg-red-500 text-white';
      case 'Justificado': return 'bg-blue-500 text-white';
      default: return 'bg-slate-400 text-white';
    }
  };

  const filteredRegistros = registrosAsistencia.filter((reg) => {
    const trabajador = trabajadores.find(t => t.id === reg.trabajadorId);
    return (
      trabajador?.nombre.toLowerCase().includes(search.toLowerCase()) ||
      trabajador?.puesto.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">Control de Asistencia</h1>
          <p className="text-slate-500 font-medium">Registro de entradas, salidas y puntualidad del personal.</p>
        </div>
        <div className="flex gap-2">
           <button onClick={() => showToast('📅 Selector de fecha — próximamente', 'info')} className="bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-50 transition-all">
              <Calendar className="w-4 h-4 text-slate-400" />Hoy, 27 Abr
           </button>
           <button onClick={() => showToast('📊 Reporte del día generado — descarga iniciada.', 'success')} className="btn-primary flex items-center gap-2">
              Generar Reporte
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <div className="card py-6">
           <div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center"><UserCheck className="w-5 h-5" /></div><span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Puntuales</span></div>
           <h4 className="text-2xl font-black text-slate-900">15 <span className="text-xs text-slate-400 font-medium">empleados</span></h4>
        </div>
        <div className="card py-6">
           <div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 bg-yellow-50 text-yellow-600 rounded-lg flex items-center justify-center"><Clock className="w-5 h-5" /></div><span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Retardos</span></div>
           <h4 className="text-2xl font-black text-slate-900">3 <span className="text-xs text-slate-400 font-medium">empleados</span></h4>
        </div>
        <div className="card py-6">
           <div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 bg-red-50 text-red-600 rounded-lg flex items-center justify-center"><UserX className="w-5 h-5" /></div><span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Faltas</span></div>
           <h4 className="text-2xl font-black text-slate-900">2 <span className="text-xs text-slate-400 font-medium">empleados</span></h4>
        </div>
        <div className="card py-6 bg-secondary text-white border-none shadow-xl shadow-secondary/20">
           <div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 bg-white/10 text-white rounded-lg flex items-center justify-center"><Clock className="w-5 h-5" /></div><span className="text-[10px] font-black text-white/50 uppercase tracking-widest">Horas Extra</span></div>
           <h4 className="text-2xl font-black text-white">12.5 <span className="text-xs text-white/50 font-medium">totales</span></h4>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-lg">Registro Diario de Entradas</h3>
          <div className="flex gap-2">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar trabajador..." className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-primary/50" />
             </div>
             <button onClick={() => showToast('Filtro por estado — próximamente', 'info')} className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50"><Filter className="w-4 h-4 text-slate-500" /></button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Trabajador</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Hora Entrada</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Estado</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Ubicación de Marcaje</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRegistros.map((reg) => {
                const trabajador = trabajadores.find(t => t.id === reg.trabajadorId);
                return (
                  <tr key={reg.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-slate-900 text-white rounded-lg flex items-center justify-center text-[10px] font-black">{trabajador?.avatar}</div>
                        <div><div className="font-bold text-slate-900 text-sm">{trabajador?.nombre}</div><div className="text-[10px] font-medium text-slate-500">{trabajador?.puesto}</div></div>
                      </div>
                    </td>
                    <td className="px-6 py-4"><div className="flex items-center gap-2 text-sm font-black text-slate-900"><Clock className="w-3.5 h-3.5 text-slate-400" />{reg.horaEntrada}</div></td>
                    <td className="px-6 py-4"><span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md ${getStatusStyle(reg.estado)}`}>{reg.estado}</span></td>
                    <td className="px-6 py-4"><div className="flex items-center gap-2 text-xs font-bold text-slate-500"><MapPin className="w-3.5 h-3.5 text-slate-300" />{reg.ubicacion}</div></td>
                    <td className="px-6 py-4 text-right">
                       <button onClick={() => showToast(`🗺️ Abriendo ubicación GPS de ${trabajador?.nombre}...`, 'info')} className="text-xs font-bold text-primary hover:underline">Ver mapa</button>
                    </td>
                  </tr>
                );
              })}
              {filteredRegistros.length === 0 && (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-slate-400 text-sm">Sin registros.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
