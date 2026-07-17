"use client";

import React, { useState } from 'react';
import { 
  Plus, Search, Filter, Calendar as CalendarIcon, Grid as GridIcon, 
  Truck, ArrowRight, AlertTriangle, ShieldCheck, Hammer
} from 'lucide-react';
import { 
  maquinaria as initialMaquinaria, 
  proyectos as allProyectos, 
  despachosFlota as initialDespachos, 
  Maquina, 
  DespachoMaquina 
} from '@/lib/data';
import MachineCard from '@/components/machinery/MachineCard';
import Modal, { ModalField, inputClass, selectClass } from '@/components/layout/Modal';
import { useToast } from '@/components/layout/Toast';

const dateRange = [
  "2025-04-21", "2025-04-22", "2025-04-23", "2025-04-24", "2025-04-25",
  "2025-04-26", "2025-04-27", "2025-04-28", "2025-04-29", "2025-04-30"
];

const dayLabels = [
  "Lun 21", "Mar 22", "Mié 23", "Jue 24", "Vie 25", "Sáb 26", "Dom 27", "Lun 28", "Mar 29", "Mié 30"
];

export default function MaquinariaPage() {
  const { showToast } = useToast();
  
  // State
  const [maquinaria, setMaquinaria] = useState<Maquina[]>(initialMaquinaria);
  const [despachos, setDespachos] = useState<DespachoMaquina[]>(initialDespachos);
  const [activeTab, setActiveTab] = useState<'grid' | 'calendar'>('grid');
  const [search, setSearch] = useState('');
  
  // Modals state
  const [machineModalOpen, setMachineModalOpen] = useState(false);
  const [dispatchModalOpen, setDispatchModalOpen] = useState(false);
  
  // Forms state
  const [machineForm, setMachineForm] = useState({ id: '', nombre: '', tipo: '', operador: '' });
  const [dispatchForm, setDispatchForm] = useState({ maquinaId: '', proyectoId: '', fechaInicio: '2025-04-21', fechaFin: '2025-04-27' });

  // Filtering
  const filtered = maquinaria.filter(
    (m) =>
      m.id.toLowerCase().includes(search.toLowerCase()) ||
      m.nombre.toLowerCase().includes(search.toLowerCase())
  );

  // Submit New Machine
  const handleMachineSubmit = () => {
    if (!machineForm.id.trim() || !machineForm.nombre.trim()) {
      showToast('ID y nombre son obligatorios.', 'error');
      return;
    }
    const nueva: Maquina = {
      id: machineForm.id.toUpperCase(),
      nombre: machineForm.nombre,
      tipo: machineForm.tipo || 'Otro',
      estado: 'Apagada',
      horometro: 0,
      combustible: 100,
      operador: machineForm.operador || 'Sin asignar',
      lat: 19.4326,
      lng: -99.1332,
      dieselHoy: 0,
      proximoMantenimiento: 'En 500 hrs',
    };
    setMaquinaria((prev) => [nueva, ...prev]);
    setMachineForm({ id: '', nombre: '', tipo: '', operador: '' });
    setMachineModalOpen(false);
    showToast(`✅ Máquina ${nueva.id} registrada correctamente.`, 'success');
  };

  // Submit Machine Dispatch
  const handleDispatchSubmit = () => {
    const { maquinaId, proyectoId, fechaInicio, fechaFin } = dispatchForm;
    if (!maquinaId || !proyectoId || !fechaInicio || !fechaFin) {
      showToast('Todos los campos son obligatorios.', 'error');
      return;
    }
    if (fechaInicio > fechaFin) {
      showToast('La fecha de inicio no puede ser posterior a la fecha de fin.', 'error');
      return;
    }

    // Overlap validation logic
    const overlap = despachos.find(d => 
      d.maquinaId === maquinaId && 
      !(fechaFin < d.fechaInicio || fechaInicio > d.fechaFin)
    );

    if (overlap) {
      const proj = allProyectos.find(p => p.id === overlap.proyectoId);
      showToast(`⚠️ Conflicto: La máquina ya está asignada a "${proj?.nombre || overlap.proyectoId}" del ${overlap.fechaInicio} al ${overlap.fechaFin}`, 'error');
      return;
    }

    const nuevoDespacho: DespachoMaquina = {
      id: `DSP${Date.now()}`,
      maquinaId,
      proyectoId,
      fechaInicio,
      fechaFin
    };

    setDespachos(prev => [...prev, nuevoDespacho]);
    setDispatchModalOpen(false);
    setDispatchForm({ maquinaId: '', proyectoId: '', fechaInicio: '2025-04-21', fechaFin: '2025-04-27' });
    showToast(`✅ Máquina ${maquinaId} asignada correctamente a la obra.`, 'success');
  };

  // Helper: check if dispatch covers a day
  const getDispatchForDay = (machineId: string, dayStr: string) => {
    return despachos.find(d => 
      d.maquinaId === machineId && 
      dayStr >= d.fechaInicio && 
      dayStr <= d.fechaFin
    );
  };

  // Helper: project colors
  const getProjectColor = (projId: string) => {
    if (projId === 'P001') return 'bg-orange-500 text-white border-orange-600'; // Valle Sur
    if (projId === 'P002') return 'bg-blue-600 text-white border-blue-700';    // Centro
    if (projId === 'P003') return 'bg-green-600 text-white border-green-700';  // Atizapán
    return 'bg-slate-600 text-white border-slate-700';
  };

  return (
    <div className="space-y-8">
      
      {/* ── HEADER ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">Control de Maquinaria</h1>
          <p className="text-slate-500 font-medium">Gestión de flota, asignación de obras y calendario de despacho.</p>
        </div>
        <div className="flex gap-2">
          {activeTab === 'calendar' ? (
            <button 
              onClick={() => setDispatchModalOpen(true)}
              className="btn-primary flex items-center gap-2 w-fit cursor-pointer bg-slate-900 hover:bg-slate-800"
            >
              <CalendarIcon className="w-5 h-5" />
              Despachar Máquina
            </button>
          ) : (
            <button 
              onClick={() => setMachineModalOpen(true)}
              className="btn-primary flex items-center gap-2 w-fit cursor-pointer"
            >
              <Plus className="w-5 h-5" />
              Nueva Máquina
            </button>
          )}
        </div>
      </div>

      {/* ── TABS NAVIGATION ── */}
      <div className="flex gap-2 border-b border-slate-200 pb-px">
        <button 
          onClick={() => setActiveTab('grid')}
          className={`py-3 px-4 text-xs font-black uppercase tracking-wider border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'grid' 
              ? 'border-primary text-primary' 
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <GridIcon className="w-4.5 h-4.5" /> Vista Flota
        </button>
        <button 
          onClick={() => setActiveTab('calendar')}
          className={`py-3 px-4 text-xs font-black uppercase tracking-wider border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'calendar' 
              ? 'border-primary text-primary' 
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <CalendarIcon className="w-4.5 h-4.5" /> Calendario de Despacho
        </button>
      </div>

      {activeTab === 'grid' ? (
        /* ── GRID/CARDS VIEW ── */
        <>
          {/* Filters/Search */}
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar por ID o nombre..."
                className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-primary/50 transition-all text-sm font-medium"
              />
            </div>
            <div className="flex gap-2 w-full md:w-auto shrink-0">
              <button onClick={() => showToast('Filtro por tipo — próximamente', 'info')} className="flex-1 md:flex-none px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-600 font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-50 transition-all">
                <Filter className="w-4 h-4" /> Tipo
              </button>
              <button onClick={() => showToast('Filtro por estado — próximamente', 'info')} className="flex-1 md:flex-none px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-600 font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-50 transition-all">
                <Filter className="w-4 h-4" /> Estado
              </button>
            </div>
          </div>

          {/* Grid render */}
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-slate-400 font-medium">No se encontraron máquinas.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((m) => (
                <MachineCard key={m.id} maquina={m} />
              ))}
            </div>
          )}
        </>
      ) : (
        /* ── INTERACTIVE TIMELINE CALENDAR VIEW ── */
        <div className="space-y-6 animate-[fadeScaleIn_0.2s_ease-out]">
          
          {/* Calendar explanation widget */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card py-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center font-black">
                P1
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Naranja</p>
                <h4 className="text-xs font-black text-slate-800">Fraccionamiento Valle Sur</h4>
              </div>
            </div>
            <div className="card py-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-black">
                P2
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Azul</p>
                <h4 className="text-xs font-black text-slate-800">Remodelación Centro</h4>
              </div>
            </div>
            <div className="card py-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center font-black">
                P3
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Verde</p>
                <h4 className="text-xs font-black text-slate-800">Puente Atizapán</h4>
              </div>
            </div>
          </div>

          {/* Timeline Grid Sheet */}
          <div className="card p-0 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-lg">Línea de Tiempo de Renta (Abril 2025)</h3>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                <AlertTriangle className="w-4 h-4 text-amber-500 animate-pulse" />
                <span>Asignaciones validadas por rango de fechas</span>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest w-64 border-r border-slate-200/60">Maquinaria</th>
                    {dayLabels.map((lbl, idx) => (
                      <th key={idx} className="px-3 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center border-r border-slate-100">
                        {lbl}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {maquinaria.map((m) => (
                    <tr key={m.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Machine cell */}
                      <td className="px-6 py-4 border-r border-slate-200/60 shrink-0">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center text-slate-700 shrink-0">
                            <Truck className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="font-black text-slate-900 text-sm">{m.id}</div>
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{m.nombre}</div>
                          </div>
                        </div>
                      </td>

                      {/* Day cells */}
                      {dateRange.map((dayStr, idx) => {
                        const dsp = getDispatchForDay(m.id, dayStr);
                        return (
                          <td 
                            key={idx} 
                            className="p-1 border-r border-slate-100 text-center align-middle"
                          >
                            {dsp ? (
                              <div 
                                className={`py-2 px-1 rounded-lg text-[9px] font-black uppercase tracking-wider border shadow-sm select-none ${getProjectColor(dsp.proyectoId)}`}
                                title={`Asignado a: ${allProyectos.find(p => p.id === dsp.proyectoId)?.nombre || dsp.proyectoId}`}
                              >
                                {dsp.proyectoId}
                              </div>
                            ) : (
                              <div className="h-8 w-full bg-slate-50/20 rounded-lg border border-dashed border-slate-200/40" />
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL NUEVA MÁQUINA ── */}
      <Modal
        isOpen={machineModalOpen}
        onClose={() => setMachineModalOpen(false)}
        onConfirm={handleMachineSubmit}
        title="Registrar Nueva Máquina"
        confirmLabel="Registrar"
      >
        <ModalField label="ID de máquina *">
          <input className={inputClass} placeholder="M005" value={machineForm.id} onChange={(e) => setMachineForm({ ...machineForm, id: e.target.value })} />
        </ModalField>
        <ModalField label="Nombre / Modelo *">
          <input className={inputClass} placeholder="CAT 320 GC" value={machineForm.nombre} onChange={(e) => setMachineForm({ ...machineForm, nombre: e.target.value })} />
        </ModalField>
        <ModalField label="Tipo de maquinaria">
          <select className={selectClass} value={machineForm.tipo} onChange={(e) => setMachineForm({ ...machineForm, tipo: e.target.value })}>
            <option value="">Selecciona tipo...</option>
            <option>Excavadora</option>
            <option>Retroexcavadora</option>
            <option>Camión de volteo</option>
            <option>Compactadora</option>
            <option>Grúa</option>
            <option>Otro</option>
          </select>
        </ModalField>
        <ModalField label="Operador asignado">
          <input className={inputClass} placeholder="Nombre del operador" value={machineForm.operador} onChange={(e) => setMachineForm({ ...machineForm, operador: e.target.value })} />
        </ModalField>
      </Modal>

      {/* ── MODAL DESPACHAR MÁQUINA ── */}
      <Modal
        isOpen={dispatchModalOpen}
        onClose={() => setDispatchModalOpen(false)}
        onConfirm={handleDispatchSubmit}
        title="Despachar Máquina a Obra"
        confirmLabel="Confirmar Despacho"
      >
        <ModalField label="Máquina *">
          <select 
            className={selectClass} 
            value={dispatchForm.maquinaId} 
            onChange={(e) => setDispatchForm({ ...dispatchForm, maquinaId: e.target.value })}
          >
            <option value="">Selecciona máquina...</option>
            {maquinaria.map(m => (
              <option key={m.id} value={m.id}>{m.id} — {m.nombre}</option>
            ))}
          </select>
        </ModalField>
        
        <ModalField label="Obra Destino *">
          <select 
            className={selectClass} 
            value={dispatchForm.proyectoId} 
            onChange={(e) => setDispatchForm({ ...dispatchForm, proyectoId: e.target.value })}
          >
            <option value="">Selecciona obra...</option>
            {allProyectos.map(p => (
              <option key={p.id} value={p.id}>{p.nombre}</option>
            ))}
          </select>
        </ModalField>

        <div className="grid grid-cols-2 gap-4">
          <ModalField label="Fecha Inicio">
            <input 
              type="date" 
              className={inputClass} 
              value={dispatchForm.fechaInicio} 
              onChange={(e) => setDispatchForm({ ...dispatchForm, fechaInicio: e.target.value })} 
            />
          </ModalField>
          <ModalField label="Fecha Fin">
            <input 
              type="date" 
              className={inputClass} 
              value={dispatchForm.fechaFin} 
              onChange={(e) => setDispatchForm({ ...dispatchForm, fechaFin: e.target.value })} 
            />
          </ModalField>
        </div>
      </Modal>
    </div>
  );
}
