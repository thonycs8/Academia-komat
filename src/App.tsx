import { useMemo, useState } from 'react'
import { BookOpen, Boxes, DoorOpen, Factory, HardHat, Layers3, Search, ShieldCheck, GraduationCap, CheckCircle2, ChevronDown, ChevronRight, Menu, X, Wrench, PanelTop, Ruler, ClipboardCheck, Info, Construction, BookMarked, FileText, ListChecks, Award, ExternalLink, Play, RotateCcw, CircleHelp, ArrowLeft, ArrowRight, Check, AlertTriangle, Home, Library, Gauge, PackageCheck } from 'lucide-react'
import { modules, glossary, checklists, quiz, references, type Lesson } from './data/academy'

type Page = 'home' | 'lesson' | 'glossary' | 'checklists' | 'assessment' | 'library'
const icons = [ShieldCheck, Boxes, Layers3, PanelTop, DoorOpen, Factory, HardHat]

function App() {
  const [active, setActive] = useState(modules[0].id)
  const [selected, setSelected] = useState(modules[0].lessons[0].id)
  const [page, setPage] = useState<Page>('home')
  const [query, setQuery] = useState('')
  const [completed, setCompleted] = useState<string[]>(() => JSON.parse(localStorage.getItem('komat-progress') || '[]'))
  const [checks, setChecks] = useState<Record<string, boolean>>(() => JSON.parse(localStorage.getItem('komat-checks') || '{}'))
  const [menuOpen, setMenuOpen] = useState(false)
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [glossaryQuery, setGlossaryQuery] = useState('')
  const [expanded, setExpanded] = useState<string | null>(null)

  const current = modules.find(m => m.id === active) ?? modules[0]
  const lesson = current.lessons.find(l => l.id === selected) ?? current.lessons[0]
  const allLessons = modules.flatMap(m => m.lessons)
  const total = allLessons.length
  const progress = Math.round(completed.length / total * 100)
  const filteredModules = useMemo(() => modules.filter(m => (m.title + ' ' + m.description + ' ' + m.lessons.map(l => l.title).join(' ')).toLowerCase().includes(query.toLowerCase())), [query])
  const filteredGlossary = useMemo(() => glossary.filter(g => (g.term + ' ' + g.definition).toLowerCase().includes(glossaryQuery.toLowerCase())), [glossaryQuery])
  const done = completed.includes(lesson.id)

  function setDone() {
    const next = done ? completed.filter(x => x !== lesson.id) : [...completed, lesson.id]
    setCompleted(next); localStorage.setItem('komat-progress', JSON.stringify(next))
  }
  function chooseLesson(moduleId: string, lessonId: string) {
    setActive(moduleId); setSelected(lessonId); setPage('lesson'); setMenuOpen(false)
  }
  function chooseModule(id: string) {
    const m = modules.find(x => x.id === id)!
    setActive(id); setSelected(m.lessons[0].id); setPage('home'); setMenuOpen(false)
  }
  function toggleCheck(id: string) {
    const next = { ...checks, [id]: !checks[id] }
    setChecks(next); localStorage.setItem('komat-checks', JSON.stringify(next))
  }
  function navigate(next: Page) { setPage(next); setMenuOpen(false); if (next === 'assessment') setQuizSubmitted(false) }
  const currentIcon = icons[modules.findIndex(m => m.id === active)] ?? BookOpen
  const CurrentIcon = currentIcon
  const activeChecklist = checklists.find(c => c.id === expanded)

  return <div className="app-shell">
    <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
      <div className="brand"><div className="brand-mark">K</div><div><strong>ACADEMIA <span>KOMAT</span></strong><small>FORMAÇÃO TÉCNICA</small></div><button className="close-menu" onClick={()=>setMenuOpen(false)} aria-label="Fechar menu"><X size={19}/></button></div>
      <div className="side-label">CENTRO DE APRENDIZAGEM</div>
      <div className="searchbox"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Pesquisar módulos..."/></div>
      <nav className="nav-list">
        <button className={`nav-item ${page==='home'?'active':''}`} onClick={()=>navigate('home')}><Home size={18}/><span>Visão geral</span></button>
        {filteredModules.map((m,i) => { const I=icons[modules.findIndex(x=>x.id===m.id)] ?? BookOpen; return <button key={m.id} className={`nav-item ${active===m.id && (page==='lesson'||page==='home')?'active':''}`} onClick={()=>chooseModule(m.id)}><I size={18}/><span>{m.title}</span><ChevronRight size={14} className="nav-arrow"/></button> })}
      </nav>
      <div className="side-label secondary-label">FERRAMENTAS DE FORMAÇÃO</div>
      <nav className="nav-list utility-nav">
        <button className={`nav-item ${page==='glossary'?'active':''}`} onClick={()=>navigate('glossary')}><BookMarked size={18}/><span>Glossário técnico</span></button>
        <button className={`nav-item ${page==='checklists'?'active':''}`} onClick={()=>navigate('checklists')}><ListChecks size={18}/><span>Checklists</span></button>
        <button className={`nav-item ${page==='assessment'?'active':''}`} onClick={()=>navigate('assessment')}><Award size={18}/><span>Teste de conhecimentos</span></button>
        <button className={`nav-item ${page==='library'?'active':''}`} onClick={()=>navigate('library')}><Library size={18}/><span>Biblioteca técnica</span></button>
      </nav>
      <div className="sidebar-bottom"><div className="progress-mini"><div className="progress-label"><span>O TEU PROGRESSO</span><strong>{progress}%</strong></div><div className="progress-track"><i style={{width:progress+'%'}}/></div><small>{completed.length} de {total} lições concluídas</small></div><div className="sidebar-note"><ShieldCheck size={17}/><span>Aprende com segurança. Confirma sempre o procedimento oficial do sistema.</span></div></div>
    </aside>
    {menuOpen && <button className="scrim" onClick={()=>setMenuOpen(false)} aria-label="Fechar menu"/>}
    <main className="main">
      <header className="topbar"><button className="mobile-menu" onClick={()=>setMenuOpen(true)} aria-label="Abrir menu"><Menu/></button><div className="crumb">Academia <ChevronRight size={14}/> Formação <ChevronRight size={14}/> <b>{page==='home'?'Visão geral':page==='lesson'?current.title:page==='glossary'?'Glossário':page==='checklists'?'Checklists':page==='assessment'?'Avaliação':'Biblioteca técnica'}</b></div><div className="top-right"><span className="online-dot"/> <span>Área de aprendizagem</span><div className="avatar">A</div></div></header>
      <div className="content">
        {page==='home' && <>
          <section className="welcome"><div><div className="eyebrow"><GraduationCap size={15}/> A TUA FORMAÇÃO, PASSO A PASSO</div><h1>Domina o trabalho.<br/><span>Conhece cada detalhe.</span></h1><p>Aprende a identificar sistemas, componentes, portas, processos de fábrica e montagem em obra. Um percurso prático, organizado e progressivo.</p><div className="welcome-actions"><button className="primary-btn" onClick={()=>{setPage('lesson');document.getElementById('lesson-content')?.scrollIntoView({behavior:'smooth'})}}><BookOpen size={16}/> Continuar a aprender</button><button className="text-btn" onClick={()=>navigate('library')}>Consultar documentação <ChevronRight size={15}/></button></div></div><div className="hero-art"><div className="art-glow"/><div className="art-panel p1"/><div className="art-panel p2"/><div className="art-panel p3"/><div className="art-caption"><span>KNOW-HOW</span><b>PRECISÃO · MÉTODO · QUALIDADE</b></div></div></section>
          <section className="stats"><div className="stat"><div className="stat-icon blue"><BookOpen size={19}/></div><div><strong>{total}</strong><span>Lições disponíveis</span></div></div><div className="stat"><div className="stat-icon orange"><CheckCircle2 size={19}/></div><div><strong>{completed.length}</strong><span>Lições concluídas</span></div></div><div className="stat"><div className="stat-icon green"><ClipboardCheck size={19}/></div><div><strong>{modules.length}</strong><span>Módulos de formação</span></div></div><div className="stat progress-stat"><div className="stat-progress"><strong>{progress}%</strong><span>Progresso global</span></div><div className="circle-progress" style={{background:`conic-gradient(#e9a23b ${progress*3.6}deg,#e9edf2 0deg)`}}><div/></div></div></section>
          <div className="section-heading module-heading"><div><span className="eyebrow">PERCURSO FORMATIVO</span><h2>Escolhe o próximo módulo</h2><p>Avança por etapas. Cada módulo prepara o seguinte.</p></div></div>
          <div className="module-grid">{modules.map((m,i)=>{const I=icons[i]??BookOpen;const count=m.lessons.filter(l=>completed.includes(l.id)).length;return <button key={m.id} className="module-card" onClick={()=>chooseModule(m.id)}><div className="module-card-top"><div className="module-card-icon"><I size={21}/></div><span>{m.code}</span></div><h3>{m.title}</h3><p>{m.description}</p><div className="module-card-bottom"><span>{count}/{m.lessons.length} lições concluídas</span><ChevronRight size={16}/></div><div className="card-progress"><i style={{width:(count/m.lessons.length*100)+'%'}}/></div></button>})}</div>
          <section className="home-bottom"><div className="next-card"><div className="eyebrow">CONTINUAR FORMAÇÃO</div><h3>{allLessons.find(l=>!completed.includes(l.id))?.title ?? 'Percurso concluído!'}</h3><p>{allLessons.find(l=>!completed.includes(l.id))?.summary ?? 'Revisita as lições e reforça os teus conhecimentos.'}</p><button className="primary-btn" onClick={()=>{const m=modules.find(x=>x.lessons.some(l=>!completed.includes(l.id)))??modules[0];const l=m.lessons.find(x=>!completed.includes(x.id))??m.lessons[0];chooseLesson(m.id,l.id)}}>Abrir próxima lição <ArrowRight size={15}/></button></div><div className="principle-card"><ShieldCheck size={22}/><h3>Regra de ouro</h3><p>Não adivinhes uma montagem. Identifica a referência, consulta o desenho correcto e confirma o procedimento antes de executar.</p></div></section>
        </>}
        {page==='lesson' && <LessonView module={current} lesson={lesson} done={done} onDone={setDone} onBack={()=>navigate('home')} onSelect={id=>setSelected(id)} completed={completed}/>}
        {page==='glossary' && <section className="page-panel"><PageHeading eyebrow="CONSULTA RÁPIDA" title="Glossário técnico" subtitle="Termos usados na leitura, preparação e montagem de divisórias."/><div className="searchbox light-search"><Search size={16}/><input value={glossaryQuery} onChange={e=>setGlossaryQuery(e.target.value)} placeholder="Pesquisar termo ou definição..."/></div><div className="glossary-grid">{filteredGlossary.map(g=><article className="glossary-item" key={g.term}><b>{g.term}</b><p>{g.definition}</p><span>{g.category}</span></article>)}</div>{filteredGlossary.length===0&&<p className="empty-state">Não encontrei esse termo. Experimenta outra palavra.</p>}</section>}
        {page==='checklists' && <section className="page-panel"><PageHeading eyebrow="CONTROLO DE QUALIDADE" title="Checklists de trabalho" subtitle="Listas de verificação para preparar, acompanhar e fechar cada fase."/><div className="checklist-grid">{checklists.map(c=>{const doneCount=c.items.filter((x)=>checks[x.id]).length;return <article className="checklist-card" key={c.id}><div className="checklist-card-head"><div className="module-card-icon"><ClipboardCheck size={20}/></div><span>{doneCount}/{c.items.length}</span></div><h3>{c.title}</h3><p>{c.description}</p><div className="card-progress"><i style={{width:doneCount/c.items.length*100+'%'}}/></div><button className="outline-btn" onClick={()=>setExpanded(expanded===c.id?null:c.id)}>{expanded===c.id?'Fechar checklist':'Abrir checklist'} <ChevronDown size={15}/></button>{expanded===c.id&&<div className="check-items">{c.items.map(item=><label key={item.id} className="check-item"><input type="checkbox" checked={!!checks[item.id]} onChange={()=>toggleCheck(item.id)}/><span>{item.text}</span></label>)}<button className="reset-btn" onClick={()=>{const next={...checks};c.items.forEach(x=>delete next[x.id]);setChecks(next);localStorage.setItem('komat-checks',JSON.stringify(next))}}><RotateCcw size={13}/> Repor esta lista</button></div>}</article>})}</div><div className="safety-callout wide"><AlertTriangle size={19}/><div><b>Estas checklists são auxiliares de organização.</b><p>Não substituem os planos de segurança, as fichas de controlo, os desenhos aprovados nem os procedimentos internos da KOMAT ou da obra.</p></div></div></section>}
        {page==='assessment' && <section className="page-panel"><PageHeading eyebrow="CONSOLIDA O QUE APRENDESTE" title="Teste de conhecimentos" subtitle="Perguntas sobre boas práticas, leitura de documentação e identificação de sistemas."/><div className="quiz-panel"><div className="quiz-top"><span><CircleHelp size={16}/> AVALIAÇÃO DE FUNDAMENTOS</span><b>{Object.keys(quizAnswers).length}/{quiz.length} respondidas</b></div>{quiz.map((q,i)=><div className="quiz-question" key={q.question}><h3><span>{String(i+1).padStart(2,'0')}</span>{q.question}</h3><div className="quiz-options">{q.options.map((o,j)=><label key={o} className={`quiz-option ${quizSubmitted&&j===q.answer?'correct':''} ${quizSubmitted&&quizAnswers[i]===j&&j!==q.answer?'incorrect':''}`}><input type="radio" name={'q'+i} checked={quizAnswers[i]===j} disabled={quizSubmitted} onChange={()=>setQuizAnswers({...quizAnswers,[i]:j})}/><span>{o}</span>{quizSubmitted&&j===q.answer&&<Check size={15}/>}</label>)}</div>{quizSubmitted&&<p className="quiz-explain">{q.explanation}</p>}</div>)}{quizSubmitted?<div className="quiz-result"><Award size={22}/><div><b>Resultado: {quiz.filter((q,i)=>quizAnswers[i]===q.answer).length} em {quiz.length}</b><span>{quiz.filter((q,i)=>quizAnswers[i]===q.answer).length===quiz.length?'Excelente! Todas as respostas certas.':'Revisa as explicações e tenta novamente.'}</span></div><button className="outline-btn" onClick={()=>{setQuizAnswers({});setQuizSubmitted(false)}}>Repetir teste</button></div>:<button className="primary-btn quiz-submit" disabled={Object.keys(quizAnswers).length!==quiz.length} onClick={()=>setQuizSubmitted(true)}>Corrigir respostas <CheckCircle2 size={16}/></button>}</div></section>}
        {page==='library' && <section className="page-panel"><PageHeading eyebrow="FONTES E DOCUMENTAÇÃO" title="Biblioteca técnica" subtitle="Começa pelas fontes oficiais. Confirma sempre a versão mais recente dos documentos."/><div className="source-note"><Info size={18}/><p>Os catálogos públicos ajudam a conhecer famílias e aplicações. Não são, por si só, desenhos de fabrico nem instruções de montagem específicas para cada obra.</p></div><div className="reference-list">{references.map(r=><a href={r.url} target="_blank" rel="noreferrer" className="reference-item" key={r.title}><div className="reference-icon"><FileText size={20}/></div><div><b>{r.title}</b><p>{r.description}</p><small>{r.type}</small></div><ExternalLink size={16}/></a>)}</div><div className="section-heading sub-heading"><div><span className="eyebrow">FAMÍLIAS DE PRODUTO</span><h2>O que conseguimos confirmar publicamente</h2></div></div><div className="product-facts">{[{name:'Simple Elegance',text:'Divisória amovível de vidro simples, com estrutura de alumínio extrudido. O catálogo público descreve vidro laminado entre 10 e 16 mm e ligação entre painéis por perfil de policarbonato.'},{name:'Elegance Glass',text:'Solução de vidro duplo, concebida para combinar estética e desempenho acústico. O portefólio de 2021 indica 44 dB Rw para a configuração de vidro duplo.'},{name:'Elegance Wood',text:'Painéis opacos em aglomerado de madeira de 19 mm, revestidos a melamina ou HPL, montados numa estrutura de alumínio por sistema de clipagem, segundo o portefólio de 2021.'},{name:'Linear',text:'Solução de monovidro. O portefólio de 2021 descreve estrutura de alumínio extrudido com perfil de 22 mm de altura e 60 mm de espessura.'},{name:'KT80 Mono',text:'Sistema presente na documentação de trabalho que estás a estudar. A informação pública consultada não permite confirmar secções, ferragens ou sequência de montagem. Exige ficha técnica e desenho internos.'}].map(p=><article className="fact-card" key={p.name}><h3>{p.name}</h3><p>{p.text}</p><span>{p.name==='KT80 Mono'?'DOCUMENTAÇÃO INTERNA NECESSÁRIA':'CATÁLOGO PÚBLICO · CONFIRMAR VERSÃO ACTUAL'}</span></article>)}</div><div className="safety-callout wide"><AlertTriangle size={19}/><div><b>Não extrapolar entre sistemas</b><p>Perfis, juntas, fixações, ferragens, folgas e sequências de montagem de um sistema não devem ser aplicados noutro sem validação documental.</p></div></div></section>}
        <footer><span>ACADEMIA KOMAT <i>·</i> VERSÃO 0.2.0</span><span>Material de aprendizagem independente. Validar sempre com a documentação técnica oficial.</span></footer>
      </div>
    </main>
  </div>
}

