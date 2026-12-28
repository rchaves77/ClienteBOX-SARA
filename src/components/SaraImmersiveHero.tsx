import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import { SaraVideoBanner } from './SaraVideoBanner';

interface SaraImmersiveHeroProps {
  whatsappLink: string;
  playing: boolean;
  onToggleMotion: () => void;
}

export function SaraImmersiveHero({
  whatsappLink,
  playing,
  onToggleMotion,
}: SaraImmersiveHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);
  const animate = playing && !reduced;

  return (
    <section
      ref={ref}
      className="sara-cinematic sara-cinematic--video"
      aria-labelledby="sara-title"
    >
      <div className="sara-grid" aria-hidden="true" />
      <motion.div style={animate ? { y, scale } : {}}>
        <SaraVideoBanner playing={playing} className="sara-hero-banner--bleed" />
      </motion.div>

      <div className="sara-hero-copy">
        <span className="sara-eyebrow">
          <span className="sara-online-dot" /> INTELIGÊNCIA QUE ACOLHE. 24 HORAS.
        </span>
        <h1 id="sara-title">
          Sua clínica descansa.
          <br />
          <span>A Sara continua.</span>
        </h1>
        <p>
          A secretária comercial que transforma mensagens em acolhimento.
          <br className="sara-desktop-break" /> No seu WhatsApp. No tempo do seu paciente.
        </p>
        <div className="sara-hero-actions">
          <a
            className="sara-primary-cta"
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Testar a Sara no WhatsApp <ArrowUpRight size={18} />
          </a>
          <a className="sara-secondary-cta" href="#como-funciona">
            Veja como ela conversa <ArrowDown size={16} />
          </a>
        </div>
        <div className="sara-hero-assurance">
          <span>14 dias de teste</span>
          <i />
          <span>Seu número atual</span>
          <i />
          <span>Controle humano</span>
        </div>
      </div>

      <div className="sara-hero-bottom">
        <a href="#como-funciona">
          <ArrowDown size={15} /> ROLE PARA CONHECER
        </a>
        <span className="sara-brand-signature">
          <img
            src="/assets/aistudio/Editedimage_1786378619888_2310412d.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
          />
          <span>
            SARA / POR CLIENTE<strong className="sara-brand-box">BOX</strong>
          </span>
        </span>
        <button type="button" onClick={onToggleMotion}>
          {playing ? <Pause size={12} /> : <Play size={12} />}{' '}
          {playing ? 'Pausar animações' : 'Ativar animações'}
        </button>
      </div>
    </section>
  );
}
