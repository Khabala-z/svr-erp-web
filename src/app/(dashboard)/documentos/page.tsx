"use client";

import React from 'react';
import { Plus, FileText, File, Image as ImageIcon, Download, Search, Filter, MoreVertical } from 'lucide-react';
import { documentos } from '@/lib/data';

export default function DocumentosPage() {
  const getIcon = (tipo: string) => {
    switch (tipo) {
      case 'Contrato': return <FileText className="w-6 h-6 text-blue-500" />;
      case 'ID': return <ImageIcon className="w-6 h-6 text-purple-500" />;
      case 'Factura': return <File className="w-6 h-6 text-green-500" />;
      default: return <FileText className="w-6 h-6 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">Documentación Digital</h1>
          <p className="text-slate-500 font-medium">Contratos, identificaciones, facturas y archivos técnicos.</p>
        </div>
        <button className="btn-primary flex items-center gap-2 w-fit">
          <Plus className="w-5 h-5" />
          Subir Archivo
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {documentos.map((doc) => (
          <div key={doc.id} className="card group hover:border-primary/30 transition-all p-5">
             <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-primary/5 transition-colors">
                   {getIcon(doc.tipo)}
                </div>
                <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors">
                   <MoreVertical className="w-5 h-5" />
                </button>
             </div>

             <h3 className="font-bold text-slate-900 text-sm mb-1 truncate" title={doc.nombre}>
                {doc.nombre}
             </h3>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
                {doc.tipo} • {doc.tamano}
             </p>

             <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                   <p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">Propietario</p>
                   <p className="text-[11px] font-bold text-slate-700">{doc.propietario}</p>
                </div>
                <button className="p-2 bg-slate-900 text-white rounded-lg hover:bg-primary transition-all">
                   <Download className="w-4 h-4" />
                </button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
