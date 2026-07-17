"use client";

import React from 'react';
import { Truck, Timer, Fuel, User, MapPin, AlertCircle } from 'lucide-react';
import { Maquina } from '@/lib/data';
import { useToast } from '@/components/layout/Toast';

interface MachineCardProps {
  maquina: Maquina;
}

export default function MachineCard({ maquina }: MachineCardProps) {
  const { showToast } = useToast();

  const statusColors: Record<string, string> = {
    Encendida: "bg-green-500",
    Apagada: "bg-slate-400",
    Mantenimiento: "bg-orange-500",
    Movimiento: "bg-blue-500",
  };

  return (
    <div className="card group">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className={`${statusColors[maquina.estado] ?? 'bg-slate-400'} p-2.5 rounded-xl text-white shadow-lg shadow-current/20`}>
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-black text-slate-900 leading-none">{maquina.id}</h3>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-tighter mt-1">{maquina.nombre}</p>
          </div>
        </div>
        <span className={`text-[10px] font-black uppercase tracking-widest ${statusColors[maquina.estado] ?? 'bg-slate-400'} text-white px-2 py-1 rounded-md shadow-sm`}>
          {maquina.estado}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 my-6">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-slate-400">
            <Timer className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Horómetro</span>
          </div>
          <p className="font-black text-slate-900">{maquina.horometro.toLocaleString('es-MX')} <span className="text-[10px] text-slate-400 uppercase">hrs</span></p>
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-slate-400">
            <Fuel className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Combustible</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${maquina.combustible < 20 ? 'bg-red-500' : 'bg-primary'}`}
                style={{ width: `${maquina.combustible}%` }}
              />
            </div>
            <span className="text-xs font-black text-slate-900">{maquina.combustible}%</span>
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-slate-400">
            <User className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Operador</span>
          </div>
          <p className="text-sm font-bold text-slate-700">{maquina.operador}</p>
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-slate-400">
            <AlertCircle className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Servicio</span>
          </div>
          <p className="text-[10px] font-black text-orange-600 bg-orange-50 px-2 py-0.5 rounded inline-block">
            {maquina.proximoMantenimiento}
          </p>
        </div>
      </div>

      <div className="flex gap-2 pt-4 border-t border-slate-100">
        <button
          onClick={() => showToast(`📍 Abriendo ubicación GPS de ${maquina.id}...`, 'info')}
          className="flex-1 py-2 rounded-lg bg-slate-50 text-slate-600 text-xs font-bold hover:bg-slate-100 transition-colors flex items-center justify-center gap-2"
        >
          <MapPin className="w-3.5 h-3.5" />
          Ver GPS
        </button>
        <button
          onClick={() => showToast(`🔧 Panel de detalles de ${maquina.id} — próximamente`, 'info')}
          className="flex-1 py-2 rounded-lg bg-secondary text-white text-xs font-bold hover:bg-slate-900 transition-colors"
        >
          Detalles
        </button>
      </div>
    </div>
  );
}
