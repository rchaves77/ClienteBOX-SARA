import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Pause, Play, Sparkles } from 'lucide-react';

export function SaraImmersiveHero({ whatsappLink, playing, onToggleMotion }: { whatsappLink: string; playing: boolean; onToggleMotion: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 190]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.83]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const animate = playing && !reduced;
  return (
    <section ref={ref} className="sara-cinematic" aria-labelledby="sara-title">
      <div className="sara-grid" aria-hidden="true"/>
      <motion.div className="sara-orbit-scene" style={animate ? { y, scale, opacity } : {}} aria-hidden="true">
        <div className="sara-halo"/>
        <div className="sara-orbit sara-orbit-one"/><div className="sara-orbit sara-orbit-two"/>
        <div className="sara-sphere"><div className="sara-sphere-core"/><div className="sara-sphere-shine"/><span>S</span></div>
        <div className="sara-signal sara-signal-one"><span/>Online. Mesmo às 22:14.</div>
        <div className="sara-signal sara-signal-two"><Sparkles size={13}/> Acolhimento em segundos</div>
      </motion.div>
      <div className="sara-hero-copy">
        <span className="sara-eyebrow"><span className="sara-online-dot"/> INTELIGÊNCIA QUE ACOLHE. 24 HORAS.</span>
        <h1 id="sara-title">Sua clínica descansa.<br/><span>A Sara continua.</span></h1>
        <p>A secretária comercial que transforma mensagens em acolhimento.<br className="sara-desktop-break"/> No seu WhatsApp. No tempo do seu paciente.</p>
        <div className="sara-hero-actions">
          <a className="sara-primary-cta" href={whatsappLink} target="_blank" rel="noopener noreferrer">Testar a Sara no WhatsApp <ArrowUpRight size={18}/></a>
          <a className="sara-secondary-cta" href="#como-funciona">Veja como ela conversa <ArrowDown size={16}/></a>
        </div>
        <div className="sara-hero-assurance"><span>14 dias de teste</span><i/><span>Seu número atual</span><i/><span>Controle humano</span></div>
      </div>
      <div className="sara-hero-bottom"><a href="#como-funciona"><ArrowDown size={15}/> ROLE PARA CONHECER</a><span>SARA / POR CLIENTEBOX</span><button onClick={onToggleMotion}>{playing ? <Pause size={12}/> : <Play size={12}/>} {playing ? 'Pausar animações' : 'Ativar animações'}</button></div>
    </section>
  );
}