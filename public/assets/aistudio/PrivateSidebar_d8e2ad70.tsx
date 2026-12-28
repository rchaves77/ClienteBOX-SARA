import { useEffect } from 'react';
import { Link } from '@tanstack/react-router';
import { LayoutDashboard, FileText, Sparkles, Globe, LogOut, ChevronLeft, ChevronRight, X, ClipboardList, MessageSquare } from 'lucide-react';
import type { ActiveTab, Company } from '../../types';
interface PrivateSidebarProps {
 activeTab: ActiveTab; setActiveTab:(tab:ActiveTab)=>void; companies:Record<string,Company>; selectedCompanyId:string; setSelectedCompanyId:(id:string)=>void; onPrintReport:()=>void; onLogout:()=>void; isOpen:boolean; setIsOpen:(open:boolean)=>void; isCollapsed?:boolean; setIsCollapsed?:(collapsed:boolean)=>void;
}
const items = [
 {id:'admin', label:'Painel de gestão', icon:LayoutDashboard},
 {id:'crm',label:'CRM WhatsApp',icon:MessageSquare},
 {id:'report',label:'Relatório executivo',icon:FileText},
 {id:'prospecting',label:'Prospecção e propostas',icon:Sparkles},
 {id:'onboarding',label:'Fichas e formulários',icon:ClipboardList},
] as const;
export const PrivateSidebar = ({activeTab,isOpen,setIsOpen,isCollapsed=true,setIsCollapsed,onLogout}:PrivateSidebarProps) => {
 useEffect(()=>{if(!isOpen)return;const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setIsOpen(false);};document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close);},[isOpen,setIsOpen]);
 return <>
 {isOpen && <button className="cb-workspace-overlay" aria-label="Fechar menu de gestão" onClick={()=>setIsOpen(false)}/>}
 <aside className={`cb-workspace-sidebar ${isCollapsed?'is-compact':''} ${isOpen?'is-open':''}`} aria-label="Menu de gestão">
 <div className="cb-sidebar-brand"><Link to="/" aria-label="ClienteBox — início" onClick={()=>setIsOpen(false)}>CB<span>ClienteBox</span></Link><button className="cb-sidebar-close" aria-label="Fechar menu" onClick={()=>setIsOpen(false)}><X size={18}/></button></div>
 <span className="cb-sidebar-caption">SEU ESPAÇO DE TRABALHO</span>
 <nav aria-label="Ferramentas de gestão">{items.map(item=><Link key={item.id} to={`/${item.id}`} aria-label={item.label} aria-current={activeTab===item.id?'page':undefined} title={item.label} onClick={()=>setIsOpen(false)}><item.icon size={18}/><span>{item.label}</span></Link>)}</nav>
 <div className="cb-sidebar-footer"><Link to="/" title="Ver site público"><Globe size={18}/><span>Ver site público</span></Link><Link to="/sara" title="Conhecer a Sara"><Sparkles size={18}/><span>Conhecer a Sara</span></Link><button onClick={onLogout} title="Sair da área restrita" aria-label="Sair da área restrita"><LogOut size={18}/><span>Encerrar sessão</span></button><button className="cb-sidebar-collapse" aria-label={isCollapsed?'Expandir menu':'Recolher menu'} onClick={()=>setIsCollapsed?.(!isCollapsed)}>{isCollapsed?<ChevronRight size={18}/>:<ChevronLeft size={18}/>}<span>Recolher menu</span></button></div>
 </aside></>;
};
