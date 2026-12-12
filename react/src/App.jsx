import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'

const ASSETS = {
  logo: 'https://atheneaconsulting.com/wp-content/uploads/2025/12/logo.png',
  hero: 'https://atheneaconsulting.com/wp-content/uploads/2023/08/main-home-img-2-new.png',
  thinking: 'https://atheneaconsulting.com/wp-content/uploads/2025/12/nuestra-forma-de-pensar-1.jpg',
  what: 'https://atheneaconsulting.com/wp-content/uploads/2025/12/que-hacemos-1.jpg',
  how: 'https://atheneaconsulting.com/wp-content/uploads/2025/12/como-acompanamos-1.jpg',
  team: 'https://atheneaconsulting.com/wp-content/uploads/2025/12/quienes-somos-2.jpg',
  azahara: 'https://atheneaconsulting.com/wp-content/uploads/2025/12/Azahara.jpg',
  maria: 'https://atheneaconsulting.com/wp-content/uploads/2025/12/Maria.jpg',
  servicesOne: 'https://atheneaconsulting.com/wp-content/uploads/2025/12/services-img1.jpg',
  servicesTwo: 'https://atheneaconsulting.com/wp-content/uploads/2026/06/services-img2_.png',
  servicesThree: 'https://atheneaconsulting.com/wp-content/uploads/2025/12/services-img3.png',
  strategy: 'https://atheneaconsulting.com/wp-content/uploads/2023/08/main-home-img-1-new.png',
}

const services = [
  {
    slug: 'diagnostico-estrategico',
    number: '01',
    title: 'Diagnóstico estratégico',
    cardTitle: 'Diagnóstico estratégico',
    image: 'https://atheneaconsulting.com/wp-content/uploads/2026/06/Diagnostico-estrategico_.png',
    intro: 'Antes de proponer cambios, decisiones o inversiones, es imprescindible entender qué está ocurriendo realmente dentro de la empresa. El diagnóstico estratégico es un análisis riguroso de la situación actual, centrado en cómo se toman las decisiones, dónde se generan los resultados y qué está frenando el crecimiento.',
    body: 'Muchas organizaciones operan con urgencia permanente. Se toman decisiones rápidas, se aplican soluciones parciales y se acumulan iniciativas que no atacan el problema de fondo. El diagnóstico permite detener esa inercia y recuperar el criterio, separando síntomas de causas reales.',
    focusTitle: 'En lo que está frenando el crecimiento',
    focus: 'El diagnóstico se centra en los puntos donde normalmente se pierde control: toma de decisiones, dependencias críticas, cuellos de botella operativos, ineficiencias en compras o en el área comercial, desalineación entre objetivos y operativa diaria.',
  },
  {
    slug: 'diseno-e-implementacion-de-estrategia',
    number: '02',
    title: 'Diseño e implementación de estrategia',
    cardTitle: 'Diseño e implementación de estrategia',
    image: 'https://atheneaconsulting.com/wp-content/uploads/2026/06/Diseno-e-implementacion-de-estrategia_.png',
    intro: 'Definir una estrategia no es redactar un documento ni formular buenas intenciones. Una estrategia solo existe cuando orienta decisiones reales y se traduce en acciones concretas.',
    body: 'En Athenea trabajamos el diseño estratégico desde una perspectiva práctica. Partimos del diagnóstico y ayudamos a definir una dirección clara: qué objetivos son prioritarios, qué decisiones deben tomarse y qué renuncias son necesarias para avanzar con coherencia.',
    focusTitle: 'Estrategia que se ejecuta, no que se archiva.',
    focus: 'Acompañamos a la dirección en la bajada de la estrategia a decisiones operativas: prioridades claras, responsables definidos y criterios para decidir en el día a día.',
  },
  {
    slug: 'optimizacion-y-digitalizacion',
    number: '03',
    title: 'Optimización y digitalización',
    cardTitle: 'Optimización y digitalización',
    image: 'https://atheneaconsulting.com/wp-content/uploads/2026/06/Optimizacion-y-digitalizacion_.png',
    intro: 'A medida que una empresa crece, los procesos que antes funcionaban empiezan a generar fricciones. Aparecen duplicidades, tareas manuales innecesarias, dependencias personales y falta de visibilidad.',
    body: 'La optimización y digitalización no consiste en implantar herramientas por moda. El objetivo es revisar cómo se trabaja hoy, identificar dónde se pierde tiempo o control y simplificar la operativa para que la empresa funcione mejor con menos esfuerzo.',
    focusTitle: 'Eficiencia real, no más complejidad.',
    focus: 'Nos centramos en eliminar fricciones operativas: tareas duplicadas, información dispersa, dependencias excesivas de personas clave o procesos que nadie cuestiona porque siempre se han hecho así.',
  },
  {
    slug: 'interim-management',
    number: '04',
    title: 'Acompañamiento a dirección / Interim management',
    cardTitle: 'Interim management',
    image: 'https://atheneaconsulting.com/wp-content/uploads/2026/06/Interim-management_.png',
    intro: 'En determinados momentos, la dirección necesita apoyo directo para tomar decisiones complejas, gestionar cambios o afrontar situaciones de crecimiento, reorganización o incertidumbre.',
    body: 'Este servicio no sustituye a la dirección ni implica una consultoría tradicional. Consiste en trabajar desde dentro, acompañando en la toma de decisiones estratégicas y operativas, aportando orden, perspectiva y capacidad de ejecución.',
    focusTitle: 'Criterio y apoyo en momentos clave.',
    focus: 'Nos centramos en aportar claridad cuando las decisiones tienen impacto relevante: cambios organizativos, inversiones, crecimiento acelerado o situaciones de bloqueo.',
  },
  {
    slug: 'desarrollo-de-equipos',
    number: '05',
    title: 'Desarrollo de equipos',
    cardTitle: 'Desarrollo de equipos',
    image: 'https://atheneaconsulting.com/wp-content/uploads/2026/06/Desarrollo-de-equipos_.png',
    intro: 'El crecimiento de una empresa no depende solo de la estrategia o de los procesos, sino de las personas que tienen que ejecutarlos.',
    body: 'El desarrollo de equipos no consiste en formación genérica ni en acciones motivacionales aisladas. Se trata de trabajar sobre responsabilidades reales, toma de decisiones, coordinación entre áreas y capacidad de ejecución.',
    focusTitle: 'Personas alineadas con la estrategia.',
    focus: 'Trabajamos para clarificar roles, mejorar la coordinación y reforzar la capacidad de los equipos para tomar decisiones con criterio.',
  },
]

