import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { difficulties, formatWhatsApp, leadSchema, utmKeys } from "@/lib/lead";
import { submitLead } from "@/lib/lead.functions";
import {
  ArrowRight, Check, CheckCircle2, Users, FileText, Clock, Receipt, Wallet, Percent,
  FileSignature, Timer, ArrowLeftRight, LineChart, Plus, Scale, TrendingUp, AlertTriangle,
} from "lucide-react";
import wordmark from "@/assets/contalexx-wordmark.png.asset.json";
import brandIcon from "@/assets/contalexx-icon.png.asset.json";
import heroBackground from "@/assets/contalexx-background.png.asset.json";
import dashboard from "@/assets/contalexx-dashboard.png.asset.json";
import { Button } from "@/components/ui/button";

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

function Logo({ className = "" }: { className?: string }) {
  return <span role="img" aria-label="ContaLexx" className={`inline-flex shrink-0 items-center gap-3 ${className}`}>
    <img src={brandIcon.url} alt="" className="h-9 w-10 object-contain" />
    <span className="logo-mask inline-block h-6 w-28 bg-current" style={{ "--logo-url": `url(${wordmark.url})` } as CSSProperties} />
  </span>;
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
  return <span className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-normal ${tone === "light" ? "text-primary-foreground/70" : "text-muted-foreground"}`}><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-secondary" />{children}</span>;
}

function CtaButton({ id, children, href = "#demo", variant = "lime" }: { id: string; children: ReactNode; href?: string; variant?: "lime" | "light" }) {
  return <Button asChild variant={variant === "lime" ? "secondary" : "outline"} className="group h-auto min-h-12 max-w-full whitespace-normal rounded-md px-6 py-4 text-left text-sm font-semibold shadow-cta transition-transform hover:-translate-y-0.5">
    <a id={id} href={href}>{children}<ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" /></a>
  </Button>;
}

function PillShape({ className = "", tone = "border-background/10" }: { className?: string; tone?: string }) {
  return <div aria-hidden className={`pointer-events-none absolute -skew-x-[35deg] border-x ${tone.replaceAll("bg-", "border-")} ${className}`} />;
}

function Wave({ flip = false, bg = "bg-background" }: { fill?: string; flip?: boolean; bg?: string }) {
  return <div aria-hidden className={`h-px w-full border-t border-border ${bg} ${flip ? "" : ""}`} />;
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f(); window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "border-b border-border bg-background/95 py-3 backdrop-blur" : "border-b border-border bg-background/95 py-4"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a id="onlis-nav-home" href="#top" className="flex items-center gap-3">
          <Logo className="text-foreground" />
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-foreground md:flex">
          <a id="onlis-nav-problema" href="#dor" className="hover:text-primary">O problema</a>
          <a id="onlis-nav-funcionalidades" href="#solucao" className="hover:text-primary">Funcionalidades</a>
          <a id="onlis-nav-resultado" href="#case" className="hover:text-primary">Resultado</a>
          <a id="onlis-nav-faq" href="#faq" className="hover:text-primary">FAQ</a>
        </nav>
        <Button asChild variant="secondary" className="h-auto max-w-[155px] whitespace-normal rounded-md px-4 py-2.5 text-xs font-semibold sm:max-w-none"><a id="onlis-cta-header" href="#demo">Quero uma demonstração</a></Button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-background pb-20 pt-32 md:pb-24 md:pt-40">
      <img src={heroBackground.url} alt="" fetchPriority="high" className="hero-background absolute inset-0 h-full w-full object-cover" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div>
          <Reveal><Pill>ContaLexx by Onlis</Pill></Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.12] text-foreground md:text-5xl">
              A gestão financeira do seu escritório de advocacia, <span className="text-primary">finalmente feita</span> <span className="text-secondary">para advogados.</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Comissões, contratos, horas, notas fiscais e fluxo de caixa em um só sistema. Sem planilha, sem ferramenta genérica, sem fechamento que leva semanas.
            </p>
          </Reveal>
          <Reveal delay={300} className="mt-8"><CtaButton id="onlis-cta-hero">Quero ver o ContaLexx funcionando</CtaButton></Reveal>
          <Reveal delay={400}>
            <ul className="mt-8 flex flex-col gap-3 text-sm text-foreground sm:max-w-xl sm:gap-3">
              {["Feito exclusivamente para escritórios de advocacia", "Comissões calculadas automaticamente", "Mais de 20 anos de experiência em sistemas de gestão"].map((s) => (
                <li key={s} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-lime" />{s}</li>
              ))}
            </ul>
          </Reveal>
        </div>
        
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
          <h2 className="mt-5 max-w-3xl text-3xl font-bold leading-tight text-foreground md:text-4xl">
            Seu escritório cresceu. <span className="text-secondary">A planilha do financeiro, não.</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pains.map((p, i) => (
            <Reveal key={p.t} delay={i * 100}>
              <div className={`group h-full rounded-lg border border-border border-t-2 ${p.c} bg-card p-7 transition-all hover:-translate-y-2 hover:shadow-card`}>
                <span className={`icon-hop grid h-12 w-12 place-items-center rounded-md ${p.ic}`}><p.icon className="h-6 w-6" /></span>
                <h3 className="mt-5 text-lg font-bold text-foreground">{p.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={500}>
            <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-lg bg-primary p-7 text-primary-foreground">
              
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
      
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal><Pill>Funcionalidades</Pill></Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 max-w-3xl text-3xl font-bold leading-tight text-foreground md:text-4xl">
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
                <div className={`group h-full rounded-lg border border-border border-t-2 ${b} bg-card p-7 transition-all hover:-translate-y-2 hover:shadow-card`}>
                  <span className={`icon-hop grid h-12 w-12 place-items-center rounded-md ${ic}`}><f.icon className="h-6 w-6" /></span>
                  <h3 className="mt-5 text-lg font-bold text-foreground">{f.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.d}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-14"><img src={dashboard.url} alt="Dashboard financeiro do ContaLexx" loading="lazy" className="w-full rounded-lg border border-border shadow-card" /></Reveal>
        <Reveal className="mt-12 flex justify-center"><CtaButton id="onlis-cta-funcionalidades">Quero uma demonstração</CtaButton></Reveal>
      </div>
    </section>
  );
}

function Case() {
  return (
    <section id="case" className="relative">
      <Wave fill="fill-secondary" />
      <div className="relative overflow-hidden bg-primary py-20 text-primary-foreground">
        <PillShape className="-left-16 bottom-6 h-28 w-56" tone="bg-background/10" />
        <PillShape className="-right-24 top-6 h-48 w-96 animate-float-slow" tone="bg-background/10" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <Reveal><Pill tone="light">Resultado real</Pill></Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                De 15 dias <span className="text-lime">para uma tarde.</span>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/90">
                Esse era o tempo que um escritório parceiro levava para fechar as comissões dos associados. Com o ContaLexx, o fechamento que tomava duas semanas da equipe passou a ser feito em uma tarde.
              </p>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Reveal delay={150} variant="reveal-zoom">
              <div className="rounded-lg border border-background/30 bg-background/15 p-6 backdrop-blur">
                <p className="text-5xl font-extrabold">15 <span className="text-2xl">dias</span></p>
                <p className="mt-2 text-sm text-primary-foreground/80">antes, com planilha</p>
              </div>
            </Reveal>
            <Reveal delay={300} variant="reveal-zoom">
              <div className="rounded-lg bg-background p-6 text-foreground shadow-card">
                <p className="text-5xl font-extrabold text-primary">1 <span className="text-2xl">tarde</span></p>
                <p className="mt-2 text-sm text-muted-foreground">com o ContaLexx</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
      <Wave fill="fill-secondary" flip bg="bg-primary" />
    </section>
  );
}

type Field = { name: string; label: string; type?: string; options?: readonly string[]; placeholder?: string };

function LeadForm({ fields, cta, micro }: { fields: Field[]; cta: string; micro?: string }) {
  const sendLead = useServerFn(submitLead);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ok">("idle");
  const [sendError, setSendError] = useState("");
  const sending = useRef(false);

  function validate(form: HTMLFormElement) {
    const data = Object.fromEntries(new FormData(form));
    const result = leadSchema.safeParse(data);
    if (!result.success) {
      const fields: Record<string, string> = {};
      result.error.issues.forEach((issue) => (fields[String(issue.path[0])] = issue.message));
      setErrors(fields);
    }
    return result;
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.stopPropagation();
    if (sending.current) return;
    const result = validate(event.currentTarget);
    if (!result.success) return;

    sending.current = true;
    setErrors({});
    setSendError("");
    setStatus("sending");
    try {
      const search = new URLSearchParams(window.location.search);
      const utms = Object.fromEntries(utmKeys.flatMap((key) => {
        const value = search.get(key);
        return value ? [[key, value.slice(0, 500)]] : [];
      }));
      const response = await sendLead({ data: { lead: result.data, utms } });
      if (!response.ok) {
        setStatus("idle");
        setSendError(response.reason === "configuration"
          ? "O formulário está temporariamente indisponível. Seus dados continuam aqui."
          : "Não foi possível enviar agora. Seus dados continuam aqui para você tentar novamente.");
        return;
      }
    } catch {
      setStatus("idle");
      setSendError("Não foi possível enviar agora. Seus dados continuam aqui para você tentar novamente.");
      return;
    } finally {
      sending.current = false;
    }
    setStatus("ok");
    const target = window as Window & { dataLayer?: Record<string, unknown>[] };
    (target.dataLayer ??= []).push({ event: "generate_lead", form_id: "onlis-demo-form" });
  }

  if (status === "ok")
    return (
      <div className="rounded-lg bg-card p-10 text-center shadow-card">
        <span className="mx-auto grid h-16 w-16 animate-wiggle place-items-center rounded-full bg-lime-soft"><Check className="h-8 w-8 text-foreground" /></span>
        <h3 className="mt-6 text-2xl font-bold text-foreground">Recebemos seu pedido!</h3>
        <p className="mt-3 text-muted-foreground">Um especialista entra em contato em breve para mostrar o ContaLexx na prática.</p>
      </div>
    );
  const input = "w-full rounded-md border border-input bg-background px-4 py-3.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15";
  return (
    <form id="onlis-demo-form" onSubmit={submit} aria-busy={status === "sending"} onInvalid={(event) => validate(event.currentTarget)} className="rounded-lg bg-card p-7 shadow-card md:p-9">
      <div className="grid gap-4 md:grid-cols-2">
        {fields.map((f) => (
          <label key={f.name} className={`block ${f.options ? "md:col-span-2" : ""}`}>
            <span className="mb-1.5 block text-sm font-semibold text-foreground">{f.label}</span>
            {f.options ? (
              <select required id={`onlis-demo-${f.name}`} aria-invalid={!!errors[f.name]} name={f.name} defaultValue="" className={input}>
                <option value="" disabled>Selecione</option>
                {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : (
              <input
                id={`onlis-demo-${f.name}`}
                aria-invalid={!!errors[f.name]}
                name={f.name}
                type={f.type ?? "text"}
                placeholder={f.placeholder}
                required
                minLength={f.name === "nome" || f.name === "empresa" ? 2 : undefined}
                maxLength={f.name === "nome" || f.name === "empresa" ? 100 : 255}
                autoComplete={f.name === "nome" ? "name" : f.type === "tel" ? "tel" : f.type === "email" ? "email" : undefined}
                onChange={f.type === "tel" ? (event) => {
                  event.currentTarget.value = formatWhatsApp(event.currentTarget.value);
                } : undefined}
                className={input}
              />
            )}
            {errors[f.name] && <span className="mt-1 block text-xs text-destructive">{errors[f.name]}</span>}
          </label>
        ))}
      </div>
      <Button id="onlis-demo-submit" disabled={status === "sending"} type="submit" variant="secondary" className="group mt-7 flex h-auto w-full items-center justify-center gap-3 whitespace-normal rounded-md px-6 py-4 font-semibold shadow-cta transition hover:-translate-y-1">
        {status === "sending" ? "Enviando…" : cta}<ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      </Button>
      {sendError && <p role="alert" className="mt-3 text-sm text-destructive">{sendError}</p>}
      {micro && <p className="mt-3 text-center text-xs text-muted-foreground">{micro}</p>}
    </form>
  );
}

function DemoForm() {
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
            cta="Quero minha demonstração"
            micro="Sem compromisso. Leva 1 minuto."
            fields={[
              { name: "nome", label: "Nome", placeholder: "Seu nome" },
              { name: "whatsapp", label: "WhatsApp", type: "tel", placeholder: "(11) 99999-9999" },
              { name: "email", label: "E-mail", type: "email", placeholder: "voce@escritorio.com.br" },
              { name: "empresa", label: "Qual o @ da sua empresa?", placeholder: "@suaempresa" },
              { name: "dificuldade", label: "Qual a maior dificuldade do seu escritório?", options: difficulties },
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
          <Reveal delay={100}><h2 className="mt-5 text-3xl font-bold text-foreground md:text-4xl">Perguntas <span className="text-primary">frequentes</span></h2></Reveal>
          <Reveal delay={200}><Scale className="mt-10 h-16 w-16 animate-float text-secondary" /></Reveal>
        </div>
        <div className="space-y-3">
          {faqs.map(([q, a], i) => (
            <Reveal key={q} delay={i * 80}>
              <div className={`rounded-lg border transition ${open === i ? "border-primary bg-primary-soft" : "border-border bg-card"}`}>
                <Button id={`onlis-faq-${i + 1}`} type="button" variant="ghost" onClick={() => setOpen(open === i ? -1 : i)} className="flex h-auto w-full items-center justify-between gap-4 whitespace-normal p-6 text-left font-semibold text-foreground" aria-expanded={open === i}>
                  {q}
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-transform ${open === i ? "rotate-45 bg-secondary text-secondary-foreground" : "bg-primary-soft text-primary"}`}><Plus className="h-4 w-4" /></span>
                </Button>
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
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <Reveal><span className="mx-auto grid h-14 w-14 animate-wiggle place-items-center rounded-lg bg-secondary text-secondary-foreground"><TrendingUp className="h-7 w-7" /></span></Reveal>
        <Reveal delay={100}>
          <h2 className="mt-6 text-3xl font-bold leading-tight text-foreground md:text-4xl">
            Tenha controle sobre cada <span className="text-primary">comissão, contrato</span> e <span className="text-secondary">recebimento</span> do seu escritório.
          </h2>
        </Reveal>
        <Reveal delay={200} className="mt-10 flex justify-center"><CtaButton id="onlis-cta-final" href="#demo">Quero organizar meu financeiro</CtaButton></Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-primary py-12 text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <Logo className="text-primary-foreground" />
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
