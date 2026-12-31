import { createFileRoute } from '@tanstack/react-router';
import { Hero } from '@/components/bya/hero';
import { Assistant, Partner } from '@/components/bya/assistant';
import { Integrations } from '@/components/bya/integrations';
import { Features, MoreFeatures } from '@/components/bya/features';
import { Analytics, LastFm } from '@/components/bya/analytics';
import { Communities, FAQ, FinalCTA } from '@/components/bya/footer';
export const Route=createFileRoute('/')({head:()=>({meta:[{title:'Bya — Uma parceira para sua comunidade'},{name:'description',content:'Tudo para seu servidor Discord. Assistente, tickets, níveis, proteção e personalização em uma só Bya.'},{property:'og:title',content:'Bya — Uma parceira para sua comunidade'},{property:'og:description',content:'Tudo para seu servidor Discord em uma só Bya.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Index});
function Index(){return <main id="conteudo"><Hero/><Partner/><Assistant/><Integrations/><Features/><MoreFeatures/><Analytics/><LastFm/><Communities/><FAQ/><FinalCTA/></main>}