function PageHeading({eyebrow,title,subtitle}:{eyebrow:string,title:string,subtitle:string}) {
  return <div className="page-heading"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{subtitle}</p></div>
}

function LessonView({module,lesson,done,onDone,onBack,onSelect,completed}:{module:typeof modules[number],lesson:Lesson,done:boolean,onDone:()=>void,onBack:()=>void,onSelect:(id:string)=>void,completed:string[]}) {
  const index=module.lessons.findIndex(l=>l.id===lesson.id)
  const previous=module.lessons[index-1], next=module.lessons[index+1]
  return <section className="page-panel lesson-page">
    <button className="back-link" onClick={onBack}><ArrowLeft size={15}/> Voltar à visão geral</button>
    <div className="lesson-page-heading"><div><span className="eyebrow">{module.code} · {module.title.toUpperCase()}</span><h1>{lesson.title}</h1><p>{lesson.summary}</p></div><div className="module-icon"><BookOpen size={24}/></div></div>
    <div className="lesson-columns"><aside className="lesson-outline"><b>NESTE MÓDULO</b>{module.lessons.map((l,i)=><button key={l.id} onClick={()=>onSelect(l.id)} className={l.id===lesson.id?'selected':''}><span>{completed.includes(l.id)?<CheckCircle2 size={15}/>:String(i+1).padStart(2,'0')}</span>{l.title}</button>)}</aside>
      <article className="lesson-body"><div className="lesson-meta"><span className="lesson-tag">{lesson.duration}</span><span className={`confidence ${lesson.status}`}>{lesson.status==='documented'?'INFORMAÇÃO DE CATÁLOGO':lesson.status==='practice'?'BOA PRÁTICA GERAL':'VALIDAR COM DOCUMENTAÇÃO KOMAT'}</span></div>
        <div className="learning-outcome"><GraduationCap size={18}/><div><b>Objectivo desta lição</b><p>{lesson.objective}</p></div></div>
        {lesson.sections.map((s,i)=><section className="lesson-section" key={s.heading}><h2><span>{String(i+1).padStart(2,'0')}</span>{s.heading}</h2><p>{s.text}</p>{s.bullets&&<ul>{s.bullets.map(b=><li key={b}>{b}</li>)}</ul>}{s.callout&&<div className="inline-note"><Info size={16}/>{s.callout}</div>}</section>)}
        {lesson.diagram&&<div className="diagram-card full-diagram"><div className="diagram-title"><span>{lesson.diagram.title}</span><span>ESQUEMA PEDAGÓGICO</span></div><img src={lesson.diagram.src} alt={lesson.diagram.alt}/><p>{lesson.diagram.caption}</p></div>}
        <div className="lesson-section"><h2><span>✓</span>Confirma que sabes</h2><ul className="knowledge-list">{lesson.takeaways.map(t=><li key={t}><CheckCircle2 size={15}/>{t}</li>)}</ul></div>
        <div className="safety-callout"><ShieldCheck size={19}/><div><b>Segurança e validação</b><p>{lesson.warning ?? 'Esta lição não substitui formação prática, desenho aprovado, ficha técnica nem instruções do responsável. Não executes operações de máquina ou montagem sem autorização e formação adequadas.'}</p></div></div>
        <div className="lesson-footer"><span>{done?'Lição concluída. Podes rever sempre que precisares.':'Marca a lição depois de a estudares.'}</span><button className={`complete-btn ${done?'completed':''}`} onClick={onDone}>{done?<><CheckCircle2 size={16}/> Concluída</>:<>Marcar como concluída <CheckCircle2 size={16}/></>}</button></div>
        <div className="lesson-pagination"><button disabled={!previous} onClick={()=>previous&&onSelect(previous.id)}><ArrowLeft size={15}/><span>{previous?.title??'Início do módulo'}</span></button><button disabled={!next} onClick={()=>next&&onSelect(next.id)}><span>{next?.title??'Fim do módulo'}</span><ArrowRight size={15}/></button></div>
      </article>
    </div>
  </section>
}

export default App
