import type { ReactNode } from 'react';
import { ArrowRight, Gamepad2 } from 'lucide-react';
import { media } from '@/config/media';
import { site } from '@/config/site';
export function Brand({small=false}:{small?:boolean}) { return <span className={`brand ${small?'small':''}`}><img className="brand-avatar" src={media.avatar} alt="" width="30" height="30" fetchPriority="high"/><b>{site.name}.</b></span> }
export function Avatar({name='b',index=0}:{name?:string;index?:number}) {return <span className={`avatar avatar-${index%4}`} aria-hidden="true"><img src={media.people[index%3] ?? media.avatar} alt="" loading="lazy"/>{name.slice(0,1)}</span>}
export function AddButton({light=false}:{light?:boolean}){return <a className={`pill ${light?'light':''}`} href={site.links.add} target="_blank" rel="noreferrer"><Gamepad2 size={16}/>Adicionar ao Discord</a>}
export function DashboardButton(){return <a className="text-button" href={site.links.dashboard} target="_blank" rel="noreferrer">Abrir dashboard <ArrowRight size={16}/></a>}
export function SectionTitle({title,description,eyebrow}:{title:ReactNode;description?:string;eyebrow?:string}){return <div className="section-heading">{eyebrow&&<span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{description&&<p>{description}</p>}</div>}
export function Wave(){return <div className="wave" aria-hidden="true"><svg viewBox="0 0 1440 170" preserveAspectRatio="none">{Array.from({length:15},(_,i)=><path key={i} d={`M-100 ${25+i*5} C 250 ${210+i*3}, 460 ${170+i*4}, 770 ${75+i*4} S 1160 ${-60+i*5}, 1510 ${70+i*5}`} />)}</svg></div>}
export function Preview({title,children}:{title:string;children:ReactNode}){return <div className="preview"><div className="preview-head"><span>{title}</span><span className="preview-label">Prévia interativa</span></div>{children}</div>}
