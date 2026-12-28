import { createContext, useContext } from 'react';
import type { AppState, Company, ActiveTab } from '@/types';
export interface WorkspaceState {
 appState: AppState; selectedCompany: Company | undefined; isAuthenticated: boolean; isManager: boolean;
 setActiveTab: (tab: ActiveTab) => void; handleLoginSuccess: () => void;
 handleUpdateCompany: (company: Company) => Promise<void>; handleAddCompany: (company: Company) => Promise<void>;
 handleDeleteCompany: (id: string) => Promise<void>; handleSelectCompany: (id: string) => void;
 handleExportJson: () => void; handleImportJson: (value: string) => Promise<void>; handlePrintReport: () => void;
 showToast: (message: string, type?: 'success'|'info'|'error') => void;
 isBriefingModalOpen: boolean; setIsBriefingModalOpen: (open: boolean) => void;
}
export const WorkspaceContext = createContext<WorkspaceState | null>(null);
export function useWorkspace(): WorkspaceState { const state = useContext(WorkspaceContext); if (!state) throw new Error('Workspace unavailable'); return state; }
