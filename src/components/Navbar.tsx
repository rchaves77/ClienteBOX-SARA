import React from 'react';
import { Menu, Sun, Moon, ArrowUpRight } from 'lucide-react';
import type { ActiveTab, Company } from '../types';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  companies: Record<string, Company>;
  selectedCompanyId: string;
  setSelectedCompanyId: (id: string) => void;
  onPrintReport: () => void;
  isAuthenticated: boolean;
  onLogout: () => void;
  isSidebarOpen?: boolean;
  setIsSidebarOpen?: (open: boolean) => void;
  theme?: 'dark' | 'light';
  onToggleTheme?: () => void;
  fontSizePercent?: number;
  onIncreaseFontSize?: () => void;
  onDecreaseFontSize?: () => void;
  onOpenBriefingModal?: () => void;
}

const names: Partial<Record<ActiveTab, string>> = {
  admin: 'Painel de gestão',
  crm: 'CRM WhatsApp',
  report: 'Relatório executivo',
  prospecting: 'Prospecção e propostas',
  onboarding: 'Fichas e formulários',
  services: 'Serviços e soluções',
  portfolio: 'Portfólio',
};

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  companies,
  selectedCompanyId,
  setSelectedCompanyId,
  isAuthenticated,
  isSidebarOpen,
  setIsSidebarOpen,
  theme = 'dark',
  onToggleTheme,
  fontSizePercent = 100,
  onIncreaseFontSize,
  onDecreaseFontSize,
}) => (
  <header className="cb-workspace-header print:hidden">
    <div className="cb-workspace-heading">
      {isAuthenticated && (
        <button
          type="button"
          className="cb-workspace-menu"
          aria-label="Abrir menu de gestão"
          aria-expanded={isSidebarOpen}
          onClick={() => setIsSidebarOpen?.(!isSidebarOpen)}
        >
          <Menu size={20} />
        </button>
      )}
      <div>
        <span className="cb-workspace-overline">
          CLIENTEBOX / {isAuthenticated ? 'ESPAÇO DE TRABALHO' : 'BEM-VINDO'}
        </span>
        <p>{names[activeTab] ?? 'ClienteBox'}</p>
      </div>
    </div>

    <div className="cb-workspace-actions">
      {isAuthenticated && Object.keys(companies).length > 0 && (
        <select
          aria-label="Empresa ativa"
          value={selectedCompanyId}
          onChange={(e) => setSelectedCompanyId(e.target.value)}
        >
          {Object.values(companies).map((c) => (
            <option key={c.id} value={c.id}>
              {c.nome}
            </option>
          ))}
        </select>
      )}

      <a
        href="/sara"
        className="cb-workspace-sara"
        onClick={(e) => {
          e.preventDefault();
          setActiveTab('sara');
        }}
      >
        Sara <ArrowUpRight size={14} />
      </a>

      <details className="cb-display-settings">
        <summary aria-label="Opções de aparência">
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </summary>
        <div>
          <button type="button" onClick={onToggleTheme}>
            Tema {theme === 'dark' ? 'claro' : 'escuro'}
          </button>
          <div className="cb-font-controls">
            <button
              type="button"
              onClick={onDecreaseFontSize}
              aria-label="Diminuir tamanho das letras"
            >
              A−
            </button>
            <span>{fontSizePercent}%</span>
            <button
              type="button"
              onClick={onIncreaseFontSize}
              aria-label="Aumentar tamanho das letras"
            >
              A+
            </button>
          </div>
        </div>
      </details>
    </div>
  </header>
);
