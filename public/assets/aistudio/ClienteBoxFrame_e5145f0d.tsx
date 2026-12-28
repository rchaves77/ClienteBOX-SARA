import { useNavigate, useLocation } from '@tanstack/react-router';
import { supabase } from '@/integrations/supabase/client';
import { apiFetch, hydrateCloudCache, cloudStorage } from '@/lib/clientebox-api';
import { WorkspaceContext } from './WorkspaceContext';
import React, { useState, useEffect, type ReactNode } from 'react';
import { Navbar } from './Navbar';
import LandingPage2026 from './LandingPage2026';
import SaraPage from './SaraPage';
import { InstitutionalView } from './InstitutionalView';
import { PortfolioView } from './PortfolioView';
import { ServicesView } from './ServicesView';
import { AdminView } from './AdminView';
import { ExecutiveReportView } from './ExecutiveReportView';
import { ProspectingView } from './ProspectingView';
import { LoginRestrictedView } from './LoginRestrictedView';
import { PublicOnboardingForm } from './PublicOnboardingForm';
import { OnboardingSubmissionsViewer } from './OnboardingSubmissionsViewer';
import { WhatsAppCrmView } from './WhatsAppCrmView';
import { PrivateSidebar } from './PrivateSidebar';
import { Toast } from './Toast';
import { AppState, Company, ActiveTab, ToastMessage } from '../../types';
import { defaultState, STORAGE_KEY } from '../../data/defaultData';

const AUTH_KEY = 'clientebox_auth_session';
const THEME_KEY = 'clientebox_theme_preference';
const FONTSIZE_PERCENT_KEY = 'clientebox_fontsize_percent';

