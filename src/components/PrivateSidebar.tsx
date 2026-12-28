import React, { useEffect } from 'react';
import {
  LayoutDashboard,
  FileText,
  Sparkles,
  Globe,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
  ClipboardList,
  MessageSquare,
} from 'lucide-react';
import type { ActiveTab, Company } from '../types';

interface PrivateSidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  companies: Record<string, Company>;
  selectedCompanyId: string;
  setSelectedCompanyId: (id: string) => void;
  onPrintReport: () => void;
  onLogout: () => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  isCollapsed?: boolean;
  setIsCollapsed?: (collapsed: boolean) => void;
}

const items = [
  { id: 'admin', label: 'Painel de gestão', icon: LayoutDashboard },
  { id: 'crm', label: 'CRM WhatsApp', icon: MessageSquare },
  { id: 'report', label: 'Relatório executivo', icon: FileText },
  { id: 'prospecting', label: 'Prospecção e propostas', icon: Sparkles },
  { id: 'onboarding', label: 'Fichas e formulários', icon: ClipboardList },
] as const;

export const PrivateSidebar: React.FC<PrivateSidebarProps> = ({
  activeTab,
  setActiveTab,
  isOpen,
  setIsOpen,
  isCollapsed = true,
  setIsCollapsed,
  onLogout,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [isOpen, setIsOpen]);

  const navigate = (tab: ActiveTab) => {
    setActiveTab(tab);
    setIsOpen(false);
  };

  return (
    <>
      {isOpen && (
        <button
          type="button"
          className="cb-workspace-overlay print:hidden"
          aria-label="Fechar menu de gestão"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`cb-workspace-sidebar print:hidden ${isCollapsed ? 'is-compact' : ''} ${
          isOpen ? 'is-open' : ''
        }`}
        aria-label="Menu de gestão"
      >
        <div className="cb-sidebar-brand">
          <a
            href="/"
            aria-label="ClienteBox — início"
            onClick={(e) => {
              e.preventDefault();
              navigate('site');
            }}
          >
            <img
              src="/assets/aistudio/Editedimage_1786378619888_2310412d.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-lg bg-white p-0.5 object-cover object-top shrink-0 border border-[#f24822]/30"
            />
            <span>
              Cliente<strong className="text-[#f24822]">Box</strong>
            </span>
          </a>
          <button
            type="button"
            className="cb-sidebar-close"
            aria-label="Fechar menu"
            onClick={() => setIsOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <span className="cb-sidebar-caption">SEU ESPAÇO DE TRABALHO</span>

        <nav aria-label="Ferramentas de gestão">
          {items.map((item) => (
            <a
              key={item.id}
              href={`/${item.id}`}
              aria-label={item.label}
              aria-current={activeTab === item.id ? 'page' : undefined}
              title={item.label}
              onClick={(e) => {
                e.preventDefault();
                navigate(item.id);
              }}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="cb-sidebar-footer">
          <a
            href="/"
            title="Ver site público"
            onClick={(e) => {
              e.preventDefault();
              navigate('site');
            }}
          >
            <Globe size={18} />
            <span>Ver site público</span>
          </a>
          <a
            href="/sara"
            title="Conhecer a Sara"
            onClick={(e) => {
              e.preventDefault();
              navigate('sara');
            }}
          >
            <Sparkles size={18} />
            <span>Conhecer a Sara</span>
          </a>
          <button
            type="button"
            onClick={onLogout}
            title="Sair da área restrita"
            aria-label="Sair da área restrita"
          >
            <LogOut size={18} />
            <span>Encerrar sessão</span>
          </button>
          <button
            type="button"
            className="cb-sidebar-collapse"
            aria-label={isCollapsed ? 'Expandir menu' : 'Recolher menu'}
            onClick={() => setIsCollapsed?.(!isCollapsed)}
          >
            {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            <span>{isCollapsed ? 'Expandir menu' : 'Recolher menu'}</span>
          </button>
        </div>
      </aside>
    </>
  );
};