const posts = [
  {
    slug: 'decisiones-estrategicas-decidir-bien-para-crecer',
    date: '16 Dic',
    category: 'Estrategia empresarial',
    title: 'Decisiones estratégicas: decidir bien para crecer',
    image: 'https://atheneaconsulting.com/wp-content/uploads/2025/12/post1_c.jpg',
    intro: 'En un contexto empresarial dominado por la urgencia, decidir rápido se ha convertido casi en una virtud incuestionable. Sin embargo, muchas organizaciones no fracasan por falta de acción, sino por exceso de decisiones mal alineadas.',
    sections: [
      ['Decidir despacio no es decidir tarde', 'La presión por responder de inmediato al mercado suele empujar a decisiones reactivas. Decidir deprisa puede dar sensación de control, pero oculta la falta de un marco estratégico sólido.'],
      ['El criterio como ventaja competitiva', 'El criterio se construye combinando experiencia, análisis y contexto. Cuando una organización desarrolla criterio estratégico, deja de depender de impulsos externos y empieza a tomar decisiones coherentes entre sí.'],
      ['Crecer bien es una elección', 'El crecimiento es el resultado de una cadena de decisiones coherentes. Elegir crecer bien implica asumir que no todas las decisiones deben tomarse hoy, ni todas las oportunidades deben aprovecharse.'],
    ],
  },
  {
    slug: 'estrategia-comercial-crecer-no-es-vender-mas-es-vender-mejor',
    date: '16 Dic',
    category: 'Estrategia comercial y crecimiento',
    title: 'Estrategia comercial: crecer no es vender más, es vender mejor',
    image: 'https://atheneaconsulting.com/wp-content/uploads/2025/12/post2_c.jpg',
    intro: 'Durante años, muchas empresas han medido el éxito comercial en una sola dirección: volumen. Más clientes, más operaciones, más actividad. Sin embargo, este enfoque suele generar menos margen y más complejidad.',
    sections: [
      ['Cuando el crecimiento desordena la organización', 'Un aumento de ventas sin estrategia clara tensiona operaciones, finanzas, equipos y servicio al cliente. Se incorporan clientes que no encajan y se pierde control sobre la rentabilidad real.'],
      ['El error de perseguir cualquier oportunidad', 'No todas las oportunidades comerciales son buenas oportunidades. Una estrategia sólida implica renunciar: elegir a qué clientes decir que no y qué productos priorizar.'],
      ['Vender menos para ganar más', 'Las empresas con modelos comerciales sanos saben exactamente dónde está su valor y concentran ahí sus esfuerzos. Vender mejor protege el margen y construye crecimiento real.'],
    ],
  },
  {
    slug: 'compras-estrategicas-ordenar-para-ganar-margen-y-control',
    date: '17 Dic',
    category: 'Compras estratégicas',
    title: 'Compras estratégicas: ordenar para ganar margen y control',
    image: 'https://atheneaconsulting.com/wp-content/uploads/2025/12/post3_c.jpg',
    intro: 'En muchas empresas, el área de compras crece a remolque del negocio. Se empieza comprando como siempre, resolviendo urgencias y negociando a última hora.',
    sections: [
      ['Comprar más no es comprar mejor', 'Profesionalizar compras no consiste únicamente en negociar precios más bajos. Comprar mejor implica saber qué se compra, a quién y por qué, tener criterios claros y anticiparse.'],
      ['De función reactiva a área estratégica', 'Cuando compras se profesionaliza, deja de ser una función que ejecuta pedidos y se convierte en aliada del negocio, con categorías, políticas y métricas claras.'],
      ['Compras alineadas con la estrategia', 'El verdadero salto se produce cuando compras se integra con la estrategia global. Decidir qué proveedores son estratégicos y qué riesgos se asumen impacta directamente en resultados.'],
    ],
  },
  {
    slug: 'cuando-la-estrategia-no-se-ejecuta-por-que-las-organizaciones-se-bloquean',
    date: '17 Dic',
    category: 'Estrategia empresarial',
    title: 'Cuando la estrategia no se ejecuta: por qué las organizaciones se bloquean',
    image: 'https://atheneaconsulting.com/wp-content/uploads/2025/12/post4_c.jpg',
    intro: 'En muchas empresas el problema no está en la falta de ideas ni de análisis. La estrategia existe, está definida y es correcta. Sin embargo, el día a día demuestra que los planes no avanzan.',
    sections: [
      ['Estrategia sin aterrizar es solo intención', 'Definir una estrategia no garantiza su ejecución. Cuando no se traduce en acciones concretas, responsables claros y plazos realistas, la estrategia se queda en el papel.'],
      ['La responsabilidad define el avance', 'Decisiones compartidas por demasiadas personas y comités sin capacidad real de acción ralentizan cualquier avance. Ejecutar implica asumir riesgos y responsabilidades.'],
      ['Ejecutar es decidir qué no se hace', 'La ejecución efectiva exige renuncias. Las organizaciones que ejecutan bien saben cerrar, priorizar y simplificar para recuperar ritmo y capacidad de avance.'],
    ],
  },
]

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location.pathname])

  return (
    <>
      <div className="topbar">
        <a href="mailto:info@atheneaconsulting.com">info@atheneaconsulting.com</a>
        <a className="linkedin" href="https://www.linkedin.com/company/athenea-boutique-consulting/" aria-label="LinkedIn">in</a>
      </div>
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Athenea Consulting inicio">
          <img src={ASSETS.logo} alt="Athenea Consulting" />
        </Link>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Abrir menú">
          <span /><span /><span />
        </button>
        <nav className={open ? 'nav open' : 'nav'}>
          <NavLink to="/">Inicio</NavLink>
          <NavLink to="/quienes-somos/">Quiénes somos</NavLink>
          <NavLink to="/que-hacemos/">Qué hacemos</NavLink>
          <NavLink to="/estrategia-comercial-y-crecimiento/">Estrategia comercial</NavLink>
          <NavLink to="/compras-y-gestion-de-proveedores/">Compras estratégicas</NavLink>
          <NavLink to="/actualidad/">Actualidad</NavLink>
          <NavLink to="/contacto/">Contacto</NavLink>
        </nav>
      </header>
    </>
  )
}

