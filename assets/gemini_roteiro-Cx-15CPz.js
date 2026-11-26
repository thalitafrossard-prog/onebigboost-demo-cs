import{Q as e}from"./index-k0-Jv4T-.js";import{A as t,D as n,O as r,b as i,j as a,k as o}from"./proxy-client-dH-aQg58.js";import{n as s}from"./client-VLW_ewM8.js";import{r as c}from"./origemTrafego-CszQ2oFr.js";function l(e){let t=e.substring(0,3e3);return/[ãõçêôàáéíóúâîû]|\b(você|para|com|que|por|uma|dos|das|não|também|são|está|assim|então|pelo|pela|isso|esse|nossa|nosso)\b/i.test(t)?`pt-BR`:`en-US`}function u(e){return e===`pt-BR`?`**REGRAS OBRIGATÓRIAS DE QUALIDADE LINGUÍSTICA (pt-BR):**
TODO o texto gerado DEVE estar em Português Brasileiro impecável. Siga rigorosamente:

1. **Idioma:** Português brasileiro (pt-BR). NUNCA misture com outros idiomas, exceto nomes próprios ou termos técnicos sem tradução consagrada.
2. **Ortografia:** Siga o Acordo Ortográfico vigente. Acentue corretamente TODAS as palavras (é, á, ã, ê, ô, ç, etc.). Exemplo: "vídeo" (nunca "video"), "é possível" (nunca "e possivel"), "você" (nunca "voce").
3. **Concordância Verbal:** O verbo DEVE concordar em número e pessoa com o sujeito.
4. **Concordância Nominal:** Artigos, adjetivos e pronomes DEVEM concordar em gênero e número com o substantivo.
5. **Regência Verbal e Nominal:** Use as preposições corretas.
6. **Crase:** Aplique corretamente. Use crase quando houver a fusão de "a" (preposição) + "a" (artigo).
7. **Pronomes e Registro:** Use "você/vocês" de forma consistente. Evite "a gente" — prefira "nós" em textos formais.
8. **Pontuação:** Use vírgulas antes de conjunções adversativas, após orações subordinadas deslocadas.
9. **Evite Vícios de Linguagem:** Gerundismo, pleonasmo, cacofonia, queísmo excessivo.
10. **Revisão Final Obrigatória:** Releia internamente CADA frase e corrija qualquer erro. Esta etapa é OBRIGATÓRIA.
`:`**MANDATORY LINGUISTIC QUALITY RULES (${e}):**
ALL generated text MUST be in impeccable ${e}. Follow strictly:

1. **Language:** Use ${e} exclusively.
2. **Spelling:** Follow current spelling conventions for ${e}.
3. **Grammar:** Subject-verb agreement must be correct.
4. **Articles & Determiners:** Use correct articles consistently.
5. **Punctuation:** Use commas, periods, and other punctuation correctly.
6. **Avoid:** Run-on sentences, redundancies, pleonasms.
7. **Final Check:** Re-read EVERY sentence internally and fix any error. This step is MANDATORY.
`}u(`pt-BR`);function d(e){let t=e.origemTrafego&&c(e.format)?e.origemTrafego:void 0,n=e=>e?.trim()||void 0,r=t===`pesquisa`||t===`externo`;return{origemTrafego:t,proximoVideo:n(e.proximoVideo),videoAnterior:t===`sugeridos`?n(e.videoAnterior):void 0,consultaPesquisa:r?n(e.consultaPesquisa):void 0,consultasSecundarias:r?n(e.consultasSecundarias):void 0,subtipoExterno:t===`externo`?n(e.subtipoExterno):void 0,contextoExterno:r?n(e.contextoExterno):void 0,tituloThumb:t===`navegacao`?n(e.tituloThumb):void 0}}async function f(t){let{plano:n}=await o({channelName:t.channelName,format:t.format,duration:t.duration,pauta:t.pauta,knowledgeBase:t.knowledgeBaseChannel??void 0,channelId:t.channelId??e.getState().selectedChannel?.id,...d(t)});return n}const p=140,m=[{id:`VOD`,name:`VOD`,description:`Vídeo gravado (10-18 min)`},{id:`Live`,name:`Live`,description:`Estrutura de transmissão ao vivo`},{id:`Shorts`,name:`Shorts`,description:`Vídeo vertical (<60s)`}],h=[{id:`Pauta`,name:`A partir de Pauta`},{id:`Transcrição`,name:`A partir de Transcrição`}];function g(e){let t=e.trim().split(`
`),n=t.findIndex(e=>e.toLowerCase().includes(`visual`)&&e.toLowerCase().includes(`áudio`));if(n===-1)return[];let r=n+1;return t[r]&&t[r].includes(`---`)&&r++,t.slice(r).map(e=>{if(e.trim()===``)return null;let t=e.split(`|`).map(e=>e.trim());return t.length>=3?{visual:t[1]||``,audio:t[2]||``}:null}).filter(e=>e!==null)}async function _(e,t){if(!e.length)return e;try{let{corrected:n}=await i({texts:e.map(e=>e.audio),language:t});return e.map((e,t)=>({...e,audio:n[t]??e.audio}))}catch{return console.warn(`[Roteiro] Revisão linguística do ÁUDIO falhou, usando texto original.`),e}}async function v(t){let n=l(t.pauta),i=t.channelId??e.getState().selectedChannel?.id,a=await r({channelName:t.channelName,format:t.format,duration:t.duration,pauta:t.pauta,knowledgeBase:t.knowledgeBaseChannel??void 0,pesquisa:t.pesquisa??void 0,language:n,channelId:i,planoInterno:t.planoInterno?.trim()||void 0,...d(t)}),o=g(a.script),s=a.idioma??n,c=o.length?await _(o,s):[];return{script:c.length?c:[{visual:``,audio:a.script}],verification:{status:`NOT_ATTEMPTED`,claim:`Roteiro gerado via proxy.`,sources:[]},origemTrafego:a.origemTrafego??null,capitulos:a.capitulos,checagem:a.checagem,tokensUsed:a.tokensUsed??void 0,aiModel:a.aiModel??void 0}}async function y(n){let r=l(n.pauta),{research:i,sources:a}=await t({channelName:n.channelName,pauta:n.pauta,knowledgeBase:n.knowledgeBase??void 0,language:r,channelId:n.channelId??e.getState().selectedChannel?.id});return{research:i,sources:a??[]}}async function b(e){try{let{theme:t}=await a({pauta:e});return t||`N/A`}catch(e){return console.warn(`[Roteiro] summarizeTheme falhou:`,s(e)),`N/A`}}async function x(e,t){try{let{rows:r}=await n({selection:e,instruction:t});return Array.isArray(r)&&r.length>0?_(r,l(e.map(e=>e.audio).join(` `))):[]}catch(e){throw console.error(`[Roteiro Edit] Failed:`,s(e)),Error(`Falha ao editar seleção do roteiro.`)}}const S=`
## Base de Conhecimento Geral: Roteirização Estratégica para YouTube

### 1. Princípios Fundamentais
A função principal é estruturar roteiros que atendam aos pilares do algoritmo: **retenção** e **engajamento**.

### 2. Estrutura Clássica de VOD (3 Partes)
- **Parte 1: Introdução (Gancho/Hook)** - Primeiros 30 segundos, decisão nos 7 segundos iniciais
- **Parte 2: Conteúdo Principal** - Organizado em 2-3 blocos claros
- **Parte 3: Conclusão (CTA)** - Resumo + Call-to-Action claro

### 3. Diretrizes por Formato

**VOD:**
- Gancho impactante nos primeiros 5-7 segundos
- Promessa clara conectada ao título
- Conteúdo dividido em blocos
- Pattern Interrupts a cada 1-2 minutos
- CTA final claro e objetivo

**SHORTS:**
- Gancho imediato (1-2 segundos)
- UMA única mensagem/ideia
- Ritmo rápido e direto
- Final que conecta com o início (loop)

**LIVE:**
- Estrutura de Blocos (Conteúdo + Interação)
- Abertura com promessa clara
- Pontos de engajamento com audiência
- CTAs finais objetivos

### 4. Técnicas de Persuasão
- Prova Social
- Autoridade
- Escassez/Urgência
- Reciprocidade
- Storytelling
- Curiosidade

### 5. Formato de Saída
Tabela com duas colunas:
| VISUAL (O que deve aparecer na cena) | ÁUDIO (O que será falado) |

Use colchetes para instruções: [B-ROLL DE...], [TEXTO NA TELA: ...], [GRÁFICO MOSTRANDO...]
`;export{x as a,y as c,h as i,b as l,m as n,v as o,S as r,f as s,p as t,l as u};