"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { Users, Truck, Fuel, Banknote, TrendingUp, TrendingDown, Clock, MapPin } from 'lucide-react';
import { useToast } from '@/components/layout/Toast';

const stats = [
  { label: "Trabajadores Activos", value: "24", sub: "+2 hoy", icon: Users, color: "bg-blue-500", trend: true },
  { label: "Maquinaria en Uso", value: "8/12", sub: "66% operación", icon: Truck, color: "bg-orange-500", trend: true },
  { label: "Consumo Diésel", value: "1,450 L", sub: "-5% vs ayer", icon: Fuel, color: "bg-green-500", trend: false },
  { label: "Gasto Operativo", value: "$45.2k", sub: "+12% mes", icon: Banknote, color: "bg-purple-500", trend: true },
];

export default function DashboardPage() {
  const { showToast } = useToast();
  const router = useRouter();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900">Dashboard Ejecutivo</h1>
        <p className="text-slate-500 font-medium">Bienvenido de nuevo, Carlos. Aquí tienes el resumen de hoy.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="card group cursor-pointer">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
                <h3 className="text-2xl font-black text-slate-900">{stat.value}</h3>
                <div className="flex items-center gap-1 mt-2">
                  {stat.trend
                    ? <TrendingUp className="w-3 h-3 text-green-500" />
                    : <TrendingDown className="w-3 h-3 text-blue-500" />}
                  <span className={stat.trend ? "text-green-500 font-bold text-xs" : "text-blue-500 font-bold text-xs"}>
                    {stat.sub}
                  </span>
                </div>
              </div>
              <div className={`${stat.color} p-3 rounded-xl text-white shadow-lg group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Map Widget */}
        <div className="lg:col-span-2 card p-0 overflow-hidden min-h-[450px] flex flex-col">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                Ubicación de Activos
                <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              </h3>
              <p className="text-xs text-slate-500 font-medium">Localización GPS en tiempo real de la flota</p>
            </div>
            <button
              onClick={() => showToast('🗺️ Módulo GPS completo — próximamente disponible', 'info')}
              className="text-xs font-bold text-primary hover:underline"
            >
              Ver mapa completo
            </button>
          </div>
          <div className="flex-1 bg-slate-100 relative group">
             <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-bold flex-col gap-4">
                <MapPin className="w-12 h-12 opacity-20" />
                <span className="text-sm opacity-50 uppercase tracking-widest">Cargando Mapas de Google...</span>
             </div>
             <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-lg animate-bounce" />
             <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-red-500 rounded-full border-2 border-white shadow-lg" />
             <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-lg animate-bounce" />
          </div>
        </div>

        {/* Project Progress Widget */}
        <div className="card space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Avance de Proyectos</h3>
            <button
              onClick={() => router.push('/proyectos')}
              className="text-xs font-bold text-primary hover:underline"
            >
              Ver todos
            </button>
          </div>
          <div className="space-y-6">
            {[
              { name: "Valle Sur", progress: 85, color: "bg-primary" },
              { name: "Remodelación Centro", progress: 32, color: "bg-blue-500" },
              { name: "Puente Atizapán", progress: 100, color: "bg-green-500" },
            ].map((p, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="text-sm font-bold text-slate-700">{p.name}</span>
                  <span className="text-xs font-black text-slate-400">{p.progress}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${p.color} transition-all duration-1000`} style={{ width: `${p.progress}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100">
            <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl border border-orange-100 text-orange-700">
              <Clock className="w-5 h-5 shrink-0" />
              <div className="text-xs font-bold leading-tight">
                Próxima Entrega: Valle Sur <br/>
                <span className="text-[10px] opacity-75">Viernes 2 de Mayo</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fleet Table */}
      <div className="card p-0 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-bold text-slate-900">Estado de Flota Activa</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Maquinaria</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Operador</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Estado</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Horómetro</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { id: "M001", name: "CAT 320", op: "Juan Pérez", status: "Encendida", color: "text-green-500", hrs: "1,245.5" },
                { id: "M002", name: "JD 310L", op: "Pedro Gómez", status: "Mantenimiento", color: "text-orange-500", hrs: "890.2" },
                { id: "M004", name: "Kenworth V", op: "Luis Torres", status: "Movimiento", color: "text-blue-500", hrs: "3,421.1" },
              ].map((m, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors cursor-pointer" onClick={() => router.push('/maquinaria')}>
                  <td className="px-6 py-4">
                    <div className="font-black text-slate-900">{m.id}</div>
                    <div className="text-xs font-medium text-slate-500">{m.name}</div>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-slate-600">{m.op}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-black uppercase tracking-widest ${m.color}`}>{m.status}</span>
                  </td>
                  <td className="px-6 py-4 text-right font-black text-slate-900 text-sm">
                    {m.hrs} <span className="text-[10px] text-slate-400 font-bold ml-1">HRS</span>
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
