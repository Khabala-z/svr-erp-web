"use client";

import React, { useState } from 'react';
import { Banknote, CreditCard, Wallet, Download, CheckCircle2, Search, Printer } from 'lucide-react';
import { trabajadores } from '@/lib/data';
import { useToast } from '@/components/layout/Toast';

export default function NominaPage() {
  const { showToast } = useToast();
  const formatter = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });

  const [search, setSearch] = useState('');
  const [pagados, setPagados] = useState<Set<string>>(new Set());

  const totalFiscal = trabajadores.reduce((acc, t) => acc + t.sueldoFiscal, 0);
  const totalEfectivo = trabajadores.reduce((acc, t) => acc + t.sueldoEfectivo, 0);

  const filtered = trabajadores.filter(t =>
    t.nombre.toLowerCase().includes(search.toLowerCase()) ||
    t.puesto.toLowerCase().includes(search.toLowerCase())
  );

  const togglePagado = (id: string, nombre: string) => {
    setPagados(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        showToast(`↩️ Pago de ${nombre} marcado como pendiente.`, 'warning');
      } else {
        next.add(id);
        showToast(`✅ Pago de ${nombre} confirmado.`, 'success');
      }
      return next;
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">Gestión de Nómina</h1>
          <p className="text-slate-500 font-medium">Cálculo automático de sueldos mixtos, dispersión bancaria y sobres de efectivo.</p>
        </div>
        <div className="flex gap-2">
           <button onClick={() => showToast('🖨️ Imprimiendo sobres de efectivo...', 'success')} className="bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-50 transition-all">
              <Printer className="w-4 h-4 text-slate-400" />Imprimir Sobres
           </button>
           <button onClick={() => showToast('📥 Descargando layout SPEI para BBVA...', 'success')} className="btn-primary flex items-center gap-2">
              <Download className="w-4 h-4" />Layout Bancario
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-slate-900 text-white border-none shadow-xl shadow-slate-900/20">
           <p className="text-[10px] font-black uppercase tracking-widest text-white/50 mb-1">Total a Pagar Semana 17</p>
           <h2 className="text-3xl font-black">{formatter.format(totalFiscal + totalEfectivo)}</h2>
           <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center text-[10px] font-bold text-white/60">
              <span>{trabajadores.length} Trabajadores</span>
              <span className={`px-2 py-0.5 rounded ${pagados.size === trabajadores.length ? 'bg-green-500 text-white' : 'bg-primary text-white'}`}>
                {pagados.size === trabajadores.length ? 'Completado' : 'Pendiente'}
              </span>
           </div>
        </div>
        <div className="card">
           <div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center"><CreditCard className="w-5 h-5" /></div><span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Dispersión Tarjeta</span></div>
           <h3 className="text-2xl font-black text-slate-900">{formatter.format(totalFiscal)}</h3>
           <p className="text-xs text-slate-400 mt-1 font-medium">Transferencia SPEI Masiva</p>
        </div>
        <div className="card">
           <div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-orange-50 text-primary rounded-lg flex items-center justify-center"><Wallet className="w-5 h-5" /></div><span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Efectivo en Sobres</span></div>
           <h3 className="text-2xl font-black text-slate-900">{formatter.format(totalEfectivo)}</h3>
           <p className="text-xs text-slate-400 mt-1 font-medium">Requerido para el viernes</p>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
           <h3 className="font-bold text-slate-900">Detalle de Pagos</h3>
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Filtrar por nombre..." className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-primary/50" />
           </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Trabajador</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Método</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Fiscal (Tarjeta)</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Efectivo (Sobre)</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Total Neto</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center font-black text-[10px]">{t.avatar}</div>
                       <div><div className="font-bold text-slate-900 text-sm">{t.nombre}</div><div className="text-[10px] font-medium text-slate-500">{t.puesto}</div></div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded ${t.metodoPago === 'Tarjeta' ? 'bg-blue-100 text-blue-600' : t.metodoPago === 'Mixto' ? 'bg-purple-100 text-purple-600' : 'bg-orange-100 text-orange-600'}`}>
                      {t.metodoPago}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-sm font-semibold text-slate-600">{formatter.format(t.sueldoFiscal)}</td>
                  <td className="px-6 py-4 text-right text-sm font-semibold text-primary">{t.sueldoEfectivo > 0 ? formatter.format(t.sueldoEfectivo) : '—'}</td>
                  <td className="px-6 py-4 text-right text-sm font-black text-slate-900">{formatter.format(t.sueldoFiscal + t.sueldoEfectivo)}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => togglePagado(t.id, t.nombre)}
                      className={`p-1 rounded-lg transition-colors ${pagados.has(t.id) ? 'text-green-500 bg-green-50' : 'text-slate-300 hover:bg-green-50 hover:text-green-500'}`}
                      title={pagados.has(t.id) ? 'Marcar como pendiente' : 'Confirmar pago'}
                    >
                       <CheckCircle2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6 flex items-start gap-4">
         <div className="p-2 bg-primary text-white rounded-lg"><Banknote className="w-5 h-5" /></div>
         <div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Optimizando la entrega de sobres</h4>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
               El sistema detecta automáticamente quiénes tienen un esquema mixto. Al finalizar la semana, puedes imprimir los Recibos de Sobre con un solo clic, los cuales incluyen el desglose para el trabajador y el espacio para su firma, asegurando que no haya reclamos posteriores.
            </p>
         </div>
      </div>
    </div>
  );
}