export default function ClienteBoxFrame({children}: {children: ReactNode}) {
  const navigate = useNavigate();
  const pathname = useLocation().pathname;
  const activeTab = (pathname === '/' ? 'site' : pathname.slice(1)) as ActiveTab;
  const setActiveTab = (tab: ActiveTab) => { void navigate({ to: (tab === 'site' ? '/' : `/${tab}`) as never }); };
  const [cloudReady, setCloudReady] = useState(false);

  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(true);
  const [isBriefingModalOpen, setIsBriefingModalOpen] = useState<boolean>(false);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return (localStorage.getItem(THEME_KEY) as 'dark' | 'light') || 'dark';
    } catch {
      return 'dark';
    }
  });

  const [fontSizePercent, setFontSizePercent] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(FONTSIZE_PERCENT_KEY);
      return saved ? Number(saved) : 100;
    } catch {
      return 100;
    }
  });

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isManager,setIsManager]=useState(false);
  const [appState, setAppState] = useState<AppState>({ companies: {}, selectedCompanyId: '' });
  useEffect(() => {
    let alive = true;
    async function load() {
      const { data } = await supabase.auth.getSession();
      if (!data.session) { if(alive) {setIsAuthenticated(false);setCloudReady(true);} return; }
      try {
        const account=await apiFetch('/api/auth/me').then(r=>r.json());
        if(account.isManager)await hydrateCloudCache();
        if(alive)setIsManager(account.isManager);
        const companies = await apiFetch('/api/companies').then(r => r.json());
        if(alive) { setAppState({companies, selectedCompanyId: Object.keys(companies)[0] ?? ''}); setIsAuthenticated(true); setCloudReady(true); }
      } catch { if(alive) { setIsAuthenticated(false);setCloudReady(true); } }
    }
    void load();
    const {data: listener} = supabase.auth.onAuthStateChange(event => { if(event === 'SIGNED_OUT'){cloudStorage.clear();setIsAuthenticated(false);setAppState({companies:{},selectedCompanyId:''});} else if(event==='SIGNED_IN'||event==='USER_UPDATED')setTimeout(() => {void load();},0); });
    const onError = (event: Event) => showToast((event as CustomEvent<string>).detail,'error');
    window.addEventListener('cloud_save_error',onError);
    return () => {alive=false;listener.subscription.unsubscribe();window.removeEventListener('cloud_save_error',onError);};
  }, []);

  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      document.documentElement.style.fontSize = `${fontSizePercent}%`;
      localStorage.setItem(FONTSIZE_PERCENT_KEY, String(fontSizePercent));
    } catch (e) {
      console.error('Erro ao aplicar tamanho de fonte no DOM:', e);
    }
  }, [fontSizePercent]);

  useEffect(() => {
    try {
      if (theme === 'light') {
        document.documentElement.classList.add('theme-light');
      } else {
        document.documentElement.classList.remove('theme-light');
      }
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      console.error('Erro ao sincronizar tema no DOM:', e);
    }
  }, [theme]);

  const handleToggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    showToast(`Modo ${nextTheme === 'light' ? 'Claro' : 'Escuro'} ativado.`, 'info');
  };

  const handleIncreaseFontSize = () => {
    setFontSizePercent((prev) => {
      const next = prev >= 150 ? 150 : prev + 15;
      showToast(`Tamanho das letras aumentado para ${next}%`, 'info');
      return next;
    });
  };

  const handleDecreaseFontSize = () => {
    setFontSizePercent((prev) => {
      const next = prev <= 85 ? 85 : prev - 15;
      showToast(`Tamanho das letras ajustado para ${next}%`, 'info');
      return next;
    });
  };

  const handleLoginSuccess = () => { setActiveTab('admin'); };
  const handleLogout = () => { cloudStorage.clear();void supabase.auth.signOut();setIsAuthenticated(false);setAppState({companies:{},selectedCompanyId:''});setActiveTab('site');showToast('Sessão encerrada.','info'); };

  const showToast = (title: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({
      id: String(Date.now()),
      title,
      type
    });
  };

  const handleUpdateCompany = async (company: Company) => {
    try { await apiFetch('/api/companies',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(company)});setAppState(prev=>({...prev,companies:{...prev.companies,[company.id]:company}})); }
    catch(error) {showToast(String(error),'error');throw error;}
  };
  const handleAddCompany = async (company: Company) => {
    await handleUpdateCompany(company);setAppState(prev=>({...prev,selectedCompanyId:company.id}));showToast(`Empresa "${company.nome}" cadastrada.`,'success');
  };
  const handleDeleteCompany = async (id: string) => {
    try {await apiFetch(`/api/companies/${id}`,{method:'DELETE'});setAppState(prev=>{const companies={...prev.companies};delete companies[id];return {companies,selectedCompanyId:Object.keys(companies)[0]??''};});showToast('Empresa removida.','info');}
    catch(error) {showToast(String(error),'error');}
  };
  const handleSelectCompany = (id: string) => {
    setAppState((prev) => ({
      ...prev,
      selectedCompanyId: id
    }));
  };

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(appState, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `clientebox_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Backup JSON exportado com sucesso!', 'success');
  };

  const handleImportJson = async (jsonStr: string) => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (parsed && parsed.companies && parsed.selectedCompanyId) {
        for (const company of Object.values(parsed.companies)) await handleUpdateCompany(company as Company);
        setAppState(parsed);
        showToast('Dados de empresas importados com sucesso!', 'success');
      } else {
        showToast('Formato JSON de backup inválido.', 'error');
      }
    } catch (e) {
      showToast('Erro ao ler arquivo JSON.', 'error');
    }
  };

  const handlePrintReport = () => {
    window.print();
  };

  const selectedCompany = appState.companies[appState.selectedCompanyId] || Object.values(appState.companies)[0];

  const isPrivateArea = isAuthenticated && (activeTab === 'admin' || activeTab === 'report' || activeTab === 'prospecting' || activeTab === 'onboarding' || activeTab === 'crm');
  const isStandalonePublicPage = activeTab === 'site' || (activeTab as string) === 'sara';

  const themeContainerClass = theme === 'light' ? 'theme-light bg-slate-50 text-slate-900' : 'bg-[#0b0e14] text-slate-100';

  const value = {appState,selectedCompany,isAuthenticated,isManager,setActiveTab,handleLoginSuccess,handleUpdateCompany,handleAddCompany,handleDeleteCompany,handleSelectCompany,handleExportJson,handleImportJson,handlePrintReport,showToast,isBriefingModalOpen,setIsBriefingModalOpen};
  if (!cloudReady && !isStandalonePublicPage) return <div className="min-h-screen bg-[#0b0e14] text-white grid place-items-center">Carregando ClienteBox…</div>;
  return (<WorkspaceContext.Provider value={value}>
    <div className={`min-h-screen flex flex-col font-sans transition-all ${themeContainerClass} ${isPrivateArea ? "cb-workspace" : ""}`}>
      {!isStandalonePublicPage && (
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          companies={appState.companies}
          selectedCompanyId={appState.selectedCompanyId}
          setSelectedCompanyId={handleSelectCompany}
          onPrintReport={handlePrintReport}
          isAuthenticated={isAuthenticated}
          onLogout={handleLogout}
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          fontSizePercent={fontSizePercent}
          onIncreaseFontSize={handleIncreaseFontSize}
          onDecreaseFontSize={handleDecreaseFontSize}
          onOpenBriefingModal={() => setIsBriefingModalOpen(true)}
        />
      )}

      {isPrivateArea ? (
        <div className="flex-1 flex">
          <PrivateSidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            companies={appState.companies}
            selectedCompanyId={appState.selectedCompanyId}
            setSelectedCompanyId={handleSelectCompany}
            onPrintReport={handlePrintReport}
            onLogout={handleLogout}
            isOpen={isSidebarOpen}
            setIsOpen={setIsSidebarOpen}
            isCollapsed={isSidebarCollapsed}
            setIsCollapsed={setIsSidebarCollapsed}
          />

          <main className={`cb-workspace-main flex-1 transition-all duration-300 ${isSidebarCollapsed ? 'lg:pl-20' : 'lg:pl-72'}`}>
            {children}
          </main>
        </div>
      ) : (
        <main className="flex-1">
          {children}
        </main>
      )}

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  </WorkspaceContext.Provider>);
}
