import { createFileRoute } from '@tanstack/react-router';
import { ArrowUpRight, Gamepad2, ShieldCheck } from 'lucide-react';
import { Analytics } from '@/components/bya/analytics';
import { site } from '@/config/site';
import { media } from '@/config/media';
export const Route=createFileRoute('/login')({head:()=>({meta:[{title:'Dashboard — Bya'},{name:'description',content:'Prévia ilustrativa do painel da Bya.'},{property:'og:title',content:'Dashboard — Bya'},{property:'og:description',content:'Acompanhe sua comunidade em um só lugar.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Login});
function Login(){return <main className="public-page container"><div className="login-demo"><div><span className="eyebrow">Prévia ilustrativa do painel</span><h1><img src={media.avatar} alt="Bya"/>Olá, Bya</h1><p>Acompanhe o que acontece na sua comunidade.</p></div><aside className="login-card"><Gamepad2 size={28}/><h2>Seu servidor, em um só lugar.</h2><p>Este projeto-base não está conectado ao Discord. Para acessar o serviço original, continue abaixo.</p><a className="pill light" href={site.links.dashboard} target="_blank" rel="noreferrer">Abrir dashboard original <ArrowUpRight size={15}/></a><span className="muted"><ShieldCheck size={14}/> Nenhuma conta é criada nesta prévia.</span></aside></div><Analytics/></main>}
