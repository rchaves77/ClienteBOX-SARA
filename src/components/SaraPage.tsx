import React, { useState, useEffect, useRef } from 'react';
import { SaraImmersiveHero } from './SaraImmersiveHero';
import {
  MessageCircle,
  Clock,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  ChevronDown,
  Smartphone,
  FileBarChart2,
  Sparkles,
  ArrowRight,
  Zap,
  Users,
} from 'lucide-react';

interface SaraPageProps {
  onGoHome?: () => void;
}

const WHATSAPP_NUMBER = '5568992064951';
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Olá! Vim pela página da Sara e quero testar ela ao vivo no WhatsApp.'
);
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;
const CLIENTEBOX_LOGO_SRC = '/assets/aistudio/Editedimage_1786378619888_2310412d.png';

const demoMessages = [
  {
    sender: 'lead',
    time: '22:14',
    text: 'Boa noite! Vocês fazem avaliação neuropsicológica? Qual o valor?',
  },
  {
    sender: 'sara',
    time: '22:14',
    text: 'Olá! Que bom falar com você 😊 Aqui é a Sara, da clínica. Como posso te chamar?',
  },
  {
    sender: 'lead',
    time: '22:15',
    text: 'Sou a Camila, é pro meu filho de 8 anos.',
  },
  {
    sender: 'sara',
    time: '22:15',
    text: 'Prazer, Camila! Entendi, é pro seu filho. O que você tem observado nele que fez vocês procurarem a avaliação agora?',
  },
  {
    sender: 'sara',
    time: '22:15',
    text: 'Assim eu já te explico como funciona o nosso protocolo completo e as condições antes de te passar o agendamento.',
  },
];

const faqs = [
  {
    q: "A Sara parece um robô mandando aqueles menus de 'digite 1 ou 2'?",
    a: "Não. Ela conversa em linguagem natural, envia mensagens divididas em balões curtos, mostra o status de 'digitando...' e acolhe o paciente antes de falar de preço ou agendamento.",
  },
  {
    q: 'E se o paciente quiser falar com uma pessoa de verdade?',
    a: 'A Sara pausa o atendimento automático na hora que sua equipe assume a conversa ou quando identifica um caso específico (desconto, convênio diferente, reclamação), entregando o resumo pronto.',
  },
  {
    q: 'Preciso trocar o número de WhatsApp da minha clínica?',
    a: 'Não. Conectamos a Sara diretamente no número que sua clínica já utiliza hoje, sem perder seu histórico nem seus contatos.',
  },
  {
    q: 'Como funciona o teste de 14 dias?',
    a: 'Configuramos a Sara com a tabela de serviços, horários, endereço e regras da sua clínica. Você acompanha ela atendendo pacientes reais por 14 dias antes de seguir com a mensalidade.',
  },
  {
    q: 'Em quanto tempo ela fica pronta?',
    a: 'Após o envio do formulário rápido de informações da clínica, a implantação e os testes ficam prontos em média de 24h a 48h.',
  },
];

