import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { z } from "zod";
import {
  ArrowRight, Check, CheckCircle2, Users, FileText, Clock, Receipt, Wallet, Percent,
  FileSignature, Timer, ArrowLeftRight, LineChart, Plus, Scale, TrendingUp, Quote, AlertTriangle,
} from "lucide-react";
import logo from "@/assets/onlis_logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ContaLexx by Onlis — Gestão financeira para escritórios de advocacia" },
      { name: "description", content: "Comissões, contratos, horas, notas fiscais e fluxo de caixa em um só sistema, feito para escritórios de advocacia." },
      { property: "og:title", content: "ContaLexx by Onlis — Financeiro feito para advogados" },
      { property: "og:description", content: "Comissões automáticas, contratos reajustados, time sheet, NFS-e e fluxo de caixa em um só lugar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const logoStyle = { "--logo-url": `url(${logo.url})` } as CSSProperties;

function Logo({ className = "" }: { className?: string }) {
  return <span role="img" aria-label="Onlis" style={logoStyle} className={`logo-mask inline-block aspect-[1920/570] ${className}`} />;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("is-in"), io.unobserve(e.target))),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Reveal({ children, className = "", delay = 0, variant = "" }: { children: ReactNode; className?: string; delay?: number; variant?: string }) {
  return <div className={`reveal ${variant} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function Pill({ children, tone = "soft" }: { children: ReactNode; tone?: "soft" | "solid" | "light" }) {
  const t = tone === "solid" ? "bg-primary text-primary-foreground" : tone === "light" ? "bg-background/20 text-primary-foreground" : "bg-primary-soft text-primary";
  return <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ${t}`}>{children}</span>;
}

