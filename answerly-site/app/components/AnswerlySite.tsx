
"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone, MessageSquare, ShieldCheck, Globe, CalendarDays,
  LineChart as LineChartIcon, Lock, Headphones, Server, Zap,
  Languages, CheckCircle2, ChevronRight, Mail, Building2, Users, Play
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts';

const nav = [
  { label: 'Features', href: '#features' },
  { label: 'Industries', href: '#industries' },
  { label: 'Security', href: '#security' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Developers', href: '#developers' },
  { label: 'Resources', href: '#resources' },
  { label: 'About', href: '#about' },
];
const features = [
  { icon: <Phone className="w-6 h-6" />, title: '24/7 AI Receptionist', desc: 'Never miss a call. Voice that matches your brand and routes to the right place.' },
  { icon: <CalendarDays className="w-6 h-6" />, title: 'Scheduling & Reminders', desc: 'Two‑way calendar sync with Google & Microsoft. Automated confirmations and follow‑ups.' },
  { icon: <Languages className="w-6 h-6" />, title: '50+ Languages', desc: 'Serve customers globally with instant multilingual understanding and replies.' },
  { icon: <MessageSquare className="w-6 h-6" />, title: 'Omnichannel', desc: 'Phone, SMS, chat, email, and WhatsApp — unified. Seamless handoffs to humans.' },
  { icon: <LineChartIcon className="w-6 h-6" />, title: 'Analytics & Insights', desc: 'Transcripts, call summaries, lead scores, and KPIs in one dashboard.' },
  { icon: <Zap className="w-6 h-6" />, title: 'No‑Code Playbooks', desc: 'Drag‑and‑drop flows for FAQs, qualification, routing, and custom actions.' },
];
const industries = [
  { icon: <ShieldCheck className="w-5 h-5" />, title: 'Healthcare', items: ['HIPAA‑ready intake','Patient scheduling','After‑hours triage']},
  { icon: <Building2 className="w-5 h-5" />, title: 'Legal', items: ['Conflict checks','Case intake','Appointment routing']},
  { icon: <Users className="w-5 h-5" />, title: 'Real Estate', items: ['Lead capture','Tours & showings','Agent handoff']},
  { icon: <Headphones className="w-5 h-5" />, title: 'BPO/Contact Centers', items: ['Elastic capacity','QA & summaries','Cost per call insights']},
  { icon: <Server className="w-5 h-5" />, title: 'SaaS & IT', items: ['Tier‑0 deflection','Status updates','SAML/SSO ready']},
  { icon: <Globe className="w-5 h-5" />, title: 'Retail & E‑Com', items: ['Order help','Returns & exchanges','24/7 pre‑sales']},
];

const gradientText = 'bg-gradient-to-r from-[#4285F4] via-[#34A853] via-[#FBBC05] via-[#FF6D01] via-[#EA4335] to-[#A142F4] bg-clip-text text-transparent';
const analyticsData = [
  { name: 'Mon', calls: 320, leads: 42 },
  { name: 'Tue', calls: 365, leads: 47 },
  { name: 'Wed', calls: 412, leads: 55 },
  { name: 'Thu', calls: 398, leads: 51 },
  { name: 'Fri', calls: 520, leads: 72 },
  { name: 'Sat', calls: 610, leads: 83 },
  { name: 'Sun', calls: 280, leads: 36 },
];

function SectionHeader({ kicker, title, subtitle }:{kicker?:string, title:string, subtitle?:string}){
  return (
    <div className="max-w-3xl mx-auto text-center mb-12">
      {kicker && (<Badge variant="secondary" className="mb-3 text-sm tracking-wide">{kicker}</Badge>)}
      <h2 className={`text-3xl md:text-5xl font-extrabold ${gradientText}`}>{title}</h2>
      {subtitle && <p className="text-muted-foreground mt-4 text-lg">{subtitle}</p>}
    </div>
  );
}

function NavBar(){
  const [open,setOpen]=useState(false);
  return (
    <div className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <a href="#top" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-[#4285F4] via-[#FBBC05] to-[#A142F4]" />
            <span className={`text-xl font-extrabold ${gradientText}`}>Answerly</span>
          </a>
          <div className="hidden md:flex items-center gap-6">
            {nav.map(n=>(<a key={n.href} href={n.href} className="text-sm text-muted-foreground hover:text-black">{n.label}</a>))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" asChild={undefined as any}><a href="#contact">Log in</a></Button>
            <Button asChild={undefined as any}><a href="#demo">Start Free Trial</a></Button>
          </div>
          <Button variant="ghost" className="md:hidden" onClick={()=>setOpen(!open)}><span className="sr-only">Menu</span>≡</Button>
        </div>
        {open && (
          <div className="md:hidden pb-4">
            <div className="grid gap-2">
              {nav.map(n=>(<a key={n.href} href={n.href} onClick={()=>setOpen(false)} className="px-2 py-2 rounded hover:bg-muted text-sm">{n.label}</a>))}
              <div className="flex gap-2 pt-2">
                <Button className="flex-1" asChild={undefined as any}><a href="#demo">Start Free</a></Button>
                <Button className="flex-1" variant="outline" asChild={undefined as any}><a href="#contact">Log in</a></Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Hero(){
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#E8F0FE] via-white to-white" />
      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-16 pb-24 relative">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className={`text-4xl md:text-6xl font-extrabold leading-tight ${gradientText}`}>
              Answerly: The Future of Customer Conversations
            </motion.h1>
            <p className="mt-5 text-lg text-muted-foreground">
              AI‑powered reception, scheduling, and support — tailored for businesses of every size, trusted by enterprises. Never miss a call again.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button>Start Free Trial</Button>
              <Button variant="outline" asChild={undefined as any}><a href="#demo" className="flex items-center gap-2"><span>▶</span> Book an Enterprise Demo</a></Button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">✅ SOC 2 • HIPAA • GDPR</div>
              <div className="flex items-center gap-2">🔒 SSO/SAML</div>
              <div className="flex items-center gap-2">🌐 50+ languages</div>
            </div>
          </div>
          <div>
            <Card className="shadow-xl">
              <CardHeader><CardTitle className="flex items-center gap-2">📈 Live Insights</CardTitle></CardHeader>
              <CardContent>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={analyticsData} margin={{ left: 0, right: 0, top: 10, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4285F4" stopOpacity={0.6} />
                          <stop offset="95%" stopColor="#4285F4" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#34A853" stopOpacity={0.6} />
                          <stop offset="95%" stopColor="#34A853" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Area type="monotone" dataKey="calls" stroke="#4285F4" fill="url(#colorCalls)" />
                      <Area type="monotone" dataKey="leads" stroke="#34A853" fill="url(#colorLeads)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                  <div className="p-3 rounded-lg bg-muted flex items-center justify-between"><span>Avg. Handle Time</span><strong>41s</strong></div>
                  <div className="p-3 rounded-lg bg-muted flex items-center justify-between"><span>Leads Captured</span><strong>+62%</strong></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="mt-16 opacity-80">
          <p className="text-center text-sm text-muted-foreground mb-4">Trusted by modern teams</p>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 items-center">
            {['Veridian','Northwind','Globex','Initech','Acme','Umbrella'].map(logo=>(
              <div key={logo} className="h-10 bg-muted rounded-lg flex items-center justify-center text-xs font-medium">{logo}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Features(){
  return (
    <section id="features" className="py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeader kicker="Capabilities" title="Enterprise‑grade features without the enterprise friction" subtitle="Answerly blends powerful AI with human‑friendly controls so your team scales support, not headcount." />
        <div className="grid md:grid-cols-3 gap-6">
          {features.map(f=>(
            <Card key={f.title} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="p-2 rounded-xl bg-gradient-to-br from-[#E8F0FE] to-white text-primary">{f.icon}</div>
                <CardTitle className="text-lg">{f.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">{f.desc}</CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm">
          <Badge variant="outline" className="gap-2">✅ Salesforce & HubSpot</Badge>
          <Badge variant="outline" className="gap-2">✅ Zendesk & Freshdesk</Badge>
          <Badge variant="outline" className="gap-2">✅ Google & Microsoft 365</Badge>
          <Badge variant="outline" className="gap-2">✅ Twilio, SIP & PSTN</Badge>
        </div>
      </div>
    </section>
  );
}

function Industries(){
  return (
    <section id="industries" className="py-20 bg-gradient-to-b from-white to-[#F8FAFF]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeader kicker="Solutions" title="Built for every team, from clinics to call centers" subtitle="Pre‑tuned playbooks and controls for your world — plus custom flows in clicks." />
        <div className="grid md:grid-cols-3 gap-6">
          {industries.map(ind=>(
            <Card key={ind.title} className="hover:shadow-md transition-shadow">
              <CardHeader className="flex items-center justify-between flex-row">
                <CardTitle className="flex items-center gap-2 text-lg">{ind.icon} {ind.title}</CardTitle>
                <Badge variant="secondary">Case Study</Badge>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {ind.items.map(x=>(<li key={x} className="flex items-center gap-2">✅ {x}</li>))}
                </ul>
                <button className="mt-2 text-sm underline">Read how it works →</button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Security(){
  const items = [
    { icon: <ShieldCheck className="w-6 h-6" />, title: 'Compliance', desc: 'SOC 2 Type II, ISO 27001, HIPAA addendum, GDPR DPA. Regional data residency options.' },
    { icon: <Lock className="w-6 h-6" />, title: 'Security', desc: 'SSO/SAML, SCIM, RBAC, audit logs, encryption in transit & at rest.' },
    { icon: <Server className="w-6 h-6" />, title: 'Reliability', desc: 'Multi‑region, autoscaling, 99.99% uptime SLA with proactive monitoring.' },
  ];
  return (
    <section id="security" className="py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeader kicker="Trust Center" title="Enterprise‑grade security. Transparent by design." subtitle="Your data is your data. Answerly is built with layered security and rigorous third‑party audits." />
        <div className="grid md:grid-cols-3 gap-6">
          {items.map(x=>(
            <Card key={x.title} className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="p-2 rounded-xl bg-gradient-to-br from-[#E8F0FE] to-white text-primary">{x.icon}</div>
                <CardTitle className="text-lg">{x.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">{x.desc}</CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-10 grid md:grid-cols-3 gap-6 text-sm">
          <div className="p-4 rounded-xl bg-muted">SOC2 Report • Pen Test Summary • Status Page</div>
          <div className="p-4 rounded-xl bg-muted">DPA • Sub‑processors • Data Retention & Residency</div>
          <div className="p-4 rounded-xl bg-muted">Security Contact • Bug Bounty • Responsible Disclosure</div>
        </div>
      </div>
    </section>
  );
}

function Pricing(){
  const [annual, setAnnual] = useState(true);
  const price = (m:number) => (annual ? Math.round(m * 12 * 0.8) : m);
  const suffix = annual ? '/yr' : '/mo';
  const tiers = [
    { name:'Starter', price: price(49), pitch:'Solo operators and new ventures', features:['1 line','500 minutes','Basic playbooks','Email support'], cta:'Start Free', featured:false },
    { name:'Growth', price: price(199), pitch:'Growing teams with multiple lines', features:['5 lines','5,000 minutes','Omnichannel','Calendar sync','Integrations'], cta:'Start 14‑day Trial', featured:true },
    { name:'Pro', price: price(499), pitch:'Advanced AI & analytics', features:['20 lines','20,000 minutes','Insights dashboard','Playbook library','Priority support'], cta:'Upgrade', featured:false },
    { name:'Enterprise', price: 'Custom', pitch:'Fortune‑500 scale & control', features:['Unlimited lines','SSO/SAML & SCIM','SLA & DPA','Dedicated CSM','Custom integrations'], cta:'Talk to Sales', featured:false },
  ];
  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-[#F8FAFF] to-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeader kicker="Pricing" title="Plans that scale with you" subtitle="Simple pricing for startups — robust options for enterprises. Save 20% with annual." />
        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="text-sm text-muted-foreground">Monthly</span>
          <Switch checked={annual} onCheckedChange={setAnnual} />
          <span className="text-sm font-medium">Annual (‑20%)</span>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {tiers.map(t=>(
            <Card key={t.name} className={`flex flex-col ${t.featured ? 'ring-2 ring-[#4285F4]' : ''}`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">{t.name}</CardTitle>
                  {t.featured && <Badge>Most Popular</Badge>}
                </div>
                <div className="mt-4">
                  <div className="text-3xl font-extrabold">
                    {typeof t.price === 'number' ? (<><span>{t.price.toLocaleString()}</span><span className="text-base text-muted-foreground">{suffix}</span></>) : (<span>{t.price}</span>)}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{t.pitch}</p>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2 text-sm">
                  {t.features.map(f=>(<li key={f} className="flex items-center gap-2">✅ {f}</li>))}
                </ul>
                <Button className="w-full mt-6">{t.cta}</Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="text-center text-xs text-muted-foreground mt-6">Minutes overage billed per‑second at competitive rates. Volume discounts apply.</p>
      </div>
    </section>
  );
}

function Developers(){
  return (
    <section id="developers" className="py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeader kicker="Developers" title="Open platform. Powerful API." subtitle="Integrate Answerly anywhere: fetch transcripts, trigger playbooks, or embed smart widgets." />
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          <Card>
            <CardHeader><CardTitle>Simple, modern REST API</CardTitle></CardHeader>
            <CardContent>
              <pre className="bg-muted p-4 rounded-xl text-xs overflow-auto">{`curl -X POST https://api.answerly.ai/v1/calls \\n  -H "Authorization: Bearer $ANSWERLY_KEY" \\n  -H "Content-Type: application/json" \\n  -d '{\n    "from": "+14155550123",\n    "to": "+18005550199",\n    "playbook_id": "pbk_123",\n    "metadata": {"source": "web-form"}\n  }'`}</pre>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Webhooks & SDKs</CardTitle></CardHeader>
            <CardContent className="text-muted-foreground">
              <ul className="space-y-2 text-sm">
                <li>✅ Webhooks for events (call.completed, lead.created)</li>
                <li>✅ JS widget for site chat & callbacks</li>
                <li>✅ OAuth apps and custom scopes</li>
              </ul>
            </CardContent>
          </Card>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Badge variant="outline">TypeScript SDK</Badge>
          <Badge variant="outline">Python SDK</Badge>
          <Badge variant="outline">Postman Collection</Badge>
          <Badge variant="outline">OpenAPI Spec</Badge>
        </div>
      </div>
    </section>
  );
}

function Resources(){
  const items = [
    { title: 'The ROI of AI Reception', tag: 'Whitepaper' },
    { title: 'Playbook Library: From FAQ to Escalation', tag: 'Guide' },
    { title: 'Scaling Support to 1M Calls/Month', tag: 'Case Study' },
    { title: 'How to Run HIPAA‑Ready AI', tag: 'Checklist' },
  ];
  return (
    <section id="resources" className="py-20 bg-gradient-to-b from-white to-[#F8FAFF]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeader kicker="Resources" title="Everything you need to evaluate Answerly" subtitle="Deep dives, case studies, and ROI templates for your team and stakeholders." />
        <div className="grid md:grid-cols-4 gap-6">
          {items.map(r=>(
            <Card key={r.title} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <Badge className="w-fit mb-2" variant="secondary">{r.tag}</Badge>
                <CardTitle className="text-lg">{r.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <button className="text-sm underline">Read more →</button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function About(){
  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeader kicker="About" title="On a mission to make every business sound Fortune‑500 ready" subtitle="We believe every call deserves instant, helpful answers — and every team deserves time back." />
        <div className="grid md:grid-cols-3 gap-6">
          <Card><CardHeader><CardTitle>Global Footprint</CardTitle></CardHeader><CardContent className="text-muted-foreground">Offices in SF, NYC, London, Singapore. 24/7 on‑call teams.</CardContent></Card>
          <Card><CardHeader><CardTitle>Leadership</CardTitle></CardHeader><CardContent className="text-muted-foreground">Veterans from cloud, telecom, and AI research. Advisors from Fortune 500s.</CardContent></Card>
          <Card><CardHeader><CardTitle>Careers</CardTitle></CardHeader><CardContent className="text-muted-foreground">We’re hiring builders and customer‑obsessed operators. Join us.</CardContent></Card>
        </div>
      </div>
    </section>
  );
}

function DemoContact(){
  return (
    <section id="demo" className="py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeader kicker="Get Started" title="See Answerly in action" subtitle="Start free in minutes — or book a tailored enterprise demo." />
        <div className="grid md:grid-cols-2 gap-6 items-start">
          <Card>
            <CardHeader><CardTitle>Start Free Trial</CardTitle></CardHeader>
            <CardContent className="grid gap-3">
              <Input placeholder="Work email" />
              <Input placeholder="Company" />
              <Input placeholder="Phone number" />
              <Button className="w-full">Create Account</Button>
              <p className="text-xs text-muted-foreground">By continuing, you agree to our Terms and Privacy.</p>
            </CardContent>
          </Card>
          <Card id="contact">
            <CardHeader><CardTitle>Book an Enterprise Demo</CardTitle></CardHeader>
            <CardContent className="grid gap-3">
              <div className="grid md:grid-cols-2 gap-3">
                <Input placeholder="Full name" />
                <Input placeholder="Work email" />
              </div>
              <Input placeholder="Company" />
              <div className="grid md:grid-cols-2 gap-3">
                <Input placeholder="# of agents" />
                <Input placeholder="Industry" />
              </div>
              <Textarea placeholder="What problems can we solve?" rows={4} />
              <Button className="w-full">Request Demo</Button>
              <p className="text-xs text-muted-foreground flex items-center gap-2">✉ sales@answerly.ai</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function CTA(){
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="rounded-3xl p-10 md:p-14 bg-gradient-to-r from-[#4285F4] via-[#34A853] via-[#FBBC05] via-[#FF6D01] via-[#EA4335] to-[#A142F4]">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white">Your customers deserve an instant response.</h3>
              <p className="text-white/90 mt-2">Let Answerly greet, qualify, and book — while your team focuses on what matters.</p>
            </div>
            <div className="flex gap-3 md:justify-end">
              <Button className="bg-white text-black hover:bg-white/90">Start Free</Button>
              <Button variant="outline" className="bg-transparent text-white border-white hover:bg-white/10">Talk to Sales</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer(){
  const columns = [
    { title: 'Product', items: ['Features','Pricing','Security','Status']},
    { title: 'Company', items: ['About','Careers','Press','Contact']},
    { title: 'Developers', items: ['API','Docs','SDKs','Changelog']},
    { title: 'Resources', items: ['Blog','Guides','Case Studies','Help Center']},
  ];
  return (
    <footer className="border-t">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-[#4285F4] via-[#FBBC05] to-[#A142F4]" />
              <span className={`text-xl font-extrabold ${gradientText}`}>Answerly</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm">AI‑powered reception, scheduling, and support. Built for teams that value speed, accuracy, and a delightful customer experience.</p>
            <div className="flex gap-2 mt-4">
              <Badge variant="outline">SOC 2</Badge>
              <Badge variant="outline">HIPAA</Badge>
              <Badge variant="outline">GDPR</Badge>
            </div>
          </div>
          {columns.map(c=>(
            <div key={c.title}>
              <h4 className="font-semibold mb-3">{c.title}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {c.items.map(i=>(<li key={i}><a href="#" className="hover:text-black">{i}</a></li>))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Answerly, Inc. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-black">Terms</a>
            <a href="#" className="hover:text-black">Privacy</a>
            <a href="#" className="hover:text-black">Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function AnswerlySite(){
  return (
    <div className="min-h-screen text-black bg-white">
      <NavBar/>
      <Hero/>
      <Features/>
      <Industries/>
      <Security/>
      <Pricing/>
      <Developers/>
      <Resources/>
      <About/>
      <DemoContact/>
      <CTA/>
      <Footer/>
    </div>
  );
}