function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <img className="footer-logo" src={ASSETS.logo} alt="Athenea Consulting" />
          <p>Tu apoyo para tomar decisiones estratégicas.</p>
        </div>
        <div>
          <h3>Enlaces</h3>
          <Link to="/quienes-somos/">Quiénes somos</Link>
          <Link to="/que-hacemos/">Qué hacemos</Link>
          <Link to="/actualidad/">Actualidad</Link>
          <Link to="/contacto/">Contacto</Link>
        </div>
        <div>
          <h3>Contacto</h3>
          <a href="mailto:info@atheneaconsulting.com">info@atheneaconsulting.com</a>
          <a href="tel:+34659807304">(+34) 659 807 304</a>
          <a href="tel:+56942968718">(+56) 942 968 718</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Athenea Consulting</span>
        <div><Link to="/aviso-legal/">Aviso legal</Link><Link to="/politica-privacidad/">Privacidad</Link><Link to="/politica-accesibilidad/">Accesibilidad</Link></div>
      </div>
    </footer>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  function submit(e) {
    e.preventDefault()
    setSent(true)
  }
  return (
    <section className="newsletter">
      <div>
        <span className="eyebrow">Newsletter</span>
        <h2>Suscríbete para estar al día en compras estratégicas y estrategia comercial aplicada</h2>
      </div>
      {sent ? <p className="success">Gracias. Te avisaremos cuando haya nuevas reflexiones.</p> : (
        <form onSubmit={submit}>
          <input type="email" required placeholder="Tu correo electrónico" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button type="submit">Suscribirme</button>
        </form>
      )}
    </section>
  )
}

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

