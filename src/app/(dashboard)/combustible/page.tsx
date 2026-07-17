"use client";

import React, { useState } from 'react';
import { Plus, Fuel, DollarSign, BarChart2, Search, Filter } from 'lucide-react';
import { cargasCombustible as initialCargas, maquinaria, CargaCombustible } from '@/lib/data';
import Modal, { ModalField, inputClass, selectClass } from '@/components/layout/Modal';
import { useToast } from '@/components/layout/Toast';

export default function CombustiblePage() {
  const { showToast } = useToast();
  const formatter = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });

  const [cargas, setCargas] = useState<CargaCombustible[]>(initialCargas);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ maquinaId: '', litros: '', costo: '', lugar: '', operador: '' });

  const totalLitros = cargas.reduce((acc, curr) => acc + curr.litros, 0);
  const totalCosto = cargas.reduce((acc, curr) => acc + curr.costo, 0);

  const filtered = cargas.filter((c) =>
    c.maquinaId.toLowerCase().includes(search.toLowerCase()) ||
    c.operador.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = () => {
    if (!form.maquinaId || !form.litros) {
      showToast('Máquina y litros son obligatorios.', 'error');
      return;
    }
    const maq = maquinaria.find(m => m.id === form.maquinaId);
    const nueva: CargaCombustible = {
      id: `F${Date.now()}`,
      maquinaId: form.maquinaId,
      fecha: new Date().toISOString().split('T')[0],
      litros: parseFloat(form.litros) || 0,
      costo: parseFloat(form.costo) || parseFloat(form.litros) * 23,
      operador: form.operador || maq?.operador || 'Sin registrar',
      lugar: form.lugar || 'Sin especificar',
    };
    setCargas((prev) => [nueva, ...prev]);
    setForm({ maquinaId: '', litros: '', costo: '', lugar: '', operador: '' });
    setModalOpen(false);
    showToast(`✅ Carga de ${nueva.litros}L registrada para ${nueva.maquinaId}.`, 'success');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">Gestión de Combustible</h1>
          <p className="text-slate-500 font-medium">Control de cargas, rendimiento por máquina y costos operativos.</p>
        </div>
        <button className="btn-primary flex items-center gap-2 w-fit" onClick={() => setModalOpen(true)}>
          <Plus className="w-5 h-5" />
          Registrar Carga
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="card flex items-center gap-4 py-6">
          <div className="w-12 h-12 bg-orange-50 text-primary rounded-xl flex items-center justify-center">
            <Fuel className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Litros Totales (Mes)</p>
            <h4 className="text-xl font-black text-slate-900">{totalLitros} L</h4>
          </div>
        </div>
        <div className="card flex items-center gap-4 py-6">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Gasto Total (Mes)</p>
            <h4 className="text-xl font-black text-slate-900">{formatter.format(totalCosto)}</h4>
          </div>
        </div>
        <div className="card flex items-center gap-4 py-6">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
            <BarChart2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Rendimiento Prom.</p>
            <h4 className="text-xl font-black text-slate-900">12.5 L/hr</h4>
          </div>
        </div>
      </div>

      {/* Recent Loads Table */}
      <div className="card p-0 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-lg">Historial de Cargas</h3>
          <div className="flex gap-2">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar máquina u operador..."
                  className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-primary/50"
                />
             </div>
             <button onClick={() => showToast('Filtro avanzado — próximamente', 'info')} className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50">
                <Filter className="w-4 h-4 text-slate-500" />
             </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">ID Máquina</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Fecha</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Litros</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Costo Total</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Operador</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Ubicación</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((carga) => {
                const maquina = maquinaria.find(m => m.id === carga.maquinaId);
                return (
                  <tr key={carga.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-black text-slate-900">{carga.maquinaId}</div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{maquina?.nombre}</div>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-slate-600">{carga.fecha}</td>
                    <td className="px-6 py-4 text-sm font-black text-slate-900">{carga.litros} L</td>
                    <td className="px-6 py-4 text-sm font-black text-primary">{formatter.format(carga.costo)}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-slate-600">{carga.operador}</td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-500">{carga.lugar}</td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="px-6 py-8 text-center text-slate-400 text-sm">Sin registros.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Registrar Carga */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={handleSubmit}
        title="Registrar Carga de Combustible"
        confirmLabel="Registrar"
      >
        <ModalField label="Máquina *">
          <select className={selectClass} value={form.maquinaId} onChange={(e) => setForm({ ...form, maquinaId: e.target.value })}>
            <option value="">Selecciona máquina...</option>
            {maquinaria.map(m => (
              <option key={m.id} value={m.id}>{m.id} — {m.nombre}</option>
            ))}
          </select>
        </ModalField>
        <ModalField label="Litros cargados *">
          <input type="number" className={inputClass} placeholder="150" value={form.litros} onChange={(e) => setForm({ ...form, litros: e.target.value })} />
        </ModalField>
        <ModalField label="Costo total (MXN)">
          <input type="number" className={inputClass} placeholder="3450" value={form.costo} onChange={(e) => setForm({ ...form, costo: e.target.value })} />
        </ModalField>
        <ModalField label="Lugar / Gasolinera">
          <input className={inputClass} placeholder="Gasolinera Norte" value={form.lugar} onChange={(e) => setForm({ ...form, lugar: e.target.value })} />
        </ModalField>
        <ModalField label="Operador que recibió">
          <input className={inputClass} placeholder="Juan Pérez" value={form.operador} onChange={(e) => setForm({ ...form, operador: e.target.value })} />
        </ModalField>
      </Modal>
    </div>
  );
}
