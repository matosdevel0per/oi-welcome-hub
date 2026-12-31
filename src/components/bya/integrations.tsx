import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { site } from '@/config/site';
import { SectionTitle, Wave } from './shared';
export function Integrations(){return <section className="integrations-section" id="integracoes"><SectionTitle title={<>Integrações com suas <span>plataformas favoritas</span></>} description="Música, vídeos e redes sociais que sua comunidade já acompanha, dentro do Discord."/><div className="integration-grid container">{site.integrations.map(i=><Link to="/comandos" search={{q:i.name}} className={`integration-card ${i.tone}`} key={i.name}><div><span className="platform-icon">{i.symbol}</span><h3>{i.name}</h3><ArrowUpRight className="integration-arrow" size={18}/></div><p>{i.detail}</p></Link>)}</div><Wave/></section>}
