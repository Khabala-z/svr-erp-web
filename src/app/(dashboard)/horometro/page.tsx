"use client";

import React from 'react';
import { Timer, ArrowUpRight, ArrowDownRight, Search, Filter, Calendar } from 'lucide-react';
import { lecturasHorometro, maquinaria } from '@/lib/data';

export default function HorometroPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">Control de Horómetros</h1>
          <p className="text-slate-500 font-medium">Seguimiento de horas de uso diario para cobro y mantenimiento.</p>
        </div>
        <button className="btn-primary flex items-center gap-2 w-fit">
          <Timer className="w-5 h-5" />
          Nueva Lectura
        </button>
      </div>

      {/* Grid of latest readings */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {lecturasHorometro.map((h) => {
          const maquina = maquinaria.find(m => m.id === h.maquinaId);
          return (
            <div key={h.id} className="card relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Timer className="w-20 h-20" />
               </div>
               
               <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center font-black text-xs">
                     {h.maquinaId}
                  </div>
                  <div>
                     <h3 className="font-bold text-slate-900 text-sm leading-tight">{maquina?.nombre}</h3>
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{h.fecha}</p>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                     <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Lectura Inicial</p>
                     <p className="text-lg font-black text-slate-600">{h.lecturaInicial}</p>
                  </div>
                  <div>
                     <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Lectura Final</p>
                     <p className="text-lg font-black text-slate-900">{h.lecturaFinal}</p>
                  </div>
               </div>

               <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Horas del día</span>
                  <div className="flex items-center gap-1 text-primary font-black text-xl">
                     {h.horasTrabajadas} <span className="text-[10px] uppercase">hrs</span>
                  </div>
               </div>
            </div>
          );
        })}
      </div>

      {/* History Table */}
      <div className="card p-0 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
           <h3 className="font-bold text-slate-900">Historial Completo de Lecturas</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Máquina</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Fecha</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">L. Inicial</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">L. Final</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Horas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
               {/* Simulating more rows */}
               {[...lecturasHorometro].reverse().map(h => (
                 <tr key={h.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-900">{h.maquinaId}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 font-medium">{h.fecha}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{h.lecturaInicial}</td>
                    <td className="px-6 py-4 text-sm text-slate-900 font-bold">{h.lecturaFinal}</td>
                    <td className="px-6 py-4 text-right">
                       <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-[10px] font-black">
                          +{h.horasTrabajadas} HRS
                       </span>
                    </td>
                 </tr>
               ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
