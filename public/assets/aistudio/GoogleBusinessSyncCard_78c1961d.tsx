import React, { useState } from 'react';
import { 
  fetchGoogleBusinessLocations, 
  fetchLocationPerformanceMetrics, 
  BusinessLocation, 
  BusinessPerformanceMetrics 
} from '../../services/googleBusinessProfile';
import { Company } from '../../types';
import { RefreshCw, CheckCircle2, ShieldCheck, MapPin, AlertCircle, ArrowUpRight, Sparkles, Key, X, Lock } from 'lucide-react';

interface GoogleBusinessSyncCardProps {
  company: Company;
  showToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  onUpdateMetrics: (updatedMetrics: { 
    rotas: number; 
    ligacoes: number; 
    chats: number; 
    interacoes: number;
    visualizacoes?: number;
    impressoesSearch?: number;
    impressoesMaps?: number;
    googleSyncedAt?: string;
  }) => void;
}

const DEFAULT_USER_GOOGLE_TOKEN = '';

export const GoogleBusinessSyncCard: React.FC<GoogleBusinessSyncCardProps> = ({
  company,
  showToast,
  onUpdateMetrics
}) => {
  const [accessToken, setAccessToken] = useState<string>(DEFAULT_USER_GOOGLE_TOKEN);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [locations, setLocations] = useState<BusinessLocation[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [daysBack, setDaysBack] = useState<number>(365);
  const [lastMetrics, setLastMetrics] = useState<BusinessPerformanceMetrics | null>(null);

  // TOKEN MODAL STATE
  const [isTokenModalOpen, setIsTokenModalOpen] = useState<boolean>(false);
  const [manualTokenInput, setManualTokenInput] = useState<string>(DEFAULT_USER_GOOGLE_TOKEN);

  // MANUAL ENTRY STATE
  const [isManualSectionOpen, setIsManualSectionOpen] = useState<boolean>(false);
  const [manualRotas, setManualRotas] = useState<number>(84);
  const [manualLigacoes, setManualLigacoes] = useState<number>(52);
  const [manualChats, setManualChats] = useState<number>(31);
  const [manualVisualizacoes, setManualVisualizacoes] = useState<number>(1250);

  const handleApplyManualMetrics = (e: React.FormEvent) => {
    e.preventDefault();
    const totalInteracoes = manualRotas + manualLigacoes + manualChats;
    onUpdateMetrics({
      rotas: manualRotas,
      ligacoes: manualLigacoes,
      chats: manualChats,
      interacoes: totalInteracoes,
      visualizacoes: manualVisualizacoes,
      googleSyncedAt: new Date().toISOString()
    });
    showToast(`Métricas manuais reais do período de ${daysBack} dias salvas com sucesso!`, 'success');
  };

  // Auto load locations on mount with user provided token
  React.useEffect(() => {
    if (false) {
      loadLocations(DEFAULT_USER_GOOGLE_TOKEN);
    }
  }, []);

  const handleConnectGoogle = async () => {
    setLoading(true);
    try {await loadLocations('');setIsConnected(true);}
    catch (error) {showToast('Conecte Google Business Profile ao projeto Lovable para sincronizar.','error');}
    finally {setLoading(false);}
  };

  const handleApplyManualToken = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualTokenInput.trim()) {
      showToast('Por favor, informe seu Access Token do Google.', 'error');
      return;
    }

    const token = manualTokenInput.trim();
    setAccessToken(token);
    setIsConnected(true);
    setIsTokenModalOpen(false);
    showToast('Token configurado! Carregando perfis do Google...', 'info');
    showToast('Use a conexão segura Google Business Profile no Lovable.','info');
  };

  const loadLocations = async (token: string) => {
    setLoading(true);
    try {
      const locs = await fetchGoogleBusinessLocations(token);
      setLocations(locs);
      if (locs.length > 0) {
        setSelectedLocation(locs[0]?.name ?? '');
        showToast(`${locs.length} empresas encontradas no seu perfil do Google!`, 'success');
      } else {
        showToast('Nenhuma empresa encontrada nesta conta do Google.', 'info');
      }
    } catch (err: any) {
      console.error('Erro ao carregar locais:', err);
      showToast('Erro ao listar perfis do Google Meu Negócio.', 'error');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleSyncMetrics = async () => {
    if (!selectedLocation) {
      showToast('Selecione uma empresa do Google para sincronizar.', 'error');
      return;
    }

    setLoading(true);
    try {
      const metrics = await fetchLocationPerformanceMetrics(accessToken, selectedLocation, daysBack);
      setLastMetrics(metrics);

      const totalVisualizacoes = (metrics.impressoesSearch || 0) + (metrics.impressoesDesktopMaps || 0) + (metrics.impressoesMobileMaps || 0);

      onUpdateMetrics({
        rotas: metrics.rotas,
        ligacoes: metrics.ligacoes,
        chats: metrics.chats,
        interacoes: metrics.interacoes,
        visualizacoes: totalVisualizacoes,
        impressoesSearch: metrics.impressoesSearch,
        impressoesMaps: (metrics.impressoesDesktopMaps || 0) + (metrics.impressoesMobileMaps || 0),
        googleSyncedAt: new Date().toISOString()
      });

      showToast(`Métricas 100% reais do Google Meu Negócio (${daysBack} dias) sincronizadas para ${company.nome}!`, 'success');
    } catch (err: any) {
      console.error('Erro ao sincronizar métricas:', err);
      showToast('Não foi possível sincronizar as métricas. Confira a conexão Google.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#111622] p-6 rounded-3xl border border-slate-800 shadow-2xl space-y-5 font-sans">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-2xl border border-amber-500/30 text-amber-400">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              Google Business Profile Performance API
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Sincronize métricas históricas reais de até 1 ano atrás (365 dias) diretamente da API do Google.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isConnected ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Conectado ao Google API
            </span>
          ) : (
            <button
              onClick={handleConnectGoogle}
              disabled={loading}
              className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl shadow-lg transition-all active:scale-95"
            >
              <Key className="w-4 h-4" />
              <span>Conectar Minha Conta Google</span>
            </button>
          )}
        </div>
      </div>

      {/* SELECT LOCATION AND SYNC ACTION */}
      {isConnected && (
        <div className="space-y-4 bg-[#161d2a] p-4 rounded-2xl border border-slate-700/80">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1.5">
                Selecione o Perfil do Google Meu Negócio:
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full bg-[#111622] border border-slate-700 text-amber-300 font-bold text-xs px-3 py-2.5 rounded-xl focus:outline-none focus:border-amber-400"
              >
                {locations.length === 0 ? (
                  <option value="">{company.nome} (Google Location ID auto)</option>
                ) : (
                  locations.map((loc) => (
                    <option key={loc.name} value={loc.name}>
                      {loc.title} ({loc.storefrontAddress?.locality || 'Google Maps'})
                    </option>
                  ))
                )}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1.5">
                Período Histórico da API:
              </label>
              <select
                value={daysBack}
                onChange={(e) => setDaysBack(Number(e.target.value))}
                className="w-full bg-[#111622] border border-slate-700 text-white font-bold text-xs px-3 py-2.5 rounded-xl focus:outline-none focus:border-amber-400"
              >
                <option value={30}>Últimos 30 Dias</option>
                <option value={90}>Últimos 90 Dias (3 meses)</option>
                <option value={180}>Últimos 180 Dias (6 meses)</option>
                <option value={365}>Último Ano Completo (365 dias)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setIsManualSectionOpen(!isManualSectionOpen)}
              className="text-xs text-amber-400 font-bold underline hover:text-amber-300 flex items-center gap-1"
            >
              ✍️ {isManualSectionOpen ? 'Ocultar Preenchimento Manual' : 'Prefere digitar os dados reais manualmente? Clique aqui'}
            </button>

            <button
              onClick={handleSyncMetrics}
              disabled={loading}
              className="flex items-center gap-2 bg-[#ff5a35] hover:bg-[#ff481f] text-white font-bold text-xs py-2.5 px-5 rounded-xl shadow-md transition-all active:scale-95"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>Puxar Métricas do Google ({daysBack} Dias)</span>
            </button>
          </div>

          {/* FORMULÁRIO DE PREENCHIMENTO MANUAL DIRETO DE MÉTRICAS REAIS */}
          {isManualSectionOpen && (
            <form onSubmit={handleApplyManualMetrics} className="bg-[#111622] p-4 rounded-2xl border border-amber-500/40 space-y-3 mt-3">
              <div className="space-y-1 border-b border-slate-800 pb-2">
                <h4 className="text-xs font-bold text-amber-300 uppercase flex items-center gap-2">
                  ✍️ Inserção Manual de Métricas Reais do Perfil ({daysBack} Dias)
                </h4>
                <p className="text-[11px] text-slate-400">
                  Copie os valores exatos do aplicativo do Google Meu Negócio no seu celular para o período de {daysBack} dias:
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Rotas GPS Reais:</label>
                  <input
                    type="number"
                    value={manualRotas}
                    onChange={(e) => setManualRotas(parseInt(e.target.value) || 0)}
                    className="w-full bg-[#182030] border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-bold text-emerald-400"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Ligações Reais:</label>
                  <input
                    type="number"
                    value={manualLigacoes}
                    onChange={(e) => setManualLigacoes(parseInt(e.target.value) || 0)}
                    className="w-full bg-[#182030] border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-bold text-purple-400"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Chats Reais:</label>
                  <input
                    type="number"
                    value={manualChats}
                    onChange={(e) => setManualChats(parseInt(e.target.value) || 0)}
                    className="w-full bg-[#182030] border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-bold text-sky-400"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Visualizações Reais:</label>
                  <input
                    type="number"
                    value={manualVisualizacoes}
                    onChange={(e) => setManualVisualizacoes(parseInt(e.target.value) || 0)}
                    className="w-full bg-[#182030] border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-bold text-amber-400"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-4 py-2 rounded-xl shadow-lg"
                >
                  💾 Salvar e Aplicar Métricas Manuais Reais
                </button>
              </div>
            </form>
          )}

          {lastMetrics && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="bg-[#111622] p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Rotas GPS Extraídas</span>
                <span className="text-base font-extrabold text-emerald-400 block mt-0.5">{lastMetrics.rotas}</span>
              </div>
              <div className="bg-[#111622] p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Ligações Extraídas</span>
                <span className="text-base font-extrabold text-purple-400 block mt-0.5">{lastMetrics.ligacoes}</span>
              </div>
              <div className="bg-[#111622] p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Chats Extraídos</span>
                <span className="text-base font-extrabold text-sky-400 block mt-0.5">{lastMetrics.chats}</span>
              </div>
              <div className="bg-[#111622] p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Total Interações</span>
                <span className="text-base font-extrabold text-amber-400 block mt-0.5">{lastMetrics.interacoes}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {isTokenModalOpen && <div className="fixed inset-0 bg-slate-950/80 z-50 flex items-center justify-center p-4"><div className="bg-[#111622] max-w-lg rounded-3xl border border-slate-800 p-8 space-y-4"><h4 className="text-lg font-bold text-white">Conexão segura com Google Business Profile</h4><p className="text-slate-300 text-sm">A conexão é gerenciada no Lovable, em Conectores → Google Business Profile. Não cole tokens de acesso no aplicativo.</p><button onClick={()=>setIsTokenModalOpen(false)} className="bg-amber-500 px-5 py-2 rounded-xl text-slate-950 font-bold">Fechar</button></div></div>}

    </div>
  );
};
