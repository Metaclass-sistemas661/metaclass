import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Layers,
  BarChart3,
  Users,
  Code2,
  Star,
  TrendingUp,
  Scissors,
  Stethoscope,
  Calendar,
  FileText,
  Smartphone,
  Lock,
  Activity,
  ExternalLink,
  Rocket,
  Database,
  Cpu,
  Bot,
} from 'lucide-react'

/* ─── ANIMATION VARIANTS ────────────────────────────────── */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
}
const fadeLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 1, ease: EASE } },
}
const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
}
const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: EASE } },
}

/* ─── ANIMATED COUNTER ──────────────────────────────────── */
function useCountUp(end: number, duration = 2000, start = false) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime: number | null = null
    let raf: number
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * end))
      if (progress < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [end, duration, start])
  return value
}

function useInView(threshold = 0.3) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setInView(true); obs.disconnect() }
      },
      { threshold },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

/* ─── CLINICNEST PLANS (real data from clinicnest.metaclass.com.br) ── */
const clinicNestPlans = [
  {
    name: 'Starter',
    desc: 'Profissional iniciante',
    priceMonth: 'R$67,42',
    priceYear: 'R$809,00/ano',
    features: ['1 profissional', 'Até 100 pacientes', 'Prontuário básico', 'IA Essencial — 10/dia', 'Portal do paciente'],
    popular: false,
  },
  {
    name: 'Solo',
    desc: 'Profissional autônomo',
    priceMonth: 'R$119,93',
    priceYear: 'R$1.439,10/ano',
    features: ['1 profissional + 1 admin', 'Até 500 pacientes', 'Prontuário SOAP completo', 'Convênios e TISS', 'IA Clínica — 25/dia'],
    popular: false,
  },
  {
    name: 'Clínica',
    desc: 'Clínicas com equipe',
    priceMonth: 'R$217,43',
    priceYear: 'R$2.609,10/ano',
    features: ['Até 5 profissionais', 'Agendamentos ilimitados', 'Odontograma + Periograma', 'TISS médico + GTO', 'IA Avançada — 60/dia'],
    popular: true,
  },
  {
    name: 'Premium',
    desc: 'Policlínicas e centros',
    priceMonth: 'R$299,92',
    priceYear: 'R$3.599,00/ano',
    features: ['Profissionais ilimitados', 'RBAC (11 perfis) + Auditoria', 'Assinatura Digital', 'IA Ilimitada', 'API REST + FHIR R4'],
    popular: false,
  },
]

