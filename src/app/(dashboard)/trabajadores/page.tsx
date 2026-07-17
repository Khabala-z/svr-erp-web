"use client";

import React, { useState } from 'react';
import { Plus, Search, Filter, UserCheck, UserMinus, Clock } from 'lucide-react';
import { trabajadores as initialTrabajadores, Trabajador } from '@/lib/data';
import WorkerCard from '@/components/workers/WorkerCard';
import Modal, { ModalField, inputClass, selectClass } from '@/components/layout/Modal';
import { useToast } from '@/components/layout/Toast';

export default function TrabajadoresPage() {
  const { showToast } = useToast();
  const [trabajadores, setTrabajadores] = useState<Trabajador[]>(initialTrabajadores);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ nombre: '', puesto: '', telefono: '', proyecto: '' });

  const filtered = trabajadores.filter(
    (t) =>
      t.nombre.toLowerCase().includes(search.toLowerCase()) ||
      t.puesto.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = () => {
    if (!form.nombre.trim() || !form.puesto.trim()) {
      showToast('Por favor completa nombre y puesto.', 'error');
      return;
    }
    const nuevo: Trabajador = {
      id: `T${Date.now()}`,
      nombre: form.nombre,
      puesto: form.puesto,
      telefono: form.telefono || '—',
      entrada: '—',
      estado: 'Activo',
      avatar: form.nombre.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase(),
      proyectos: form.proyecto ? [form.proyecto] : [],
      sueldoFiscal: 0,
      sueldoEfectivo: 0,
      metodoPago: 'Tarjeta',
    };
    setTrabajadores((prev) => [nuevo, ...prev]);
    setForm({ nombre: '', puesto: '', telefono: '', proyecto: '' });
    setModalOpen(false);
    showToast(`✅ ${form.nombre} registrado correctamente.`, 'success');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">Gestión de Personal</h1>
          <p className="text-slate-500 font-medium">Administra el equipo de campo, operadores y staff administrativo.</p>
        </div>
        <button className="btn-primary flex items-center gap-2 w-fit" onClick={() => setModalOpen(true)}>
          <Plus className="w-5 h-5" />
          Alta de Empleado
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="card flex items-center gap-4 py-4">
          <div className="w-12 h-12 bg-green-500/10 text-green-600 rounded-xl flex items-center justify-center">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Activos</p>
            <h4 className="text-xl font-black text-slate-900">{trabajadores.filter(t => t.estado === 'Activo').length}</h4>
          </div>
        </div>
        <div className="card flex items-center gap-4 py-4">
          <div className="w-12 h-12 bg-blue-500/10 text-blue-600 rounded-xl flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">En Turno</p>
            <h4 className="text-xl font-black text-slate-900">18</h4>
          </div>
        </div>
        <div className="card flex items-center gap-4 py-4">
          <div className="w-12 h-12 bg-slate-500/10 text-slate-600 rounded-xl flex items-center justify-center">
            <UserMinus className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Inactivos</p>
            <h4 className="text-xl font-black text-slate-900">{trabajadores.filter(t => t.estado === 'Inactivo').length}</h4>
          </div>
        </div>
      </div>

      {/* Filters/Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre o puesto..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-primary/50 transition-all text-sm font-medium"
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button
            onClick={() => showToast('Filtro por puesto — próximamente', 'info')}
            className="flex-1 md:flex-none px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-600 font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-50 transition-all"
          >
            <Filter className="w-4 h-4" />Puesto
          </button>
          <button
            onClick={() => showToast('Filtro por obra — próximamente', 'info')}
            className="flex-1 md:flex-none px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-600 font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-50 transition-all"
          >
            <Filter className="w-4 h-4" />Obra
          </button>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-slate-400 font-medium">No se encontraron trabajadores.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((t) => (
            <WorkerCard key={t.id} trabajador={t} />
          ))}
        </div>
      )}

      {/* Modal Alta */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={handleSubmit}
        title="Alta de Empleado"
        confirmLabel="Registrar"
      >
        <ModalField label="Nombre completo *">
          <input className={inputClass} placeholder="Juan Pérez García" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
        </ModalField>
        <ModalField label="Puesto *">
          <select className={selectClass} value={form.puesto} onChange={(e) => setForm({ ...form, puesto: e.target.value })}>
            <option value="">Selecciona un puesto...</option>
            <option>Operador</option>
            <option>Mecánico</option>
            <option>Pipero</option>
            <option>Checador</option>
            <option>Ingeniero</option>
            <option>Administrativo</option>
          </select>
        </ModalField>
        <ModalField label="Teléfono">
          <input className={inputClass} placeholder="55 1234 5678" value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} />
        </ModalField>
        <ModalField label="Proyecto asignado">
          <select className={selectClass} value={form.proyecto} onChange={(e) => setForm({ ...form, proyecto: e.target.value })}>
            <option value="">Sin asignar</option>
            <option>Valle Sur</option>
            <option>Lerma Norte</option>
            <option>Toluca C2</option>
          </select>
        </ModalField>
      </Modal>
    </div>
  );
}
