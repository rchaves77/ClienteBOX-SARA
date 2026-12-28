import { useWorkspace } from './WorkspaceContext';
import LandingPage2026 from './LandingPage2026';
import SaraPage from './SaraPage';
import { ServicesView } from './ServicesView';
import { PortfolioView } from './PortfolioView';
import { InstitutionalView } from './InstitutionalView';
import { AdminView } from './AdminView';
import { ExecutiveReportView } from './ExecutiveReportView';
import { ProspectingView } from './ProspectingView';
import { WhatsAppCrmView } from './WhatsAppCrmView';
import { PublicOnboardingForm } from './PublicOnboardingForm';
import { OnboardingSubmissionsViewer } from './OnboardingSubmissionsViewer';
import { LoginRestrictedView } from './LoginRestrictedView';
export function Login() {const w=useWorkspace();return <LoginRestrictedView onLoginSuccess={w.handleLoginSuccess} onReturnToPublicSite={()=>w.setActiveTab('site')} showToast={w.showToast}/>;}
export function HomeScreen(){const w=useWorkspace();return <LandingPage2026 onOpenAdmin={()=>w.setActiveTab('admin')} showToast={w.showToast} externalBriefingOpen={w.isBriefingModalOpen} setExternalBriefingOpen={w.setIsBriefingModalOpen}/>;}
export function SaraScreen(){return <SaraPage/>;}
export function ServicesScreen(){const w=useWorkspace();return <ServicesView onGoToDiagnostic={()=>w.setActiveTab('site')} onGoToOnboarding={()=>w.setActiveTab('onboarding')}/>;}
export function PortfolioScreen(){return <ServicesScreen/>;}
export function AdminScreen(){const w=useWorkspace();if(!w.isAuthenticated)return <Login/>;if(!w.isManager)return <p className="p-8">Acesso exclusivo para gestores. Abra seu Relatório Executivo.</p>;return <AdminView appState={w.appState} onUpdateCompany={w.handleUpdateCompany} onAddCompany={w.handleAddCompany} onDeleteCompany={w.handleDeleteCompany} onSelectCompany={w.handleSelectCompany} onViewReport={()=>w.setActiveTab('report')} onExportJson={w.handleExportJson} onImportJson={w.handleImportJson} showToast={w.showToast}/>;}
export function ReportScreen(){const w=useWorkspace();if(!w.isAuthenticated)return <Login/>;return w.selectedCompany?<ExecutiveReportView company={w.selectedCompany} showToast={w.showToast} onPrintReport={w.handlePrintReport} onUpdateCompany={w.handleUpdateCompany}/>:<p className="p-8">Cadastre uma empresa para visualizar o relatório.</p>;}
export function CrmScreen(){const w=useWorkspace();if(!w.isAuthenticated)return <Login/>;if(!w.isManager)return <p className="p-8">Acesso exclusivo para gestores. Abra seu Relatório Executivo.</p>;return <WhatsAppCrmView showToast={w.showToast} companies={w.appState.companies}/>;}
export function ProspectingScreen(){const w=useWorkspace();if(!w.isAuthenticated)return <Login/>;if(!w.isManager)return <p className="p-8">Acesso exclusivo para gestores. Abra seu Relatório Executivo.</p>;return <ProspectingView appState={w.appState} showToast={w.showToast} onAddCompany={w.handleAddCompany} onUpdateCompany={w.handleUpdateCompany} onSelectCompany={w.handleSelectCompany} onPrintReport={w.handlePrintReport}/>;}
export function OnboardingScreen(){const w=useWorkspace();return w.isAuthenticated&&w.isManager?<div className="p-6"><OnboardingSubmissionsViewer showToast={w.showToast} onAddCompany={w.handleAddCompany}/></div>:<PublicOnboardingForm showToast={w.showToast} onReturnToHome={()=>w.setActiveTab('site')}/>;}