function Home() {
  return (
    <main>
      <section className="hero">
        <h1>Tu apoyo para <span className="arrow">↗</span> tomar<br />decisiones <span className="asterisk">✱</span> estratégicas</h1>
        <div className="hero-image"><img src={ASSETS.hero} alt="Equipo de Athenea Consulting" /></div>
      </section>

      <section className="intro section">
        <SectionHeading eyebrow="Sobre Athenea Consulting" title="Creamos valor estratégico a largo plazo." text="Acompañamos a empresas en momentos clave, aportando criterio, método y una mirada externa que ayuda a ordenar decisiones, priorizar y avanzar con sentido." />
        <div className="intro-grid">
          {[['Nuestra forma de pensar.', ASSETS.thinking, 'Creemos en la estrategia bien planteada, en el análisis riguroso y en decisiones que tengan impacto real en el negocio.'], ['Qué hacemos.', ASSETS.what, 'Ayudamos a definir, diseñar e implementar estrategias en áreas clave como Compras, Comercial y Organización Interna.'], ['Cómo acompañamos.', ASSETS.how, 'Nos implicamos de forma directa en cada proyecto, trabajando junto a los equipos y adaptándonos a cada contexto.']].map(([title, image, text]) => (
            <article className="image-card" key={title}><img src={image} alt="" /><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
        <Link className="text-link" to="/quienes-somos/">Conócenos →</Link>
      </section>

      <section className="services-preview section">
        <SectionHeading eyebrow="Qué hacemos" title="Pensamos, estructuramos y activamos decisiones con impacto." />
        <div className="service-grid">
          {services.map((service) => (
            <Link className="service-card" to={`/${service.slug}/`} key={service.slug}>
              <img src={service.image} alt="" />
              <span>{service.number}</span>
              <h3>{service.cardTitle}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="value section">
        <SectionHeading eyebrow="Nuestra forma de crear valor" title="Criterio, implicación y resultados que se sostienen en el tiempo." />
        <div className="value-grid">
          <article><span>01</span><h3>Rigor estratégico</h3><p>Analizamos en profundidad antes de actuar. Cada decisión parte de datos y comprensión real del negocio.</p></article>
          <article><span>02</span><h3>Implicación directa</h3><p>Nos involucramos en el día a día de los proyectos, trabajando junto a los equipos.</p></article>
          <article><span>03</span><h3>Resultados medibles</h3><p>Definimos objetivos claros y evaluamos el impacto real de cada acción para asegurar mejoras sostenibles.</p></article>
        </div>
      </section>

      <section className="post-preview section">
        <SectionHeading eyebrow="Análisis" title="Reflexiones estratégicas aplicadas al negocio." />
        <div className="post-grid">
          {posts.map((post) => <PostCard post={post} key={post.slug} />)}
        </div>
      </section>
      <div className="ticker">Sin objetivos claros no hay crecimiento. Sin medición no hay mejora.</div>
      <Newsletter />
    </main>
  )
}

function PostCard({ post }) {
  return (
    <Link className="post-card" to={`/${post.slug}/`}>
      <img src={post.image} alt="" />
      <span>{post.category}</span>
      <h3>{post.title}</h3>
      <small>{post.date}</small>
    </Link>
  )
}

function About() {
  return (
    <main>
      <PageHero eyebrow="Quiénes somos" title="Sobre Athenea Consulting" lead="No creemos en recetas universales, sino en soluciones bien pensadas y adaptadas a cada negocio." />
      <section className="section about-intro">
        <div><p>Athenea nace para ayudar a empresas pequeñas y medianas en proceso de crecimiento a tomar mejores decisiones en entornos complejos. Trabajamos desde la cercanía, el análisis riguroso y la implicación directa.</p><div className="stats"><div><strong>180+</strong><span>Proyectos estratégicos</span></div><div><strong>20+</strong><span>Años de experiencia acumulada</span></div></div></div>
        <img src={ASSETS.hero} alt="Athenea Consulting" />
      </section>
      <section className="section split">
        <div><SectionHeading title="Una forma distinta de acompañar a las empresas." text="Nos implicamos como parte del equipo, no como un proveedor externo. Analizamos, ordenamos y ayudamos a decidir cuando hay que decidir." /><p>Nuestro valor está en el criterio, la claridad y la capacidad de bajar la estrategia a la realidad diaria del negocio.</p></div>
        <img src={ASSETS.team} alt="Equipo Athenea" />
      </section>
      <section className="section people">
        <SectionHeading eyebrow="Las personas detrás de Athenea" title="Trabajamos juntas, con visión global, pero con foco claro en cada área clave del negocio." />
        <div className="people-grid">
          <article><img src={ASSETS.azahara} alt="Azahara Arroyo" /><h3>Azahara Arroyo</h3><strong>Co-Fundadora · Área de procurement y compras</strong><p>Más de 10 años de experiencia y sólida formación en gestión de compras, cadena de suministro y consultoría financiera.</p><a href="https://www.linkedin.com/in/azaharaarroyo/">LinkedIn →</a></article>
          <article><img src={ASSETS.maria} alt="María Velasco" /><h3>María Velasco</h3><strong>Co-Fundadora · Área comercial</strong><p>Más de 10 años ayudando a empresas a crecer, profesionalizar sus áreas de ventas y abrir nuevos mercados.</p><a href="https://www.linkedin.com/in/mvelascos/">LinkedIn →</a></article>
        </div>
      </section>
      <Newsletter />
    </main>
  )
}

function PageHero({ eyebrow, title, lead }) {
  return <section className="page-hero"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{lead && <p>{lead}</p>}</div></section>
}

function WhatWeDo() {
  return (
    <main>
      <PageHero eyebrow="Servicios" title="Una forma distinta de acompañar a las empresas" />
      <section className="section values-row">
        <img src={ASSETS.servicesOne} alt="Equipo trabajando" />
        <div>{[['Criterio', 'Decidir bien antes de actuar. Analizar con método, separar lo urgente de lo importante y poner foco donde realmente importa.'], ['Implicación', 'Nos implicamos como parte del equipo. Acompañamos de verdad, sin generalismos ni distancia de consultora tradicional.'], ['Aplicación real', 'Bajamos la estrategia a tierra. Decisiones claras, procesos ejecutables y resultados que se sostienen en el tiempo.']].map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className="section">
        <SectionHeading eyebrow="Qué hacemos" title="Cinco líneas de trabajo. Un mismo criterio." />
        <div className="lines">
          {services.map((service) => <Link to={`/${service.slug}/`} key={service.slug}><span>{service.number}</span><h3>{service.title}</h3><p>{service.intro}</p><b>→</b></Link>)}
        </div>
      </section>
      <section className="section process">
        <SectionHeading eyebrow="Cómo trabajamos" title="Nos sentamos, analizamos y decidimos contigo." />
        <div>{[['Entendemos tu situación', 'Nos sentamos contigo y revisamos cómo funciona hoy tu negocio: números, procesos, equipo y problemas reales.'], ['Ordenamos y priorizamos', 'Ponemos criterio. Te ayudamos a decidir qué es importante, qué puede esperar y qué no tiene sentido seguir haciendo.'], ['Te acompañamos en la ejecución', 'No te dejamos con un documento. Te acompañamos en la toma de decisiones y en su puesta en marcha.']].map(([title, text], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <ContactCta />
    </main>
  )
}

function ServicePage({ service }) {
  return (
    <main>
      <PageHero eyebrow="Línea de servicio" title={service.title} lead={service.intro} />
      <section className="section service-detail">
        <div><p>{service.body}</p><p>En Athenea analizamos la empresa desde dentro: estructura organizativa, procesos clave, indicadores de rendimiento, dinámicas entre áreas y decisiones pasadas que siguen condicionando el presente.</p></div>
        <img src={service.image} alt={service.title} />
      </section>
      <section className="section focus">
        <div><span className="eyebrow">En qué nos centramos</span><h2>{service.focusTitle}</h2><p>{service.focus}</p></div>
        <img src={ASSETS.hero} alt="" />
      </section>
      <ContactCta />
    </main>
  )
}

function Specialization({ type }) {
  const isProcurement = type === 'procurement'
  const title = isProcurement ? 'Compras estratégicas' : 'Estrategia comercial y crecimiento'
  const intro = isProcurement ? 'Las decisiones de compra tienen un impacto directo en la rentabilidad, la liquidez y la estabilidad del negocio. Sin una estrategia clara, las compras suelen convertirse en una suma de urgencias y decisiones reactivas.' : 'Muchas empresas venden, pero no saben por qué venden lo que venden, a quién ni con qué rentabilidad real. La actividad comercial crece por inercia, sin foco ni criterio.'
  const cards = isProcurement ? [['Dependencias ocultas', 'Muchas empresas dependen de proveedores clave por inercia. El riesgo no se ve hasta que hay un fallo o una subida de precio.'], ['Visión global', 'Comprar no es elegir precio unitario. Es decidir impacto en margen, liquidez, plazos, calidad y continuidad.'], ['Decisiones reactivas', 'Se renegocia tarde y se actúa cuando ya hay tensión. Compras estratégicas significa anticipar y negociar con datos.']] : [['Falta de foco comercial', 'Equipos comerciales sin prioridades claras, esfuerzos dispersos y objetivos mal definidos provocan desgaste.'], ['Crecimiento sin control', 'Aumentar ventas sin estructura genera problemas de margen, capacidad y servicio.'], ['Decisiones sin datos', 'Precios, descuentos y acciones comerciales se deciden por intuición o presión.']]
  const benefits = isProcurement ? ['Control sobre proveedores y condiciones', 'Menor dependencia y riesgo', 'Impacto directo en margen y liquidez'] : ['Criterio en la venta', 'Margen y rentabilidad', 'Escalabilidad real']
  return (
    <main>
      <PageHero eyebrow="Área de especialización" title={title} lead={intro} />
      <section className="section specialty-cards">{cards.map(([t, p], i) => <article key={t}><span>0{i + 1}</span><h3>{t}</h3><p>{p}</p></article>)}</section>
      <section className="section split"><div><SectionHeading title={`Qué resuelve realmente una ${isProcurement ? 'estrategia de compras' : 'estrategia comercial'} bien definida`} /><div className="benefit-list">{benefits.map((item) => <p key={item}>✓ {item}</p>)}</div></div><img src={ASSETS.strategy} alt="" /></section>
      <section className="section what-we-do"><SectionHeading title="Qué hacemos en Athenea" /><p>{isProcurement ? 'Analizamos en detalle el modelo actual de compras: proveedores, volúmenes, condiciones, dependencias, procesos internos y criterios de decisión.' : 'Analizamos el modelo comercial actual: clientes, procesos, precios y resultados reales.'}</p><p>Identificamos ineficiencias, riesgos ocultos y oportunidades reales de mejora, separando lo urgente de lo importante.</p><p>El resultado es un modelo claro, rentable y escalable, alineado con la estrategia real de la empresa.</p></section>
      <ContactCta />
    </main>
  )
}

function ContactCta() {
  return <section className="contact-cta"><span className="eyebrow">Athenea Consulting</span><h2>Tomamos decisiones con criterio.</h2><Link to="/contacto/">¿Hablamos? →</Link></section>
}

function Actualidad() {
  return (
    <main>
      <PageHero eyebrow="Actualidad" title="Ideas, análisis y puntos de vista" lead="Contenido basado en experiencia real, no en teoría." />
      <section className="section post-grid">{posts.map((post) => <PostCard post={post} key={post.slug} />)}</section>
      <Newsletter />
    </main>
  )
}

function PostPage({ post }) {
  return (
    <main>
      <article className="article">
        <header><span>{post.category} · {post.date}</span><h1>{post.title}</h1><p>{post.intro}</p></header>
        <img src={post.image} alt="" />
        {post.sections.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
      </article>
      <ContactCta />
    </main>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  function submit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = encodeURIComponent(`Contacto web - ${data.get('name')}`)
    const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`)
    window.location.href = `mailto:info@atheneaconsulting.com?subject=${subject}&body=${body}`
    setSent(true)
  }
  return (
    <main>
      <PageHero eyebrow="Contacto" title="Un primer contacto para decidir mejor." lead="Cuéntanos qué reto tienes delante. Revisaremos tu situación y te proponemos una conversación directa." />
      <section className="section contact-layout">
        <form onSubmit={submit}>
          <label>Nombre<input name="name" required /></label>
          <label>Email<input name="email" type="email" required /></label>
          <label>Empresa<input name="company" /></label>
          <label>¿Cómo podemos ayudarte?<textarea name="message" required rows="6" /></label>
          <label className="checkbox"><input type="checkbox" required /> He leído y acepto el aviso legal y la política de privacidad.</label>
          <button type="submit">Enviar mensaje</button>
          {sent && <p className="success">Tu cliente de correo se ha abierto con el mensaje preparado.</p>}
        </form>
        <aside><h2>Datos de contacto</h2><a href="tel:+34659807304">(+34) 659 807 304</a><a href="tel:+56942968718">(+56) 942 968 718</a><a href="mailto:info@atheneaconsulting.com">info@atheneaconsulting.com</a><p>Las decisiones estratégicas bien tomadas marcan el crecimiento a largo plazo.</p></aside>
      </section>
    </main>
  )
}

function Legal({ type }) {
  const content = {
    'aviso-legal': ['Aviso legal', 'Este sitio web pertenece a Athenea Consulting. La utilización del sitio implica la aceptación de las condiciones de acceso y uso. El usuario se compromete a utilizar los contenidos de forma lícita y respetuosa.'],
    'politica-privacidad': ['Política de privacidad', 'Athenea Consulting trata los datos personales facilitados a través de este sitio únicamente para gestionar consultas y prestar los servicios solicitados. Los datos se conservan durante el tiempo necesario y no se ceden a terceros salvo obligación legal.'],
    'politica-accesibilidad': ['Política de accesibilidad', 'Athenea Consulting trabaja para que este sitio sea accesible y usable por el mayor número posible de personas. Si encuentras alguna dificultad de acceso, puedes escribir a info@atheneaconsulting.com.'],
  }[type]
  return <main><PageHero eyebrow="Información" title={content[0]} /><section className="section legal"><p>{content[1]}</p><p>Para cualquier consulta relacionada con estos términos puedes contactar con nosotros en info@atheneaconsulting.com.</p></section></main>
}

function NotFound() {
  return <main><PageHero eyebrow="404" title="Página no encontrada" lead="La página que buscas no existe o ha cambiado de ubicación." /><section className="section"><Link className="text-link" to="/">Volver al inicio →</Link></section></main>
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quienes-somos/" element={<About />} />
        <Route path="/que-hacemos/" element={<WhatWeDo />} />
        {services.map((service) => <Route key={service.slug} path={`/${service.slug}/`} element={<ServicePage service={service} />} />)}
        <Route path="/estrategia-comercial-y-crecimiento/" element={<Specialization type="commercial" />} />
        <Route path="/compras-y-gestion-de-proveedores/" element={<Specialization type="procurement" />} />
        <Route path="/actualidad/" element={<Actualidad />} />
        {posts.map((post) => <Route key={post.slug} path={`/${post.slug}/`} element={<PostPage post={post} />} />)}
        <Route path="/contacto/" element={<Contact />} />
        <Route path="/aviso-legal/" element={<Legal type="aviso-legal" />} />
        <Route path="/politica-privacidad/" element={<Legal type="politica-privacidad" />} />
        <Route path="/politica-accesibilidad/" element={<Legal type="politica-accesibilidad" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}
