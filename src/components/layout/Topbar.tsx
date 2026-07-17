"use client";

import React, { useState, useRef, useEffect } from 'react';
import { 
  Bell, Mail, ShieldAlert, Check, Trash2, Clock, 
  ExternalLink, User, Settings, CheckCheck 
} from 'lucide-react';
import { useNotifications, Notification } from './NotificationContext';
import EmailPreviewModal from './EmailPreviewModal';

export default function Topbar() {
  const { 
    notifications, 
    unreadCount, 
    markAsRead, 
    markAllAsRead, 
    clearNotifications 
  } = useNotifications();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedEmail, setSelectedEmail] = useState<Notification | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNotificationClick = (notif: Notification) => {
    markAsRead(notif.id);
    if (notif.tipo === 'correo') {
      setSelectedEmail(notif);
      setDropdownOpen(false);
    }
  };

  return (
    <header className="h-16 border-b border-slate-200 bg-white sticky top-0 z-40 px-8 flex items-center justify-between">
      
      {/* Brand Title */}
      <div className="font-black text-slate-800 tracking-tight uppercase text-sm">
        SVR ERP <span className="text-slate-400 text-xs font-bold font-sans lowercase">v2.0</span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-6">
        
        {/* ── NOTIFICATIONS BELL ── */}
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-all relative cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white font-black text-[9px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-md animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Dropdown Box */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-3 w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 overflow-hidden animate-[fadeScaleIn_0.15s_ease-out]">
              
              {/* Dropdown Header */}
              <div className="bg-slate-950 text-white px-5 py-4 flex items-center justify-between">
                <div>
                  <h4 className="font-black text-sm uppercase tracking-wider">Centro de Alertas</h4>
                  <p className="text-[9px] text-slate-400 font-bold tracking-widest uppercase mt-0.5">
                    {unreadCount} no leídas
                  </p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={markAllAsRead}
                    className="p-1.5 hover:bg-white/10 rounded-lg text-white/70 hover:text-white transition-colors"
                    title="Marcar todo como leído"
                  >
                    <CheckCheck className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={clearNotifications}
                    className="p-1.5 hover:bg-white/10 rounded-lg text-red-400 hover:text-red-300 transition-colors"
                    title="Limpiar todo"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* List */}
              <div className="divide-y divide-slate-100 max-h-[320px] overflow-y-auto">
                {notifications.map((n) => (
                  <div 
                    key={n.id}
                    onClick={() => handleNotificationClick(n)}
                    className={`p-4 flex items-start gap-3 transition-colors cursor-pointer ${
                      n.leido ? 'bg-white opacity-75' : 'bg-primary/5 hover:bg-primary/10'
                    }`}
                  >
                    {/* Icon base on type */}
                    <div className={`p-2 rounded-xl shrink-0 ${
                      n.tipo === 'alerta' ? 'bg-red-50 text-red-500' :
                      n.tipo === 'correo' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'
                    }`}>
                      {n.tipo === 'alerta' && <ShieldAlert className="w-4.5 h-4.5" />}
                      {n.tipo === 'correo' && <Mail className="w-4.5 h-4.5" />}
                      {n.tipo === 'info' && <Check className="w-4.5 h-4.5" />}
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-0.5">
                      <div className="flex justify-between items-baseline gap-2">
                        <h5 className="text-xs font-black text-slate-800 leading-tight">
                          {n.titulo}
                        </h5>
                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest shrink-0">
                          {n.fecha}
                        </span>
                      </div>
                      <p className="text-[11px] font-medium text-slate-500 leading-normal">
                        {n.mensaje}
                      </p>
                      {n.tipo === 'correo' && (
                        <div className="pt-2">
                          <span className="inline-flex items-center gap-1 text-[9px] font-black text-blue-600 bg-blue-50 hover:bg-blue-100 px-2 py-1 rounded transition-colors uppercase tracking-widest">
                            <Mail className="w-3 h-3" /> Ver Correo Enviado <ExternalLink className="w-2.5 h-2.5" />
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {notifications.length === 0 && (
                  <div className="py-12 text-center text-slate-400 font-bold text-xs flex flex-col items-center justify-center gap-2">
                    <Bell className="w-8 h-8 opacity-20" />
                    <span>Sin notificaciones</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ── USER INFO ── */}
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="text-right">
            <div className="text-xs font-black text-slate-900 leading-none">Carlos SVR</div>
            <div className="text-[9px] text-slate-500 font-bold tracking-widest uppercase mt-1">CEO / Dueño</div>
          </div>
          <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-md hover:scale-105 transition-transform">
            CS
          </div>
        </div>

      </div>

      {/* Simulated Email Preview Modal */}
      {selectedEmail && (
        <EmailPreviewModal
          isOpen={!!selectedEmail}
          onClose={() => setSelectedEmail(null)}
          destinatario={selectedEmail.destinatario}
          asunto={selectedEmail.asunto}
          plantillaHtml={selectedEmail.plantillaHtml}
          fecha={selectedEmail.fecha}
        />
      )}

    </header>
  );
}
