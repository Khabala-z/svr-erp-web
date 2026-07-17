"use client";

import React from 'react';
import { Phone, Clock, Briefcase } from 'lucide-react';
import { Trabajador } from '@/lib/data';
import { useToast } from '@/components/layout/Toast';

interface WorkerCardProps {
  trabajador: Trabajador;
}

export default function WorkerCard({ trabajador }: WorkerCardProps) {
  const { showToast } = useToast();

  const statusColors = {
    Activo: "bg-green-500",
    Inactivo: "bg-slate-400",
    Vacaciones: "bg-blue-400",
  };

  return (
    <div className="card group">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg group-hover:scale-105 transition-transform">
          {trabajador.avatar}
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <h3 className="font-black text-slate-900 text-lg leading-none">{trabajador.nombre}</h3>
            <span className={`text-[9px] font-black uppercase tracking-widest ${statusColors[trabajador.estado as keyof typeof statusColors] ?? 'bg-slate-400'} text-white px-2 py-0.5 rounded shadow-sm`}>
              {trabajador.estado}
            </span>
          </div>
          <p className="text-xs font-bold text-primary mt-1">{trabajador.puesto}</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-3 text-slate-600">
          <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center">
             <Clock className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-xs">
            <p className="text-slate-400 font-bold uppercase text-[9px] tracking-widest">Entrada hoy</p>
            <p className="font-bold">{trabajador.entrada}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-slate-600">
          <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center">
             <Phone className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-xs">
            <p className="text-slate-400 font-bold uppercase text-[9px] tracking-widest">Teléfono</p>
            <p className="font-bold">{trabajador.telefono}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-slate-600">
          <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center">
             <Briefcase className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-xs">
            <p className="text-slate-400 font-bold uppercase text-[9px] tracking-widest">Proyectos</p>
            <div className="flex gap-1 mt-0.5 flex-wrap">
              {trabajador.proyectos.map(p => (
                <span key={p} className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-tighter">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-6">
        <button
          onClick={() => showToast(`📋 Perfil de ${trabajador.nombre} — próximamente`, 'info')}
          className="py-2 rounded-lg border border-slate-200 text-slate-600 text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-colors"
        >
          Perfil
        </button>
        <button
          onClick={() => showToast(`📞 Mensaje enviado a ${trabajador.nombre}.`, 'success')}
          className="py-2 rounded-lg bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all"
        >
          Contactar
        </button>
      </div>
    </div>
  );
}