export default function SaraPage({ onGoHome }: SaraPageProps) {
  const [playing, setPlaying] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const sections = pageRef.current?.querySelectorAll('section:not(.sara-cinematic), footer');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('sara-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    sections?.forEach((section) => {
      section.classList.add('sara-reveal');
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const [visibleCount, setVisibleCount] = useState(1);
  const [isTyping, setIsTyping] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [lostLeads, setLostLeads] = useState(4);
  const [avgTicket, setAvgTicket] = useState(350);

  useEffect(() => {
    if (!playing || visibleCount >= demoMessages.length) return;

    const nextMsg = demoMessages[visibleCount];
    if (!nextMsg) return;
    const typingDelay = nextMsg.sender === 'sara' ? 900 : 400;
    const showDelay = nextMsg.sender === 'sara' ? 1800 : 1200;

    const t1 = setTimeout(() => {
      if (nextMsg.sender === 'sara') setIsTyping(true);
    }, typingDelay);

    const t2 = setTimeout(() => {
      setIsTyping(false);
      setVisibleCount((prev) => prev + 1);
    }, showDelay);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [visibleCount, playing]);

  const restartDemo = () => {
    setIsTyping(false);
    setVisibleCount(1);
  };

  const monthlyLoss = lostLeads * avgTicket;
  const annualLoss = monthlyLoss * 12;

  return (
    <div ref={pageRef} className="sara-immersive" data-motion={playing ? 'on' : 'off'}>
      <header className="sara-nav">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onGoHome?.();
          }}
          className="sara-wordmark"
          aria-label="Voltar para ClienteBox"
        >
          <span className="sara-brand-emblem" aria-hidden="true">
            <img src={CLIENTEBOX_LOGO_SRC} alt="" referrerPolicy="no-referrer" />
          </span>
          <span>
            <strong className="font-bold text-white">Cliente</strong>
            <strong className="sara-brand-box">Box</strong>
            <span> / Sara</span>
          </span>
        </a>
        <nav aria-label="Navegação da Sara">
          <a href="#como-funciona">Como funciona</a>
          <a href="#investimento">Investimento</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="sara-nav-cta"
        >
          Conhecer a Sara <ArrowRight size={15} />
        </a>
      </header>

      <SaraImmersiveHero
        whatsappLink={WHATSAPP_LINK}
        playing={playing}
        onToggleMotion={() => {
          setPlaying((p) => !p);
          setIsTyping(false);
        }}
      />

      {/* Conversation & Chat Demo Section */}
      <section
        id="como-funciona"
        className="sara-conversation relative overflow-hidden border-b border-white/10 px-6 pb-20 pt-16 md:pt-24"
      >
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[120px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              Secretária Comercial 24h para Clínicas e Negócios Locais
            </div>

            <span className="sara-eyebrow">01 / UMA CONVERSA QUE ACOLHE</span>
            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Sua clínica perde pacientes toda vez que{' '}
              <span className="text-emerald-400">demora para responder</span> no WhatsApp.
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              Conheça a <strong className="text-white">Sara</strong>: a secretária 24h que acolhe em
              segundos, explica seus serviços, apresenta valores e entrega o paciente pronto para sua
              equipe agendar — sem parecer robô.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-7 py-4 text-base font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
              >
                <MessageCircle className="h-5 w-5" />
                Testar a Sara agora no WhatsApp
              </a>
              <a
                href="#investimento"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-4 text-base font-semibold text-white transition hover:bg-white/10"
              >
                Ver planos e teste de 14 dias
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Teste gratuito de 14 dias
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Implantação em 24h–48h
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                No seu WhatsApp atual
              </span>
            </div>
          </div>

          {/* Interactive Chat Preview */}
          <div className="mx-auto w-full max-w-md rounded-3xl border border-white/15 bg-slate-900/90 p-4 shadow-2xl shadow-black/60 backdrop-blur">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-sm font-bold text-emerald-300">
                  S
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Sara • Atendimento 24h</p>
                  <p className="text-xs text-emerald-400">
                    {isTyping ? 'digitando...' : 'online agora'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={restartDemo}
                className="rounded-lg border border-white/10 px-2.5 py-1 text-xs text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                Repetir
              </button>
            </div>

            <div className="mt-4 flex min-h-[340px] flex-col gap-3">
              {demoMessages.slice(0, visibleCount).map((msg, idx) => (
                <div
                  key={idx}
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.sender === 'lead'
                      ? 'self-end rounded-tr-sm bg-emerald-600 text-white'
                      : 'self-start rounded-tl-sm border border-white/10 bg-slate-800 text-slate-100'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span
                    className={`mt-1 block text-right text-[10px] ${
                      msg.sender === 'lead' ? 'text-emerald-100/80' : 'text-slate-400'
                    }`}
                  >
                    {msg.time}
                  </span>
                </div>
              ))}

              {isTyping && (
                <div className="self-start rounded-2xl rounded-tl-sm border border-white/10 bg-slate-800 px-4 py-3">
                  <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" />
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 border-t border-white/10 pt-3 text-center text-xs text-slate-400">
              Simulação real às 22:14 — fora do horário comercial
            </div>
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="border-b border-white/10 bg-slate-900/50 px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Quanto custa deixar o WhatsApp sem resposta?
            </h2>
            <p className="mt-3 text-slate-400">
              Ajuste os números abaixo com a realidade aproximada da sua clínica.
            </p>
          </div>

          <div className="mt-12 grid items-center gap-8 rounded-3xl border border-white/10 bg-slate-950 p-8 md:grid-cols-2">
            <div className="space-y-6">
              <div>
                <div className="sara-calculator-label mb-2 flex justify-between gap-3 text-sm">
                  <span className="text-slate-300">
                    Pacientes perdidos por mês (demora / noite / fim de semana)
                  </span>
                  <span className="font-bold text-emerald-400 tabular-nums shrink-0">{lostLeads}</span>
                </div>
                <input
                  type="range"
                  aria-label="Pacientes perdidos por mês"
                  min={1}
                  max={20}
                  value={lostLeads}
                  onChange={(e) => setLostLeads(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="sara-calculator-label mb-2 flex justify-between gap-3 text-sm">
                  <span className="text-slate-300">
                    Ticket médio por atendimento ou avaliação
                  </span>
                  <span className="font-bold text-emerald-400 tabular-nums shrink-0">
                    R$ {avgTicket.toLocaleString('pt-BR')}
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="Ticket médio por atendimento"
                  min={150}
                  max={2000}
                  step={50}
                  value={avgTicket}
                  onChange={(e) => setAvgTicket(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6 text-center">
              <p className="text-sm font-medium uppercase tracking-wider text-emerald-300">
                Receita estimada deixada na mesa
              </p>
              <p className="mt-2 text-4xl font-extrabold text-white tabular-nums">
                R$ {monthlyLoss.toLocaleString('pt-BR')}
                <span className="text-lg font-normal text-slate-400">/mês</span>
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Isso equivale a cerca de{' '}
                <strong className="text-white tabular-nums">
                  R$ {annualLoss.toLocaleString('pt-BR')}/ano
                </strong>
                . Se a Sara recuperar 1 a 2 atendimentos no mês, ela já paga a própria mensalidade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              O que a Sara entrega no seu WhatsApp
            </h2>
            <p className="mt-3 text-slate-400">
              Construída e validada em clínicas reais — com foco em acolhimento, agendamento e
              controle humano.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Clock,
                title: 'Atendimento 24h em segundos',
                desc: 'Responde à noite, no horário de almoço, sábados, domingos e feriados enquanto o paciente ainda está interessado.',
              },
              {
                icon: Smartphone,
                title: 'Conversa humanizada',
                desc: 'Envia mensagens divididas em balões curtos, simula digitação e respeita o ritmo da conversa — sem menus travados.',
              },
              {
                icon: ShieldCheck,
                title: 'Regras e tabela da sua clínica',
                desc: 'Treinada com seus preços, formas de pagamento, convênios, endereços, profissionais e objeções mais comuns.',
              },
              {
                icon: Users,
                title: 'Passagem limpa para a equipe',
                desc: 'Coleta nome, quem será atendido, serviço e turno preferido, e pausa automaticamente quando um humano assume.',
              },
              {
                icon: FileBarChart2,
                title: 'Relatório fora do horário',
                desc: 'Acompanhamento mensal de quantas conversas a Sara atendeu quando sua recepção estava fechada.',
              },
              {
                icon: Zap,
                title: 'Implantação guiada',
                desc: 'Você não precisa mexer em código nem configurar nada. A ClienteBox entrega tudo pronto e testado.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 transition hover:border-emerald-500/30"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="investimento"
        className="border-y border-white/10 bg-slate-900/50 px-6 py-20"
      >
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Investimento transparente para colocar a Sara no ar
            </h2>
            <p className="mt-3 text-slate-400">
              Comece com <strong className="text-white">14 dias de teste</strong> para ver o resultado
              no seu próprio WhatsApp.
            </p>
          </div>

          <div className="mt-12 rounded-3xl border border-emerald-500/30 bg-slate-950 p-8 shadow-xl shadow-emerald-500/5 md:p-10">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Plano Completo ClienteBox
                </span>
                <h3 className="mt-4 text-2xl font-bold text-white">
                  Sara Secretária Comercial 24h
                </h3>
                <p className="mt-2 max-w-md text-sm text-slate-400">
                  Tudo incluso: configuração completa, prompt personalizado, conexão no seu número,
                  manutenção e ajustes contínuos.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 text-center md:min-w-[260px]">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Implantação (Setup único)
                </p>
                <p className="mt-1 text-3xl font-extrabold text-white tabular-nums">R$ 1.500</p>
                <p className="text-xs text-emerald-400">em até 12x na InfinitePay</p>
                <div className="my-4 border-t border-white/10" />
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Manutenção mensal
                </p>
                <p className="mt-1 text-2xl font-bold text-white tabular-nums">
                  R$ 489
                  <span className="text-sm font-normal text-slate-400">/mês</span>
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-3 border-t border-white/10 pt-8 sm:grid-cols-2">
              {[
                '14 dias de teste assistido',
                'Prompt treinado com suas regras e preços',
                'Balões separados + status digitando',
                'Pausa automática para atendimento humano',
                'Relatório mensal fora do horário',
                'Suporte direto com o time ClienteBox',
              ].map((feat, i) => (
                <div key={i} className="flex items-center gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-8 py-4 text-base font-bold text-slate-950 transition hover:bg-emerald-400 sm:w-auto"
              >
                Quero testar a Sara no meu WhatsApp
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="duvidas" className="px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-bold text-white">Dúvidas frequentes</h2>

          <div className="mt-10 space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60"
              >
                <button
                  type="button"
                  aria-expanded={openFaq === idx}
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-white sm:text-base"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                      openFaq === idx ? 'rotate-180 text-emerald-400' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="border-t border-white/5 px-6 pb-5 pt-3 text-sm leading-relaxed text-slate-400">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA & Footer */}
      <footer className="border-t border-white/10 bg-slate-950 px-6 py-12 text-center">
        <div className="mx-auto max-w-2xl">
          <h3 className="text-2xl font-bold text-white">
            Veja a Sara atendendo ao vivo antes de decidir
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            Mande uma mensagem agora e faça um teste real no WhatsApp com a nossa secretária
            comercial.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
            >
              <MessageCircle className="h-4 w-4" />
              Conversar com a Sara agora
            </a>
            {onGoHome && (
              <button
                type="button"
                onClick={onGoHome}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Voltar para a ClienteBox
              </button>
            )}
          </div>
          <p className="mt-8 inline-flex items-center justify-center gap-2 text-xs text-slate-400">
            <span className="inline-flex h-5 w-5 items-center justify-center overflow-hidden rounded bg-white p-0.5">
              <img
                src={CLIENTEBOX_LOGO_SRC}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </span>
            <span>
              © {new Date().getFullYear()} Cliente<strong className="sara-brand-box">Box</strong> •
              clientebox.com.br • Rio Branco, AC
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
}