/* ─── METRICS SECTION ────────────────────────────────────── */
function MetricsSection() {
  const { ref, inView } = useInView(0.3)
  const projetos = useCountUp(50, 2000, inView)
  const clientes = useCountUp(30, 2000, inView)
  const uptime = useCountUp(99, 1800, inView)
  const satisfacao = useCountUp(98, 2000, inView)

  const metrics = [
    { value: `+${projetos}`, label: 'Projetos entregues', caption: 'Sistemas críticos em produção' },
    { value: `+${clientes}`, label: 'Clientes ativos', caption: 'Em 8 segmentos de mercado' },
    { value: `${uptime}.8%`, label: 'Uptime médio', caption: 'Monitorado 24/7 com SLA' },
    { value: `${satisfacao}%`, label: 'Satisfação', caption: 'Avaliação pós-projeto' },
  ]

  return (
    <section ref={ref} className="relative py-28 bg-gradient-to-br from-slate-950 via-[#091828] to-slate-900 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(96,165,250,0.9) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-brand-blue/6 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <p className="text-xs font-bold text-brand-blue uppercase tracking-widest mb-4">
            Números que comprovam
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white leading-tight">
            Resultados que{' '}
            <span className="bg-gradient-to-r from-brand-blue via-blue-300 to-sky-300 bg-clip-text text-transparent">
              falam por si
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={{ ...scaleIn, visible: { ...scaleIn.visible, transition: { ...scaleIn.visible.transition, delay: i * 0.15 } } }}
              className="bg-slate-900/50 backdrop-blur-sm px-6 py-10 flex flex-col items-center text-center hover:bg-slate-800/60 transition-colors duration-300"
            >
              <div
                className="font-display font-extrabold leading-none mb-3 bg-gradient-to-br from-white via-brand-blue/80 to-brand-blue bg-clip-text text-transparent"
                style={{ fontSize: 'clamp(2.6rem, 5vw, 4.5rem)' }}
              >
                {m.value}
              </div>
              <div className="text-white text-sm font-bold mb-1">{m.label}</div>
              <div className="text-white/55 text-[11px]">{m.caption}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── HOME PAGE ──────────────────────────────────────────── */
export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="pt-20">

        {/* ══════════════════════════════════════════════════
            SECTION 1 — HERO (full viewport)
           ══════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-[#091522] to-slate-950" style={{ minHeight: '92vh' }}>
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(96,165,250,0.9) 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          />
          <div className="absolute -top-32 -right-32 w-[580px] h-[580px] rounded-full bg-brand-blue/8 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -left-16 w-[420px] h-[420px] rounded-full bg-blue-900/18 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center" style={{ minHeight: '92vh' }}>
            <div className="w-full grid lg:grid-cols-12 gap-12 items-center py-24">
              {/* Texto */}
              <motion.div
                className="lg:col-span-7 flex flex-col"
                initial="hidden" animate="visible"
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.2 } } }}
              >
                <motion.div variants={fadeUp} className="inline-flex self-start items-center gap-2 rounded-full border border-brand-blue/30 bg-brand-blue/10 px-4 py-1.5 text-xs font-semibold text-brand-blue mb-7 tracking-wide">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse" />
                  Portfólio de Sistemas · Metaclass Tecnologia
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  className="font-display font-extrabold text-white leading-[1.07] mb-6"
                  style={{ fontSize: 'clamp(2rem, 4.2vw, 3.5rem)' }}
                >
                  Soluções SaaS construídas com{' '}
                  <span className="bg-gradient-to-r from-brand-blue via-blue-300 to-sky-300 bg-clip-text text-transparent">
                    padrão enterprise e resultado real
                  </span>
                </motion.h1>

                <motion.p variants={fadeUp} className="text-white/80 text-base lg:text-lg leading-relaxed mb-9 max-w-xl">
                  Somos a Metaclass — empresa de tecnologia que desenvolve plataformas SaaS verticais e atua como parceiro técnico para sistemas críticos. Do discovery ao go-live, entregamos com método, transparência e resultado.
                </motion.p>

                <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-10">
                  <a
                    href="#portfolio"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-blue to-blue-400 text-slate-950 px-7 py-3.5 rounded-full font-bold text-sm hover:shadow-xl hover:shadow-brand-blue/30 hover:scale-[1.02] transition-all duration-300"
                  >
                    Ver nossos sistemas
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="/contato"
                    className="inline-flex items-center gap-2 border border-white/25 text-white/85 px-7 py-3.5 rounded-full font-semibold text-sm hover:border-white/50 hover:text-white transition-all duration-300"
                  >
                    Falar com especialista
                  </a>
                </motion.div>

                <motion.div variants={fadeUp} className="flex gap-6 sm:gap-8 border-t border-white/15 pt-6">
                  {[
                    { value: '+50', label: 'Projetos' },
                    { value: '99.8%', label: 'Uptime' },
                    { value: '24/7', label: 'Suporte' },
                    { value: 'LGPD', label: 'Conformidade' },
                  ].map((st) => (
                    <div key={st.label}>
                      <div className="font-display text-2xl font-bold text-brand-blue">{st.value}</div>
                      <div className="text-white/60 text-xs mt-0.5">{st.label}</div>
                    </div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Visual — Portfólio Cards */}
              <motion.div
                className="hidden lg:flex lg:col-span-5 flex-col gap-4"
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
              >
                {/* BeautyGest mini */}
                <div className="rounded-2xl bg-[#0d1b2a] border border-sky-400/20 p-5 shadow-2xl hover:border-sky-400/40 transition-all duration-500">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-400/15 flex items-center justify-center">
                      <Scissors className="w-5 h-5 text-sky-400" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm">BeautyGest</div>
                      <div className="text-white/40 text-[10px]">Gestão para Beleza & Estética</div>
                    </div>
                    <div className="ml-auto flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                      <span className="text-white/70 text-xs font-bold">4.9</span>
                    </div>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {['Agenda', 'CRM', 'Comissões', 'Financeiro'].map(t => (
                      <span key={t} className="text-[10px] text-sky-300/70 border border-sky-400/20 rounded-full px-2 py-0.5">{t}</span>
                    ))}
                  </div>
                </div>

                {/* ClinicNest mini */}
                <div className="rounded-2xl bg-[#0d1b2a] border border-teal-400/20 p-5 shadow-2xl hover:border-teal-400/40 transition-all duration-500">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-400/15 flex items-center justify-center">
                      <Stethoscope className="w-5 h-5 text-teal-400" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm">ClinicNest</div>
                      <div className="text-white/40 text-[10px]">Médico + Odonto + Multiprofissional</div>
                    </div>
                    <div className="ml-auto flex items-center gap-1">
                      <span className="text-[10px] text-teal-400 font-bold border border-teal-400/30 rounded-full px-2 py-0.5">+500 clínicas</span>
                    </div>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {['Prontuário SOAP', 'TISS', 'Odontograma', 'IA'].map(t => (
                      <span key={t} className="text-[10px] text-teal-300/70 border border-teal-400/20 rounded-full px-2 py-0.5">{t}</span>
                    ))}
                  </div>
                </div>

                {/* Em breve */}
                <div className="rounded-2xl bg-[#0d1b2a] border border-white/10 p-5 shadow-2xl opacity-60">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                      <Rocket className="w-5 h-5 text-white/40" />
                    </div>
                    <div>
                      <div className="text-white/50 font-bold text-sm">Mais produtos em breve</div>
                      <div className="text-white/30 text-[10px]">Pet Shop · Academias · Varejo</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            SECTION 2 — TRUST STRIP
           ══════════════════════════════════════════════════ */}
        <section className="py-10 bg-slate-950 border-y border-slate-800">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-white/40 text-sm font-medium">
              {['CI/CD nativo', '·', 'Segurança & LGPD', '·', 'SLA garantido', '·', 'Squads dedicados', '·', 'Discovery estruturado', '·', 'Observabilidade'].map((t, i) => (
                <span key={i} className={t === '·' ? 'text-white/15 text-lg' : ''}>{t}</span>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ══════════════════════════════════════════════════
            SECTION 3 — MÉTRICAS
           ══════════════════════════════════════════════════ */}
        <MetricsSection />

        {/* ══════════════════════════════════════════════════
            SECTION 4 — QUEM SOMOS (breve)
           ══════════════════════════════════════════════════ */}
        <section className="py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeLeft}>
                <div className="text-sm font-semibold text-brand-blue uppercase tracking-wide">Nossa proposta</div>
                <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold leading-tight">
                  Tecnologia que resolve um{' '}
                  <span className="text-brand-blue">problema de negócio real</span>
                </h2>
                <p className="mt-5 text-gray-600 text-lg leading-relaxed">
                  Na Metaclass, começamos com diagnóstico, entregamos com governança e sustentamos com SLA.
                  Isso transforma software de custo em ativo estratégico — com retorno mensurável.
                </p>
                <p className="mt-4 text-gray-600 leading-relaxed">
                  Além de parceiro técnico para projetos enterprise, somos criadores de plataformas SaaS verticais
                  que nascem da mesma metodologia e crescem com os negócios dos nossos clientes.
                </p>
                <div className="mt-8">
                  <a href="/quem-somos" className="inline-flex items-center gap-2 font-bold text-brand-blue hover:underline">
                    Conheça nossa história <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
                variants={staggerContainer}
                className="grid grid-cols-2 gap-4"
              >
                {[
                  { icon: Code2, title: 'Código com padrão', text: 'Review, testes e CI/CD em cada entrega.' },
                  { icon: ShieldCheck, title: 'Zero surpresas', text: 'Reporting executivo e comunicação ativa.' },
                  { icon: Zap, title: 'Velocidade sustentável', text: 'Entregamos rápido porque temos processo.' },
                  { icon: Users, title: 'Time multidisciplinar', text: 'Engenheiros que entendem de negócio.' },
                ].map((c) => (
                  <motion.div key={c.title} variants={fadeUp} className="rounded-2xl bg-gray-50 border border-gray-100 p-6">
                    <div className="w-10 h-10 rounded-xl bg-brand-blue/10 border border-brand-blue/20 text-brand-blue flex items-center justify-center mb-4">
                      <c.icon className="w-5 h-5" />
                    </div>
                    <div className="font-bold text-base">{c.title}</div>
                    <div className="mt-1 text-sm text-gray-600 leading-relaxed">{c.text}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            SECTION 5 — PORTFÓLIO DE SISTEMAS
           ══════════════════════════════════════════════════ */}
        <section id="portfolio" className="py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              className="text-center mb-16"
            >
              <p className="text-xs font-bold text-brand-blue uppercase tracking-widest mb-4">Nossos Produtos</p>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold leading-tight">
                Portfólio de{' '}
                <span className="text-brand-blue">Sistemas SaaS</span>
              </h2>
              <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
                Cada produto nasce da mesma metodologia enterprise — e cresce com os negócios dos nossos clientes.
              </p>
            </motion.div>

            {/* ── BeautyGest Card ── */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 mb-10"
            >
              <div className="grid md:grid-cols-2 items-stretch">
                <div className="p-10 md:p-14 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-brand-blue border border-brand-blue/30 rounded-full px-3 py-1 bg-brand-blue/5 self-start mb-5">
                    <Scissors className="w-3.5 h-3.5" />
                    Beleza & Estética
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl font-bold leading-tight mb-1">BeautyGest</h3>
                  <p className="text-xs text-gray-400 mb-4">by Metaclass</p>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    A plataforma SaaS mais completa para salões de beleza, barbearias e clínicas estéticas.
                    Agenda inteligente, CRM, comissões automáticas e relatórios em tempo real.
                  </p>
                  <div className="space-y-2.5 mb-8">
                    {[
                      { icon: Calendar, text: 'Agenda inteligente com confirmação automática' },
                      { icon: TrendingUp, text: 'Controle financeiro completo com relatórios' },
                      { icon: Users, text: 'Gestão de clientes com histórico e CRM' },
                    ].map((f) => (
                      <div key={f.text} className="flex items-center gap-3 text-gray-700">
                        <f.icon className="w-5 h-5 text-brand-blue flex-shrink-0" />
                        <span className="text-sm">{f.text}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="/produtos#beautygest"
                      className="inline-flex items-center gap-2 bg-gradient-totvs text-white px-6 py-3 rounded-full font-bold text-sm hover:shadow-lg transition-all duration-300"
                    >
                      Conhecer BeautyGest <ArrowRight className="w-4 h-4" />
                    </a>
                    <a href="/contato" className="inline-flex items-center gap-2 border border-gray-200 text-gray-700 px-6 py-3 rounded-full font-semibold text-sm hover:border-brand-blue hover:text-brand-blue transition-all duration-300">
                      Solicitar demo
                    </a>
                  </div>
                </div>
                <div className="relative overflow-hidden min-h-[360px]">
                  <img
                    src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80"
                    alt="Salão de beleza moderno"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-transparent to-white/10" />
                  <div className="absolute top-6 right-6 bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl px-4 py-3 text-white">
                    <div className="flex items-center gap-2 mb-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="font-bold text-sm">4.9 / 5.0</span>
                    </div>
                    <div className="text-white/70 text-xs">Avaliação dos usuários</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* ── ClinicNest Card ── */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 mb-10"
            >
              <div className="grid md:grid-cols-2 items-stretch">
                <div className="relative overflow-hidden min-h-[360px] order-last md:order-first">
                  <img
                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80"
                    alt="Profissional de saúde"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/5" />
                  <div className="absolute top-6 left-6 bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl px-4 py-3 text-white">
                    <div className="flex items-center gap-2 mb-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="font-bold text-sm">4.9 / 5.0</span>
                    </div>
                    <div className="text-white/70 text-xs">+500 clínicas ativas</div>
                  </div>
                </div>
                <div className="p-10 md:p-14 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-600 border border-teal-500/30 rounded-full px-3 py-1 bg-teal-50 self-start mb-5">
                    <Stethoscope className="w-3.5 h-3.5" />
                    Saúde & Clínicas
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl font-bold leading-tight mb-1">ClinicNest</h3>
                  <p className="text-xs text-gray-400 mb-2">by Metaclass</p>
                  <p className="text-sm text-teal-700 font-semibold mb-4">
                    O único sistema híbrido do Brasil: médico + odontológico + multiprofissional
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    Prontuário SOAP, odontograma, periograma, faturamento TISS, portal do paciente, IA integrada e +80 funcionalidades — tudo em uma plataforma segura e em conformidade com LGPD e CFM.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {['Prontuário SOAP', 'Odontograma', 'TISS', 'IA Integrada', 'Portal Paciente', 'LGPD'].map(t => (
                      <span key={t} className="text-xs font-semibold border border-teal-200 bg-teal-50 rounded-full px-3 py-1 text-teal-700">{t}</span>
                    ))}
                  </div>
                  <div className="mb-6 p-3 rounded-xl bg-teal-50 border border-teal-100">
                    <p className="text-sm text-teal-800">
                      <span className="font-bold">A partir de R$67,42/mês</span> · 5 dias grátis · Sem cartão de crédito
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="https://clinicnest.metaclass.com.br"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-600 to-teal-500 text-white px-6 py-3 rounded-full font-bold text-sm hover:shadow-lg hover:shadow-teal-500/30 transition-all duration-300"
                    >
                      Acessar ClinicNest <ExternalLink className="w-4 h-4" />
                    </a>
                    <a href="/contato" className="inline-flex items-center gap-2 border border-gray-200 text-gray-700 px-6 py-3 rounded-full font-semibold text-sm hover:border-teal-500 hover:text-teal-600 transition-all duration-300">
                      Solicitar demo
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Próximos produtos */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-slate-800 p-8 md:p-12"
            >
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-brand-blue border border-brand-blue/30 rounded-full px-3 py-1 bg-brand-blue/5 mb-5">
                    <Rocket className="w-3.5 h-3.5" /> Em desenvolvimento
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-white leading-tight">
                    Mais produtos SaaS chegando em breve
                  </h3>
                  <p className="mt-4 text-white/70 leading-relaxed">
                    Plataformas verticais para novos segmentos com a mesma metodologia e padrão enterprise.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Plataforma Pet Shop', eta: 'Q3 2025', progress: 40 },
                    { label: 'Gestão de Academias', eta: 'Q4 2025', progress: 20 },
                    { label: 'ERP para Varejo', eta: 'Q1 2026', progress: 10 },
                    { label: 'Marketplace de Serviços', eta: '2026', progress: 5 },
                  ].map((p) => (
                    <div key={p.label} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                      <div className="text-sm font-bold text-white">{p.label}</div>
                      <div className="text-xs text-white/40 mt-1">{p.eta}</div>
                      <div className="mt-3 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-blue rounded-full" style={{ width: `${p.progress}%` }} />
                      </div>
                      <div className="text-xs text-white/30 mt-1">{p.progress}%</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            SECTION 6 — CLINICNEST DEEP DIVE
           ══════════════════════════════════════════════════ */}
        <section className="relative py-28 overflow-hidden bg-[#0d0818]">
          <div className="absolute inset-0 lg:left-[50%] opacity-30">
            <img
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=1200&q=80"
              alt="Profissional de saúde"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d0818] via-[#0d0818]/90 to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-[600px]">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeLeft}>
                <div className="inline-flex items-center gap-2 rounded-full bg-teal-500/20 border border-teal-400/40 px-4 py-1.5 mb-7">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                  <span className="text-xs font-bold text-teal-300 uppercase tracking-widest">ClinicNest · Sistema Híbrido</span>
                </div>

                <h2
                  className="font-display font-extrabold text-white leading-[1.06] mb-5"
                  style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
                >
                  O único sistema do Brasil que une{' '}
                  <span className="bg-gradient-to-r from-teal-400 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
                    médico + odonto + multiprofissional
                  </span>
                </h2>

                <p className="text-white/75 text-lg leading-relaxed mb-8">
                  +80 funcionalidades: prontuário SOAP, odontograma FDI, periograma com 6 sítios, faturamento TISS,
                  portal do paciente com agendamento 24/7, teleconsulta, IA integrada, 11 perfis profissionais e muito mais.
                </p>
              </motion.div>

              {/* Diferenciais */}
              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
                variants={staggerContainer}
                className="grid grid-cols-2 gap-3 mb-10"
              >
                {[
                  { icon: FileText, text: 'Prontuário SOAP + Odontograma' },
                  { icon: Database, text: 'TISS médico + GTO odonto' },
                  { icon: Bot, text: 'IA integrada (Agente Nest)' },
                  { icon: Users, text: '11 perfis com RBAC enterprise' },
                  { icon: ShieldCheck, text: 'LGPD + CFM + Assinatura Digital' },
                  { icon: Cpu, text: 'Portal paciente + Teleconsulta' },
                ].map((f) => (
                  <motion.div key={f.text} variants={fadeUp} className="flex items-center gap-2 text-sm text-white/80">
                    <f.icon className="w-4 h-4 text-teal-400 shrink-0" />
                    {f.text}
                  </motion.div>
                ))}
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <div className="flex flex-wrap gap-3 mb-8">
                  <a
                    href="https://clinicnest.metaclass.com.br"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-600 to-teal-500 text-white px-7 py-3.5 rounded-full font-bold text-sm hover:shadow-2xl hover:shadow-teal-500/40 hover:scale-[1.02] transition-all duration-300"
                  >
                    Conhecer ClinicNest <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href="/contato"
                    className="inline-flex items-center gap-2 border border-white/20 text-white/80 px-7 py-3.5 rounded-full font-semibold text-sm hover:border-teal-400/50 hover:text-white transition-all duration-300"
                  >
                    Solicitar demo grátis
                  </a>
                </div>

                <div className="flex gap-8 border-t border-white/10 pt-8">
                  {[
                    { value: 'R$67,42', label: 'a partir de/mês' },
                    { value: '4.9★', label: 'Avaliação' },
                    { value: '500+', label: 'Clínicas ativas' },
                    { value: '98%', label: 'Renovação' },
                  ].map((st) => (
                    <div key={st.label}>
                      <div className="font-display text-xl font-bold text-teal-300">{st.value}</div>
                      <div className="text-white/55 text-xs mt-0.5">{st.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            SECTION 7 — CLINICNEST DIFERENCIAIS / FEATURES
           ══════════════════════════════════════════════════ */}
        <section className="py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp} className="text-center mb-16">
              <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mb-4">ClinicNest · Diferenciais</p>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold leading-tight">
                Diferenciais que{' '}
                <span className="bg-gradient-to-r from-teal-600 to-teal-500 bg-clip-text text-transparent">ninguém mais oferece</span>
              </h2>
            </motion.div>

            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
              variants={staggerContainer}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {[
                {
                  icon: Stethoscope, title: 'Único Sistema Híbrido',
                  text: 'Médico + Odontológico + Multiprofissional com módulos completos para cada especialidade. Sem gambiarras.',
                  badge: 'Exclusivo',
                },
                {
                  icon: Users, title: '11 Perfis Profissionais',
                  text: 'RBAC enterprise com permissões granulares. Médico, dentista, enfermeiro, fisio, nutri, psicólogo, fono, secretária, faturista, gestor e admin.',
                  badge: 'Enterprise',
                },
                {
                  icon: ShieldCheck, title: 'Segurança e LGPD',
                  text: 'Assinatura digital A1/A3/Nuvem (BirdID), retenção CFM 20 anos, SNGPC para controlados, gestão de consentimentos LGPD.',
                  badge: 'Compliance',
                },
                {
                  icon: Bot, title: 'Inteligência Artificial',
                  text: 'Agente IA (Nest) para a equipe, chat IA 24/7 no portal do paciente, triagem inteligente, sugestão de CID-10 e transcrição de áudio.',
                  badge: 'IA',
                },
                {
                  icon: Activity, title: 'Faturamento TISS Completo',
                  text: '4 tipos de guia TISS + GTO odontológico, parser de retorno XML, gestão de glosas com workflow completo.',
                  badge: 'Faturamento',
                },
                {
                  icon: Smartphone, title: 'Portal do Paciente',
                  text: 'Agendamento self-service 24/7, teleconsulta integrada, documentos digitais e pagamento online. Reduza ligações em até 70%.',
                  badge: 'Self-service',
                },
              ].map((d) => (
                <motion.div key={d.title} variants={fadeUp} className="rounded-3xl border border-gray-100 bg-gray-50 p-7 hover:shadow-xl transition-all duration-500 group">
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-teal-600/10 border border-teal-600/20 text-teal-600 flex items-center justify-center">
                      <d.icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold text-teal-600 border border-teal-200 bg-teal-50 rounded-full px-2.5 py-0.5">{d.badge}</span>
                  </div>
                  <div className="font-bold text-lg mb-2">{d.title}</div>
                  <p className="text-sm text-gray-600 leading-relaxed">{d.text}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mt-10">
              <a
                href="https://clinicnest.metaclass.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-teal-600 font-bold hover:underline"
              >
                Ver todas as +80 funcionalidades <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            SECTION 8 — CLINICNEST PLANOS (preços reais)
           ══════════════════════════════════════════════════ */}
        <section className="py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp} className="text-center mb-16">
              <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mb-4">ClinicNest · Planos</p>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold leading-tight">
                Transparência que você{' '}
                <span className="bg-gradient-to-r from-teal-600 to-teal-500 bg-clip-text text-transparent">merece</span>
              </h2>
              <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
                Sem surpresas, sem letras miúdas. Pague anualmente e ganhe 3 meses grátis (-25%).
              </p>
            </motion.div>

            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
              variants={staggerContainer}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {clinicNestPlans.map((plan) => (
                <motion.div
                  key={plan.name}
                  variants={fadeUp}
                  className={`relative rounded-3xl p-7 transition-all duration-500 hover:shadow-xl ${
                    plan.popular
                      ? 'bg-gradient-to-br from-teal-600 to-teal-700 text-white shadow-xl scale-[1.02]'
                      : 'bg-white border border-gray-100 shadow-lg'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold bg-yellow-400 text-slate-900 rounded-full px-3 py-1">
                      MAIS POPULAR
                    </div>
                  )}
                  <h4 className={`font-display text-xl font-bold ${plan.popular ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h4>
                  <p className={`text-xs mt-1 mb-4 ${plan.popular ? 'text-white/70' : 'text-gray-500'}`}>{plan.desc}</p>
                  <div className={`font-display text-3xl font-extrabold ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                    {plan.priceMonth}
                    <span className={`text-sm font-normal ${plan.popular ? 'text-white/60' : 'text-gray-400'}`}>/mês</span>
                  </div>
                  <p className={`text-xs mt-1 mb-6 ${plan.popular ? 'text-white/50' : 'text-gray-400'}`}>{plan.priceYear}</p>
                  <div className="space-y-2.5 mb-6">
                    {plan.features.map((f) => (
                      <div key={f} className="flex items-start gap-2">
                        <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.popular ? 'text-teal-200' : 'text-teal-500'}`} />
                        <span className={`text-xs leading-snug ${plan.popular ? 'text-white/85' : 'text-gray-600'}`}>{f}</span>
                      </div>
                    ))}
                  </div>
                  <a
                    href="https://clinicnest.metaclass.com.br/cadastro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block text-center text-sm font-bold rounded-full py-2.5 transition-all duration-300 ${
                      plan.popular
                        ? 'bg-white text-teal-700 hover:bg-teal-50'
                        : 'bg-teal-600 text-white hover:bg-teal-700'
                    }`}
                  >
                    Começar grátis
                  </a>
                  <p className={`text-center text-[10px] mt-2 ${plan.popular ? 'text-white/50' : 'text-gray-400'}`}>
                    5 dias grátis · Sem cartão
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            SECTION 9 — TECNOLOGIAS
           ══════════════════════════════════════════════════ */}
        <section className="py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp} className="text-center mb-16">
              <p className="text-xs font-bold text-brand-blue uppercase tracking-widest mb-4">Stack tecnológico</p>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold leading-tight">
                Construído com as{' '}
                <span className="text-brand-blue">melhores tecnologias</span>
              </h2>
            </motion.div>

            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
              variants={staggerContainer}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {[
                { icon: Code2, title: 'React & TypeScript', text: 'Interfaces modernas, tipadas e com performance otimizada.' },
                { icon: Database, title: 'Supabase & PostgreSQL', text: 'Backend seguro com RLS, real-time e APIs automáticas.' },
                { icon: Zap, title: 'Firebase Hosting', text: 'Deploy instantâneo com CDN global.' },
                { icon: Lock, title: 'Segurança de Ponta', text: 'Criptografia AES-256, TLS 1.3, RBAC e auditoria.' },
              ].map((t) => (
                <motion.div key={t.title} variants={fadeUp} className="rounded-3xl border border-gray-100 bg-gray-50 p-7 hover:shadow-lg transition-all duration-500">
                  <div className="w-11 h-11 rounded-xl bg-brand-blue/10 border border-brand-blue/20 text-brand-blue flex items-center justify-center mb-5">
                    <t.icon className="w-5 h-5" />
                  </div>
                  <div className="font-bold text-lg mb-2">{t.title}</div>
                  <p className="text-sm text-gray-600 leading-relaxed">{t.text}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            SECTION 10 — SETORES
           ══════════════════════════════════════════════════ */}
        <section className="py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp} className="flex flex-col lg:flex-row lg:items-end gap-6 mb-14">
              <div className="flex-1">
                <div className="text-sm font-semibold text-brand-blue uppercase tracking-wide">Setores</div>
                <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold leading-tight">
                  Adaptamos nossa metodologia ao seu <span className="text-brand-blue">contexto</span>
                </h2>
              </div>
              <a href="/servicos" className="inline-flex items-center gap-2 text-sm font-bold text-brand-blue hover:underline whitespace-nowrap">
                Ver todos os serviços <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>

            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
              variants={staggerContainer}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {[
                { icon: Scissors, sector: 'Beleza & Estética', text: 'Agendamento, gestão e CRM para salões, barbearias e clínicas estéticas.', result: '+28% receita com BeautyGest' },
                { icon: Stethoscope, sector: 'Saúde & Clínicas', text: 'Prontuário, TISS, odontograma e gestão completa para clínicas e consultórios.', result: '+500 clínicas com ClinicNest' },
                { icon: Layers, sector: 'Varejo & E-commerce', text: 'Integrações com ERPs, marketplaces, logística e automação de vendas.', result: '-45% retrabalho operacional' },
                { icon: BarChart3, sector: 'Financeiro & Fintechs', text: 'Plataformas de crédito, pagamentos, conciliação e compliance.', result: 'LGPD e segurança nativos' },
                { icon: Code2, sector: 'SaaS & Startups', text: 'Squads para construir e escalar produtos digitais com governança.', result: '2x velocidade de release' },
                { icon: Zap, sector: 'Indústria & Logística', text: 'WMS, TMS, rastreamento, IoT e painéis operacionais em tempo real.', result: 'Automação fim-a-fim' },
              ].map((s) => (
                <motion.div key={s.sector} variants={fadeUp} className="rounded-3xl border border-gray-100 bg-white p-7 hover:shadow-lg transition-all duration-500">
                  <div className="w-11 h-11 rounded-xl bg-brand-blue/10 border border-brand-blue/20 text-brand-blue flex items-center justify-center mb-5">
                    <s.icon className="w-5 h-5" />
                  </div>
                  <div className="font-bold text-lg mb-2">{s.sector}</div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{s.text}</p>
                  <div className="flex items-center gap-2 text-xs font-semibold text-brand-blue">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {s.result}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            SECTION 11 — DEPOIMENTOS
           ══════════════════════════════════════════════════ */}
        <section className="py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp} className="text-center mb-16">
              <p className="text-xs font-bold text-brand-blue uppercase tracking-widest mb-4">O que dizem nossos clientes</p>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold leading-tight">
                Resultados <span className="text-brand-blue">comprovados</span>
              </h2>
            </motion.div>

            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
              variants={staggerContainer}
              className="grid md:grid-cols-3 gap-6"
            >
              {[
                {
                  quote: 'Migrei de um sistema que usava há 8 anos e não me arrependo. O prontuário SOAP é muito mais organizado e a agenda inteligente reduziu faltas em 40%.',
                  name: 'Dra. Mariana Costa',
                  role: 'Médica Dermatologista',
                  clinic: 'Clínica Derma Care · SP',
                  highlight: 'Reduziu faltas em 40%',
                },
                {
                  quote: 'O odontograma é intuitivo, o periograma calcula os índices automaticamente e os planos de tratamento facilitaram a aprovação dos pacientes.',
                  name: 'Dr. Ricardo Mendes',
                  role: 'Cirurgião-Dentista',
                  clinic: 'Odonto Excellence · RJ',
                  highlight: 'Odontograma intuitivo',
                },
                {
                  quote: 'A Metaclass foi o parceiro técnico que precisávamos para escalar o produto sem quebrar o que já funcionava. Processo claro e qualidade real.',
                  name: 'Ricardo M.',
                  role: 'CTO',
                  clinic: 'Plataforma SaaS de serviços',
                  highlight: 'Parceiro técnico ideal',
                },
              ].map((t) => (
                <motion.div key={t.name} variants={fadeUp} className="rounded-3xl bg-gray-50 border border-gray-100 p-8 hover:shadow-lg transition-all duration-500">
                  <div className="inline-flex items-center gap-1 text-yellow-400 mb-4">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400" />)}
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-6">"{t.quote}"</p>
                  <div className="border-t border-gray-200 pt-4">
                    <div className="text-xs font-bold text-teal-600 mb-2">{t.highlight}</div>
                    <div className="font-semibold text-sm text-gray-900">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.role}</div>
                    <div className="text-xs text-gray-400">{t.clinic}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            SECTION 12 — POR QUE METACLASS
           ══════════════════════════════════════════════════ */}
        <section className="py-28 bg-gradient-to-br from-slate-950 via-slate-900 to-[#0c1a2e]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <motion.div className="lg:col-span-5" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeLeft}>
                <div className="text-sm font-semibold text-brand-blue uppercase tracking-wide">Por que a Metaclass</div>
                <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold text-white leading-tight">
                  O que nos <span className="text-brand-blue">diferencia</span>
                </h2>
                <p className="mt-4 text-white/65 leading-relaxed text-lg">
                  Não somos uma fábrica de software. Somos um time com mentalidade de produto, disciplina de
                  engenharia e comprometimento com o resultado.
                </p>
                <a href="/cases" className="inline-flex items-center gap-2 mt-8 text-brand-blue font-bold hover:underline">
                  Ver cases <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>

              <motion.div
                className="lg:col-span-7 grid sm:grid-cols-2 gap-5"
                initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
                variants={staggerContainer}
              >
                {[
                  { number: '01', title: 'Discovery antes de código', text: 'Mapeamos o problema real antes de começar.' },
                  { number: '02', title: 'Time com visão de produto', text: 'Engenheiros que entendem negócio.' },
                  { number: '03', title: 'Transparência total', text: 'Demos semanais e alertas antecipados.' },
                  { number: '04', title: 'Sustentação real', text: 'SLA, roadmap e evolução contínua pós go-live.' },
                ].map((d) => (
                  <motion.div key={d.number} variants={fadeUp} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 hover:bg-slate-800/60 transition-all duration-500">
                    <div className="text-brand-blue font-display text-3xl font-bold mb-3 opacity-40">{d.number}</div>
                    <div className="font-bold text-white mb-2">{d.title}</div>
                    <div className="text-white/70 text-sm leading-relaxed">{d.text}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            SECTION 13 — CTA FINAL
           ══════════════════════════════════════════════════ */}
        <section className="py-28 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
              <p className="text-sm font-semibold text-brand-blue uppercase tracking-wide mb-3">Próximo passo</p>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold leading-tight mb-6">
                Pronto para transformar tecnologia em{' '}
                <span className="text-brand-blue">resultado</span>?
              </h2>
              <p className="text-gray-500 text-lg mb-10 max-w-2xl mx-auto">
                Conheça nossos produtos ou agende uma conversa de 30 minutos com nosso time técnico para um diagnóstico inicial — sem compromisso.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="https://clinicnest.metaclass.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-600 to-teal-500 text-white px-7 py-3.5 rounded-full font-bold text-sm hover:shadow-lg hover:shadow-teal-500/30 transition-all duration-300"
                >
                  Acessar ClinicNest <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="/produtos#beautygest"
                  className="inline-flex items-center gap-2 bg-gradient-totvs text-white px-7 py-3.5 rounded-full font-bold text-sm hover:shadow-lg transition-all duration-300"
                >
                  Ver BeautyGest <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="/contato"
                  className="inline-flex items-center gap-2 border border-gray-200 text-gray-700 px-7 py-3.5 rounded-full font-bold text-sm hover:border-brand-blue hover:text-brand-blue transition-all duration-300"
                >
                  Falar com especialista
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  )
}