function CtaButton({ children, href = "#demo", variant = "orange" }: { children: ReactNode; href?: string; variant?: "orange" | "white" }) {
  const v = variant === "orange" ? "bg-secondary text-secondary-foreground shadow-cta" : "bg-background text-primary";
  return (
    <a href={href} className={`group inline-flex items-center gap-3 rounded-full px-8 py-4 text-base font-semibold transition-all hover:-translate-y-1 hover:scale-[1.02] ${v}`}>
      {children}
      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

/* Shapes like the reference: rounded "pill" rectangle + circle */
function PillShape({ className = "", tone = "bg-primary/10" }: { className?: string; tone?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute ${className}`}>
      <div className={`relative h-full w-full rounded-full ${tone}`}>
        <div className={`absolute right-0 top-0 aspect-square h-full rounded-full ${tone}`} />
      </div>
    </div>
  );
}

function Wave({ fill = "fill-background", flip = false, bg = "bg-background" }: { fill?: string; flip?: boolean; bg?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className={`block h-12 w-full md:h-20 ${bg} ${flip ? "rotate-180" : ""} ${fill}`}>
      <path d="M0,40 C320,0 520,0 760,30 C1000,60 1200,70 1440,30 L1440,80 L0,80 Z" />
    </svg>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f(); window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "border-b border-border bg-background/90 py-3 backdrop-blur" : "py-5"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-3">
          <Logo className="h-8 bg-primary" />
          <span className="hidden border-l border-border pl-3 text-sm font-semibold text-foreground sm:inline">ContaLexx</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-foreground md:flex">
          <a href="#dor" className="hover:text-primary">O problema</a>
          <a href="#solucao" className="hover:text-primary">Funcionalidades</a>
          <a href="#case" className="hover:text-primary">Resultado</a>
          <a href="#faq" className="hover:text-primary">FAQ</a>
        </nav>
        <a href="#demo" className="rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground transition hover:-translate-y-0.5">Quero uma demonstração</a>
      </div>
    </header>
  );
}

function HeroMockup() {
  const rows = [
    { n: "Dra. Helena M.", r: "Sócia · 30%", v: "R$ 18.420", c: "bg-primary" },
    { n: "Dr. Rafael S.", r: "Sócio · 25%", v: "R$ 15.350", c: "bg-secondary" },
    { n: "Camila T.", r: "Associada · 12%", v: "R$ 7.368", c: "bg-lime" },
  ];
  return (
    <div className="relative">
      <div className="absolute -left-10 -top-10 h-40 w-40 animate-float-slow rounded-full bg-lime-soft" />
      <div className="absolute -bottom-8 -right-6 h-32 w-32 animate-float rounded-full bg-secondary-soft" />
      <div className="relative rounded-3xl border border-border bg-card p-6 shadow-card">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Fechamento de comissões</p>
            <p className="text-lg font-bold text-foreground">Novembro</p>
          </div>
          <span className="flex items-center gap-2 rounded-full bg-lime-soft px-3 py-1 text-xs font-semibold text-foreground">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-lime" /> Calculado automaticamente
          </span>
        </div>
        <div className="space-y-3">
          {rows.map((r, i) => (
            <Reveal key={r.n} delay={300 + i * 150} variant="reveal-right">
              <div className="flex items-center justify-between rounded-2xl bg-muted p-3">
                <div className="flex items-center gap-3">
                  <span className={`grid h-10 w-10 place-items-center rounded-full ${r.c} text-sm font-bold text-primary-foreground`}>{r.n.split(" ")[1]?.[0]}</span>
                  <div><p className="text-sm font-semibold text-foreground">{r.n}</p><p className="text-xs text-muted-foreground">{r.r}</p></div>
                </div>
                <p className="text-sm font-bold text-foreground">{r.v}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3">
          <div className="col-span-2 rounded-2xl bg-primary-soft p-4">
            <p className="text-xs font-medium text-primary">Fluxo de caixa</p>
            <div className="mt-3 flex h-16 items-end gap-1.5">
              {[40, 65, 50, 80, 60, 95, 75].map((h, i) => (
                <div key={i} className="flex-1 animate-bar rounded-t-md bg-primary" style={{ height: `${h}%`, animationDelay: `${i * 120}ms` }} />
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-secondary p-4 text-secondary-foreground">
            <Receipt className="h-5 w-5 animate-wiggle" />
            <p className="mt-3 text-2xl font-extrabold">12</p>
            <p className="text-xs">NFS-e emitidas</p>
          </div>
        </div>
      </div>
      <div className="absolute -left-8 bottom-16 hidden animate-float rounded-2xl bg-lime px-4 py-3 shadow-card md:block">
        <p className="text-sm font-bold text-foreground">IPCA aplicado</p>
        <p className="text-xs text-foreground/70">8 contratos reajustados</p>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-background pb-24 pt-36 md:pt-44">
      <PillShape className="-right-24 top-10 h-56 w-[28rem] animate-float-slow" tone="bg-primary/8" />
      <PillShape className="-left-20 bottom-10 h-32 w-64" tone="bg-secondary/10" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <div>
          <Reveal><Pill><span className="h-2 w-2 animate-pulse-dot rounded-full bg-lime" />ContaLexx by Onlis</Pill></Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground md:text-6xl">
              A gestão financeira do seu escritório de advocacia, <span className="text-primary">finalmente feita</span> <span className="text-secondary">para advogados.</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Comissões, contratos, horas, notas fiscais e fluxo de caixa em um só sistema. Sem planilha, sem ferramenta genérica, sem fechamento que leva semanas.
            </p>
          </Reveal>
          <Reveal delay={300} className="mt-8"><CtaButton>Quero ver o ContaLexx funcionando</CtaButton></Reveal>
          <Reveal delay={400}>
            <ul className="mt-8 flex flex-col gap-3 text-sm text-foreground sm:flex-row sm:flex-wrap sm:gap-x-6">
              {["Feito exclusivamente para escritórios de advocacia", "Comissões calculadas automaticamente", "Mais de 20 anos de experiência em sistemas de gestão"].map((s) => (
                <li key={s} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-lime" />{s}</li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal variant="reveal-zoom" delay={200}><HeroMockup /></Reveal>
      </div>
    </section>
  );
}

const pains = [
  { icon: Users, t: "Fechar comissões leva dias.", d: "Vários sócios, associados e regras diferentes, tudo conferido na mão.", c: "border-t-primary", ic: "bg-primary-soft text-primary" },
  { icon: FileText, t: "Contratos desatualizados.", d: "O reajuste pelo IPCA ou IGP-M passa e ninguém percebe.", c: "border-t-secondary", ic: "bg-secondary-soft text-secondary" },
  { icon: Clock, t: "Horas trabalhadas que se perdem.", d: "O time sheet fica em uma planilha que ninguém atualiza.", c: "border-t-lime", ic: "bg-lime-soft text-foreground" },
  { icon: Receipt, t: "Nota fiscal no portal da prefeitura, uma por uma.", d: "Tempo de advogado gasto com tarefa administrativa.", c: "border-t-primary", ic: "bg-primary-soft text-primary" },
  { icon: Wallet, t: "Caixa sem visão real.", d: "Você sabe quanto entrou, mas não sabe quanto o escritório realmente lucrou.", c: "border-t-secondary", ic: "bg-secondary-soft text-secondary" },
];

function Pain() {
  return (
    <section id="dor" className="relative bg-muted py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal><Pill>O problema</Pill></Reveal>
        <Reveal delay={100}>
          <h2 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl">
            Seu escritório cresceu. <span className="text-secondary">A planilha do financeiro, não.</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pains.map((p, i) => (
            <Reveal key={p.t} delay={i * 100}>
              <div className={`group h-full rounded-2xl border border-border border-t-4 ${p.c} bg-card p-7 transition-all hover:-translate-y-2 hover:shadow-card`}>
                <span className={`icon-hop grid h-12 w-12 place-items-center rounded-xl ${p.ic}`}><p.icon className="h-6 w-6" /></span>
                <h3 className="mt-5 text-lg font-bold text-foreground">{p.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={500}>
            <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-2xl bg-primary p-7 text-primary-foreground">
              <div className="absolute -right-10 -top-10 h-36 w-36 animate-spin-slow rounded-full border-[18px] border-primary-foreground/10" />
              <AlertTriangle className="h-8 w-8 animate-wiggle text-lime" />
              <p className="mt-4 text-xl font-bold leading-snug">O sistema jurídico cuida dos processos. Mas quem cuida do dinheiro do escritório?</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const features = [
  { icon: Percent, t: "Comissionamento automático", d: "Regras de comissão entre vários sócios e associados, calculadas sem planilha." },
  { icon: FileSignature, t: "Gestão de contratos", d: "Contratos de honorários organizados e reajustados automaticamente por IPCA, IGP-M e outros índices." },
  { icon: Timer, t: "Controle de horas (time sheet)", d: "Registre as horas de cada advogado e saiba onde está o tempo e o resultado do escritório." },
  { icon: Receipt, t: "Notas fiscais e boletos", d: "Emissão de NFS-e integrada à prefeitura e boletos gerados direto no sistema." },
  { icon: ArrowLeftRight, t: "Contas a pagar e a receber", d: "Tudo o que entra e sai do escritório em um só lugar." },
  { icon: LineChart, t: "Fluxo de caixa e conciliação bancária", d: "Visão clara do caixa, com os lançamentos batendo com o extrato." },
];
const tones: [string, string][] = [
  ["border-t-primary", "bg-primary-soft text-primary"],
  ["border-t-secondary", "bg-secondary-soft text-secondary"],
  ["border-t-lime", "bg-lime-soft text-foreground"],
];

function Solution() {
  return (
    <section id="solucao" className="relative overflow-hidden bg-background py-24">
      <PillShape className="-right-32 top-24 h-40 w-80" tone="bg-lime/15" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal><Pill>Funcionalidades</Pill></Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl">
                O ContaLexx cuida do financeiro para você <span className="text-primary">voltar a advogar.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}><p className="max-w-sm text-lg text-muted-foreground md:text-right">Uma plataforma criada para a rotina financeira de escritórios de advocacia, do contrato ao recebimento.</p></Reveal>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const [b, ic] = tones[i % 3] ?? ["", ""];
            return (
              <Reveal key={f.t} delay={i * 90}>
                <div className={`group h-full rounded-2xl border border-border border-t-4 ${b} bg-card p-7 transition-all hover:-translate-y-2 hover:shadow-card`}>
                  <span className={`icon-hop grid h-12 w-12 place-items-center rounded-xl ${ic}`}><f.icon className="h-6 w-6" /></span>
                  <h3 className="mt-5 text-lg font-bold text-foreground">{f.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.d}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-12 flex justify-center"><CtaButton>Quero uma demonstração</CtaButton></Reveal>
      </div>
    </section>
  );
}

function Case() {
  return (
    <section id="case" className="relative">
      <Wave fill="fill-secondary" />
      <div className="relative overflow-hidden bg-secondary py-20 text-secondary-foreground">
        <PillShape className="-left-16 bottom-6 h-28 w-56" tone="bg-background/10" />
        <PillShape className="-right-24 top-6 h-48 w-96 animate-float-slow" tone="bg-background/10" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <Reveal><Pill tone="light">Resultado real</Pill></Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                De 15 dias <span className="text-primary">para uma tarde.</span>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-secondary-foreground/90">
                Esse era o tempo que um escritório parceiro levava para fechar as comissões dos associados. Com o ContaLexx, o fechamento que tomava duas semanas da equipe passou a ser feito em uma tarde.
              </p>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Reveal delay={150} variant="reveal-zoom">
              <div className="rounded-2xl border border-background/30 bg-background/15 p-6 backdrop-blur">
                <p className="text-5xl font-extrabold">15 <span className="text-2xl">dias</span></p>
                <p className="mt-2 text-sm text-secondary-foreground/80">antes, com planilha</p>
              </div>
            </Reveal>
            <Reveal delay={300} variant="reveal-zoom">
              <div className="rounded-2xl bg-background p-6 text-foreground shadow-card">
                <p className="text-5xl font-extrabold text-primary">1 <span className="text-2xl">tarde</span></p>
                <p className="mt-2 text-sm text-muted-foreground">com o ContaLexx</p>
              </div>
            </Reveal>
            <Reveal delay={450} className="col-span-2">
              <div className="flex items-start gap-4 rounded-2xl border border-dashed border-background/40 bg-background/10 p-6">
                <Quote className="h-8 w-8 shrink-0 animate-float text-lime" />
                <p className="text-sm italic text-secondary-foreground/90">Espaço reservado para o depoimento do sócio do escritório parceiro e sua logo (mediante autorização).</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
      <Wave fill="fill-secondary" flip bg="bg-primary" />
    </section>
  );
}

const baseSchema = {
  nome: z.string().trim().min(2, "Informe seu nome").max(100),
  whatsapp: z.string().trim().regex(/^[\d\s()+-]{10,20}$/, "WhatsApp inválido"),
  email: z.string().trim().email("E-mail inválido").max(255),
  escritorio: z.string().trim().min(2, "Informe o nome do escritório").max(150),
  advogados: z.string().min(1, "Selecione uma opção"),
};

type Field = { name: string; label: string; type?: string; options?: string[]; placeholder?: string };

function LeadForm({ fields, schema, cta, disqualify, micro }: { fields: Field[]; schema: z.ZodTypeAny; cta: string; disqualify: string; micro?: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "ok" | "dq">("idle");
  const ref = useRef<HTMLFormElement>(null);
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(ref.current!).entries());
    const r = schema.safeParse(data);
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs); return;
    }
    setErrors({});
    setStatus(data["advogados"] === disqualify ? "dq" : "ok");
  }
  if (status !== "idle")
    return (
      <div className="rounded-3xl bg-card p-10 text-center shadow-card">
        <span className="mx-auto grid h-16 w-16 animate-wiggle place-items-center rounded-full bg-lime-soft"><Check className="h-8 w-8 text-foreground" /></span>
        <h3 className="mt-6 text-2xl font-bold text-foreground">{status === "ok" ? "Recebemos seu pedido!" : "Obrigado pelo interesse!"}</h3>
        <p className="mt-3 text-muted-foreground">
          {status === "ok"
            ? "Um especialista entra em contato em breve para mostrar o ContaLexx na prática."
            : "O ContaLexx foi feito para escritórios com 2 ou mais advogados. Quando sua equipe crescer, estaremos aqui."}
        </p>
      </div>
    );
  const input = "w-full rounded-xl border border-input bg-background px-4 py-3.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15";
  return (
    <form ref={ref} onSubmit={submit} noValidate className="rounded-3xl bg-card p-7 shadow-card md:p-9">
      <div className="grid gap-4 md:grid-cols-2">
        {fields.map((f) => (
          <label key={f.name} className={`block ${f.options ? "md:col-span-2" : ""}`}>
            <span className="mb-1.5 block text-sm font-semibold text-foreground">{f.label}</span>
            {f.options ? (
              <select name={f.name} defaultValue="" className={input}>
                <option value="" disabled>Selecione</option>
                {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : (
              <input name={f.name} type={f.type ?? "text"} placeholder={f.placeholder} maxLength={255} className={input} />
            )}
            {errors[f.name] && <span className="mt-1 block text-xs text-destructive">{errors[f.name]}</span>}
          </label>
        ))}
      </div>
      <button type="submit" className="group mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-secondary px-8 py-4 font-semibold text-secondary-foreground shadow-cta transition hover:-translate-y-1">
        {cta}<ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      </button>
      {micro && <p className="mt-3 text-center text-xs text-muted-foreground">{micro}</p>}
    </form>
  );
}

function DemoForm() {
  const schema = z.object({ ...baseSchema, dificuldade: z.string().min(1, "Selecione uma opção") });
  return (
    <section id="demo" className="relative overflow-hidden bg-primary py-24 text-primary-foreground">
      <PillShape className="-right-24 -top-10 h-56 w-[28rem] animate-float-slow" tone="bg-background/8" />
      <PillShape className="-left-16 bottom-10 h-28 w-56" tone="bg-secondary/40" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <div>
          <Reveal><Pill tone="light">Demonstração gratuita</Pill></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
              Pare de fechar o financeiro do escritório <span className="text-lime">em planilha.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}><p className="mt-6 max-w-md text-lg text-primary-foreground/85">Preencha e um especialista entra em contato para mostrar o ContaLexx na prática.</p></Reveal>
          <Reveal delay={300}>
            <div className="mt-10 flex items-center gap-4">
              <div className="relative h-14 w-28 rounded-full bg-background/15 p-2">
                <span className="block h-10 w-10 animate-toggle rounded-full bg-lime" style={{ "--toggle-x": "56px" } as CSSProperties} />
              </div>
              <p className="text-sm text-primary-foreground/85">Financeiro do escritório no controle.</p>
            </div>
          </Reveal>
        </div>
        <Reveal variant="reveal-right" delay={150}>
          <LeadForm
            schema={schema}
            cta="Quero minha demonstração"
            micro="Sem compromisso. Leva 1 minuto."
            disqualify="Só eu"
            fields={[
              { name: "nome", label: "Nome", placeholder: "Seu nome" },
              { name: "whatsapp", label: "WhatsApp", type: "tel", placeholder: "(11) 99999-9999" },
              { name: "email", label: "E-mail", type: "email", placeholder: "voce@escritorio.com.br" },
              { name: "escritorio", label: "Nome do escritório", placeholder: "Escritório" },
              { name: "advogados", label: "Quantos advogados tem o escritório?", options: ["Só eu", "2 a 5", "6 a 15", "Mais de 15"] },
              { name: "dificuldade", label: "Qual a maior dificuldade do financeiro do escritório hoje?", options: ["Comissões", "Contratos/reajustes", "Notas fiscais", "Fluxo de caixa", "Controle de horas"] },
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}

const faqs = [
  ["O ContaLexx substitui meu sistema jurídico?", "Não. Ele cuida só do financeiro do escritório, sem substituir o sistema de processos que você já usa."],
  ["Funciona para o meu escritório?", "O ContaLexx foi feito para escritórios com 2 ou mais advogados que precisam organizar comissões, contratos e caixa."],
  ["Consigo configurar regras de comissão diferentes para cada sócio?", "Sim. O sistema trabalha com regras de comissão entre vários sócios e associados."],
  ["Emite nota fiscal?", "Sim. Emissão de NFS-e integrada ao portal da prefeitura, além de boletos."],
  ["Quanto custa?", "O valor é montado de acordo com o tamanho do escritório e os recursos que você usa. Na demonstração você recebe a proposta certa para o seu caso."],
];

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-background py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <Reveal><Pill>FAQ</Pill></Reveal>
          <Reveal delay={100}><h2 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">Perguntas <span className="text-primary">frequentes</span></h2></Reveal>
          <Reveal delay={200}><Scale className="mt-10 h-16 w-16 animate-float text-secondary" /></Reveal>
        </div>
        <div className="space-y-3">
          {faqs.map(([q, a], i) => (
            <Reveal key={q} delay={i * 80}>
              <div className={`rounded-2xl border transition ${open === i ? "border-primary bg-primary-soft" : "border-border bg-card"}`}>
                <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-6 text-left font-semibold text-foreground" aria-expanded={open === i}>
                  {q}
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-transform ${open === i ? "rotate-45 bg-secondary text-secondary-foreground" : "bg-primary-soft text-primary"}`}><Plus className="h-4 w-4" /></span>
                </button>
                <div className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <p className="overflow-hidden px-6 text-muted-foreground"><span className="block pb-6">{a}</span></p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="final" className="relative overflow-hidden bg-muted py-24">
      <PillShape className="-left-24 top-16 h-40 w-80" tone="bg-primary/10" />
      <PillShape className="-right-20 bottom-10 h-32 w-64 animate-float-slow" tone="bg-lime/20" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <div>
          <Reveal><span className="grid h-14 w-14 animate-wiggle place-items-center rounded-2xl bg-secondary text-secondary-foreground"><TrendingUp className="h-7 w-7" /></span></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl">
              Tenha controle sobre cada <span className="text-primary">comissão, contrato</span> e <span className="text-secondary">recebimento</span> do seu escritório.
            </h2>
          </Reveal>
        </div>
        <Reveal variant="reveal-right" delay={150}>
          <LeadForm
            schema={z.object(baseSchema)}
            cta="Quero organizar meu financeiro"
            disqualify="Apenas eu"
            fields={[
              { name: "nome", label: "Nome", placeholder: "Seu nome" },
              { name: "whatsapp", label: "WhatsApp", type: "tel", placeholder: "(11) 99999-9999" },
              { name: "email", label: "E-mail", type: "email", placeholder: "voce@escritorio.com.br" },
              { name: "escritorio", label: "Qual o nome do seu escritório?", placeholder: "Escritório" },
              { name: "advogados", label: "Quantos advogados atuam no seu escritório?", options: ["Apenas eu", "De 2 a 5 advogados", "De 6 a 10 advogados", "De 11 a 20 advogados", "Mais de 20 advogados"] },
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-primary py-12 text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <Logo className="h-9 bg-primary-foreground" />
        <p className="text-sm text-primary-foreground/75">ContaLexx by Onlis · © {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}

function Index() {
  useReveal();
  return (
    <main className="overflow-x-hidden bg-background">
      <Header />
      <Hero />
      <Pain />
      <Solution />
      <Case />
      <DemoForm />
      <Faq />
      <FinalCta />
      <Footer />
    </main>
  );
}
