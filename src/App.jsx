
import React, { useEffect, useRef, useState } from 'react';
import {
  Heart, ArrowDown, Menu, X, Camera, Video, Play,
  Music, ChevronLeft, ChevronRight, Mail, Search, Layers,
  ZoomIn, ZoomOut, RotateCcw
} from 'lucide-react';
import RelationshipCounter from './components/RelationshipCounter.jsx';
import ValorantSection from './components/ValorantSection.jsx';
import './anniversary.css';

const memories = [
  { id: 'm1', title: 'Trend de clove', month: 'SEPTIEMBRE', type: 'video', src: 'recuerdos/CloveTrend.mp4' },
  { id: 'm2', title: 'Flores amarillas — canción', month: 'SEPTIEMBRE', type: 'video', src: 'recuerdos/Flores.mp4' },
  { id: 'm3', title: 'Un lobo domesticado??', month: 'OCTUBRE', type: 'photo', src: 'recuerdos/Lobo.jpeg' },
  { id: 'm4', title: 'Sic seven papoi papoi', month: 'OCTUBRE', type: 'video', src: 'recuerdos/papoi.mp4' },
  { id: 'm5', title: 'JODER NO LO SÉ', month: 'OCTUBRE', type: 'photo', src: 'recuerdos/Nolose.jpeg' },
  { id: 'm6', title: "Can’t Help Falling in Love", month: 'OCTUBRE', type: 'video', src: 'recuerdos/cant.mp4' },
  { id: 'm7', title: 'Carta de Halloween', month: 'OCTUBRE', type: 'photo', src: 'recuerdos/hallowen.jpeg' },
  { id: 'm8', title: 'Viendo Boys Over flowers', month: 'NOVIEMBRE', type: 'photo', src: 'recuerdos/BOF.jpeg' },
  { id: 'm9', title: 'Omg Sic seven', month: 'NOVIEMBRE', type: 'photo', src: 'recuerdos/sicseven.jpeg' },
  { id: 'm10', title: 'Cosplay Lambdadelta', month: 'NOVIEMBRE', type: 'photo', src: 'recuerdos/ld.jpeg' },
  { id: 'm11', title: 'Dos lindas gatitas', month: 'NOVIEMBRE', type: 'photo', src: 'recuerdos/gatitas.jpeg' },
  { id: 'm12', title: 'Harvey x Stress Relief', month: 'NOVIEMBRE', type: 'video', src: 'recuerdos/SRH.mp4' },
  { id: 'm13', title: 'Contrato de corazón', month: 'NOVIEMBRE', type: 'photo', src: 'recuerdos/corazoncv.jpg' },
  { id: 'm14', title: 'Besito hotdog', month: 'NOVIEMBRE', type: 'photo', src: 'recuerdos/BH.png' },
  { id: 'm15', title: 'Un barco de papel', month: 'DICIEMBRE', type: 'photo', src: 'recuerdos/Bp.jpg' },
];

const stats = [
  ['1.000+', '«Te amo» intercambiados'],
  ['1M', 'Besos pendientes por cobrar'],
  ['500', 'Veces pasándonos de w'],
  ['67+', 'Horas bajando de rango en Valorant'],
  ['Infinitos', 'Chifitas pendientes'],
  ['404', 'Veces que dijimos «te odio» queriendo decir «te amo»'],
];

const clips = [
  { id: 'clip-01', title: 'Nuestra primera jugada', src: '' },
  { id: 'clip-02', title: 'Un momento para el highlight', src: '' },
  { id: 'clip-03', title: 'El caos del dúo', src: '' },
];

const answers = [
  ['¿Quién dice «no tengo hambre» y termina comiendo del plato del otro?', 'Ambos'],
  ['¿Quién tiene más probabilidades de convertir una conversación normal en algo completamente absurdo?', 'Mari'],
  ['¿Quién sería capaz de iniciar una guerra por un chifita?', 'Mari'],
  ['¿Quién fue el/la primero/ra en sentir algo por el otro?', 'Mari'],
  ['¿Quién fue el/la primero/ra en confesarse?', 'Miguel'],
  ['¿Quién tiene más probabilidades de reírse en el peor momento posible?', 'Mari'],
  ['¿Quién sería el/la más peligroso/sa si le quitan el Valorant?', 'Mari'],
];

const letterParagraphs = [
  'Gracias por este año, mi amor. Gracias por cada risa que me sacaste, por cada vez que me hiciste renegar y, sobre todo, por cada momento en el que me hiciste sentir tan feliz de tenerte en mi vida. No sé si te pasa, pero a veces estoy por ahí caminando, haciendo cualquier cosa, y de la nada me pongo a pensar en ti. Me imagino cómo sería tenerte aquí conmigo, qué estaríamos haciendo, de qué nos estaríamos riendo o si estarías molestándome por alguna tontería. Es bonito darme cuenta de que, incluso en los momentos más simples de mi día, siempre encuentro un espacio para ti.',
  'Ahora que estamos por comenzar un nuevo año, me emociona pensar en todas las cositas que todavía nos falta vivir. Ya quiero que llegue el día en que no tenga que imaginar cómo sería abrazarte, sino que simplemente pueda hacerlo. Poder salir contigo, caminar de la mano, molestarte en persona y darte todos esos abrazos que nos debemos. Aunque bueno, seguramente también encontraré nuevas formas de hacerte avergonzar jsjsjs.',
  'No sé si tú eres de las personas que hacen sus propósitos de Año Nuevo, yo podría hacer una lista, pero conociéndome seguramente me olvidaría de más de la mitad JAJAJA. Hay muchas cosas que me gustaría hacer este 2027, lugares que quisiera conocer, experiencias nuevas que quisiera vivir y un montón de cosas que espero conseguir. Pero hay algo que me haría especialmente feliz: que podamos llenar este año de recuerdos juntos, de esos que algún día podamos recordar y decir «¿te acuerdas cuando...?». Creo que no habría nada más bonito que eso.',
  'Así que feliz Año Nuevo, mimosa. Espero que el 2027 nos sorprenda con muchas cositas bonitas y nos permita cumplir todas esas cosas que tanto esperamos. Yo quiero que este año esté lleno de risas contigo, de nuevas experiencias, de momentos inesperados y, por supuesto, de muchas oportunidades para molestarte jsjsjs. Ojalá pronto pueda dejar de extrañarte tanto y empezar a disfrutar de todas esas pequeñas cosas que tantas veces he imaginado contigo.',
];

function Heading({ eyebrow, title, subtitle }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

// Componente reutilizable de carga.
function LoadingScreen({ inline = false }) {
  return (
    <div
      className={`loading-screen ${inline ? 'loading-screen-inline' : ''}`}
      role="status"
      aria-label="Loading"
    >
      <div className="loading-content">
        <div className="loading-hearts" aria-hidden="true">
          <span>♥</span>
          <span>♥</span>
          <span>♥</span>
        </div>

        <p>
          LOADING<span className="loading-dots">...</span>
        </p>
      </div>
    </div>
  );
}

function MemoryModal({ memory, onClose, onMove }) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [imageOverflow, setImageOverflow] = useState(false);
  const [pinching, setPinching] = useState(false);
  const [initialPinchDistance, setInitialPinchDistance] = useState(0);
  const [initialPinchZoom, setInitialPinchZoom] = useState(1);
  const [mediaRatio, setMediaRatio] = useState(16 / 9);

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setDragging(false);
    setMediaRatio(16 / 9);
  }, [memory?.id]);

  if (!memory) return null;

  return (
    <div
      className="memory-lightbox"
      role="presentation"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <button className="lightbox-close" onClick={onClose} aria-label="Cerrar">
        <X />
      </button>

      <button className="lightbox-arrow prev" onClick={() => onMove(-1)} aria-label="Recuerdo anterior">
        <ChevronLeft />
      </button>

      <div className="lightbox-content">
        <div
          className="lightbox-placeholder"
          style={{
            aspectRatio: mediaRatio,
            width: `min(100%, ${mediaRatio * 70}vh)`,
            height: 'auto'
          }}
        >
          {memory.src ? (
            memory.type === 'video' ? (
              <video
                controls
                src={`${import.meta.env.BASE_URL}${memory.src}`}
                onLoadedMetadata={(e) => {
                  const video = e.currentTarget;
                  setMediaRatio(video.videoWidth / video.videoHeight);
                }}
              />
            ) : (
              <div
                className={`zoom-viewport ${dragging ? 'dragging' : ''}`}
                onTouchStart={(e) => {
                  if (e.touches.length === 2) {
                    const dx = e.touches[0].clientX - e.touches[1].clientX;
                    const dy = e.touches[0].clientY - e.touches[1].clientY;

                    setInitialPinchDistance(Math.hypot(dx, dy));
                    setInitialPinchZoom(zoom);
                    setPinching(true);
                    setDragging(false);
                  }
                }}
                onTouchMove={(e) => {
                  if (e.touches.length !== 2 || !pinching) return;

                  e.preventDefault();

                  const dx = e.touches[0].clientX - e.touches[1].clientX;
                  const dy = e.touches[0].clientY - e.touches[1].clientY;
                  const distance = Math.hypot(dx, dy);

                  const nextZoom = Math.min(
                    4,
                    Math.max(1, initialPinchZoom * (distance / initialPinchDistance))
                  );

                  setZoom(nextZoom);

                  if (nextZoom === 1) {
                    setPan({ x: 0, y: 0 });
                  }
                }}
                onTouchEnd={(e) => {
                  if (e.touches.length < 2) {
                    setPinching(false);
                  }
                }}
                onWheel={(e) => {
                  e.preventDefault();
                  e.stopPropagation();

                  setZoom((z) => {
                    const next = Math.min(4, Math.max(1, z + (e.deltaY < 0 ? 0.2 : -0.2)));
                    if (next === 1) setPan({ x: 0, y: 0 });
                    return next;
                  });
                }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}${memory.src}`}
                  alt={memory.title}
                  draggable="false"
                  onLoad={(e) => {
                    const img = e.currentTarget;
                    const viewport = img.parentElement;

                    const imageRatio = img.naturalWidth / img.naturalHeight;
                    const viewportRatio = viewport.clientWidth / viewport.clientHeight;

                    setMediaRatio(imageRatio);
                    setImageOverflow(imageRatio !== viewportRatio);
                  }}
                  style={{
                    transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`
                  }}
                  onDoubleClick={() => {
                    const next = zoom === 1 ? 2 : 1;
                    setZoom(next);
                    if (next === 1) setPan({ x: 0, y: 0 });
                  }}
                  onPointerDown={(e) => {
                    if (pinching) return;
                    if (zoom <= 1 && !imageOverflow) return;

                    setDragging(true);
                    setDragStart({
                      x: e.clientX - pan.x,
                      y: e.clientY - pan.y
                    });
                  }}
                  onPointerMove={(e) => {
                    if (!dragging || pinching) return;
                    const img = e.currentTarget;
                    const viewport = img.parentElement;

                    const scale = zoom;
                    const maxX = Math.max(0, (img.clientWidth * scale - viewport.clientWidth) / 2);
                    const maxY = Math.max(0, (img.clientHeight * scale - viewport.clientHeight) / 2);

                    setPan({
                      x: Math.min(maxX, Math.max(-maxX, e.clientX - dragStart.x)),
                      y: Math.min(maxY, Math.max(-maxY, e.clientY - dragStart.y))
                    });
                  }}
                  onPointerUp={() => setDragging(false)}
                  onPointerCancel={() => setDragging(false)}
                />
              </div>
            )
          ) : (
            <>
              <Heart size={38} />
              <span>Tu recuerdo aquí</span>
            </>
          )}
        </div>

        {memory.type === 'photo' && memory.src && (
          <div className="zoom-controls">
            <button
              onClick={() => {
                setZoom((z) => {
                  const next = Math.max(1, z - 0.25);
                  if (next === 1) setPan({ x: 0, y: 0 });
                  return next;
                });
              }}
              aria-label="Alejar"
            >
              <ZoomOut />
            </button>

            <span>{Math.round(zoom * 100)}%</span>

            <button onClick={() => setZoom((z) => Math.min(4, z + 0.25))} aria-label="Acercar">
              <ZoomIn />
            </button>

            <button
              onClick={() => {
                setZoom(1);
                setPan({ x: 0, y: 0 });
              }}
              aria-label="Restablecer zoom"
            >
              <RotateCcw />
            </button>
          </div>
        )}

        <span className="mini-label">{memory.month}</span>
        <h3>{memory.title}</h3>
        <p>{memory.src ? 'Un recuerdo nuestro.' : 'Este espacio está listo para tu foto o video.'}</p>
      </div>

      <button className="lightbox-arrow next" onClick={() => onMove(1)} aria-label="Siguiente recuerdo">
        <ChevronRight />
      </button>
    </div>
  );
}

export default function App() {
  const [initialLoading, setInitialLoading] = useState(true);
  const [crimeImageLoaded, setCrimeImageLoaded] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMemory, setActiveMemory] = useState(null);
  const [memoryMonth, setMemoryMonth] = useState('TODOS');
  const [memoryType, setMemoryType] = useState('all');
  const [memoryIndex, setMemoryIndex] = useState(0);
  const [answerIndex, setAnswerIndex] = useState(0);
  const [answerRevealed, setAnswerRevealed] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showFinalVerdict, setShowFinalVerdict] = useState(false);
  const [crimeLoading, setCrimeLoading] = useState(false);
  const [letterOpened, setLetterOpened] = useState(false);
  const [memorySearch, setMemorySearch] = useState('');

  // Referencias para el desplazamiento de miniaturas y el resultado del crimen.
  const thumbnailsRef = useRef(null);
  const crimeResultRef = useRef(null);

  const thumbnailDrag = useRef({
    active: false,
    moved: false,
    startX: 0,
    scrollLeft: 0
  });

  // Carga inicial de imágenes principales y fotografías del álbum.
  useEffect(() => {
    let cancelled = false;
    const imageAssets = [
      'Banner.png',
      'mari.png',
      'miguel.png',
      'CRIMEN.PNG',
      ...memories
        .filter((memory) => memory.type === 'photo' && memory.src)
        .map((memory) => memory.src)
    ];

    const preloadImages = Promise.all(
      imageAssets.map((src) => new Promise((resolve) => {
        const img = new Image();

        img.onload = resolve;
        img.onerror = resolve;
        img.src = `${import.meta.env.BASE_URL}${src}`;

        if (img.complete) resolve();
      }))
    );

    // Evita que la animación desaparezca demasiado rápido.
    const minimumTime = new Promise((resolve) => {
      window.setTimeout(resolve, 700);
    });

    // Evita que un recurso defectuoso deje la página cargando indefinidamente.
    const maximumTime = new Promise((resolve) => {
      window.setTimeout(resolve, 8000);
    });

    Promise.race([
      Promise.all([preloadImages, minimumTime]),
      maximumTime
    ]).then(() => {
      if (!cancelled) {
        setInitialLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Centra el resultado del crimen cuando la imagen ya terminó de cargar.
  useEffect(() => {
    if (!showFinalVerdict || !crimeImageLoaded) return;

    const frame = window.requestAnimationFrame(() => {
      crimeResultRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [showFinalVerdict, crimeImageLoaded]);

  const nav = [
    ['inicio', 'Inicio'], ['nosotros', 'Nosotros'], ['recuerdos', 'Recuerdos'],
    ['stats', 'Nuestros Stats'], ['duo', 'El Duo ♥'],
    ['cancion', 'Nuestra canción'], ['cuestionario', 'Cuestionario'], ['???', '???'],
  ];

  const filteredMemories = memories.filter((memory) =>
    (memoryMonth === 'TODOS' || memory.month === memoryMonth) &&
    (memoryType === 'all' || memory.type === memoryType) &&
    memory.title.toLowerCase().includes(memorySearch.toLowerCase())
  );

  const currentMemory = filteredMemories[
    Math.min(memoryIndex, Math.max(filteredMemories.length - 1, 0))
  ];

  // El álbum avanza solo: espera un tiempo variable y elige otro recuerdo al azar.
  useEffect(() => {
    if (filteredMemories.length < 2 || activeMemory) return;

    const delay = 4500 + Math.random() * 3500;

    const timer = window.setTimeout(() => {
      setMemoryIndex((current) => {
        let next = Math.floor(Math.random() * filteredMemories.length);

        if (next === current) {
          next = (current + 1 + Math.floor(Math.random() * (filteredMemories.length - 1))) % filteredMemories.length;
        }

        return next;
      });
    }, delay);

    return () => window.clearTimeout(timer);
  }, [memoryIndex, memoryMonth, memoryType, filteredMemories.length, activeMemory]);

  const moveMemory = (direction) => {
    const current = memories.findIndex((item) => item.id === activeMemory.id);
    const next = (current + direction + memories.length) % memories.length;
    setActiveMemory(memories[next]);
  };

  const changeMemoryFilter = (setter, value) => {
    setter(value);
    setMemoryIndex(0);
  };

  const answer = answers[answerIndex];

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#inicio">
          <Heart size={19} fill="currentColor" /> M &amp; M <span>♡</span>
        </a>

        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Navegación principal">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <button
          className="menu-btn"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main className="scrapbook-site">
        <section className="hero" id="inicio">
          <div className="hero-photo">
            <img src={`${import.meta.env.BASE_URL}Banner.png`} alt="Miguel y Mari" />
          </div>
          <div className="hero-spark s1">✦</div>
          <div className="hero-spark s2">✧</div>

          <div className="hero-inner">
            <span className="hero-label">✧ UN NUEVO AÑO ✧</span>
            <h1>
              <span className="hero-title-first">Para mi&nbsp;&nbsp;</span>
              <span className="hero-title-second">
                <em>Marilinda</em>
                <span className="gold-dot">♡</span>
              </span>
            </h1>
            <p>Un lugarcito para nuestras risas, recuerdos y todas las historias que todavía nos esperan.</p>
            <a href="#combinacion" className="primary-link">
              Seguir descubriendo <ArrowDown size={17} />
            </a>
            <div className="hero-sign">Miguel <span>♥</span> Mariana</div>
          </div>

          <div className="hero-bottom">Hecho con cariño, para ti</div>
        </section>

        <section className="time-section" id="tiempo">
          <RelationshipCounter />
        </section>

        <section id="combinacion" className="section cream combination-section">
          <div className="wrap">
            <Heading eyebrow="01 · TÚ Y YO" title="Nuestro combo" />

            <div className="mbti-pair">
              <article className="mbti-person">
                <div className="mbti-photo">
                  <img src={`${import.meta.env.BASE_URL}mari.png`} alt="Mari" />
                  <div className="mbti-photo-caption">
                    <span>LA LÓGICA</span>
                    <h3>Mariana</h3>
                    <p>INTP</p>
                  </div>
                </div>
              </article>

              <article className="mbti-person">
                <div className="mbti-photo">
                  <img src={`${import.meta.env.BASE_URL}miguel.png`} alt="Miguel" />
                  <div className="mbti-photo-caption">
                    <span>EL LOGISTA</span>
                    <h3>Miguel</h3>
                    <p>ISTJ</p>
                  </div>
                </div>
              </article>
            </div>

            <div className="combination-divider">
              <span>♡</span>
              <p>SUMAMOS UNA NEURONA JAJAJA</p>
            </div>

            <div className="shared-things">
              <div className="shared-heading">
                <span>LO BONITO DE NOSOTROS</span>
                <h3>En común.</h3>
                <p>SEIS PEQUEÑAS COSAS QUE NOS HACEN NOSOTROS</p>
              </div>

              <div className="shared-grid">
                <article className="shared-item">
                  <span>01 / 06</span>
                  <h4>La curiosidad</h4>
                  <p>Por descubrir cosas.</p>
                </article>

                <article className="shared-item">
                  <span>02 / 06</span>
                  <h4>La habladuría</h4>
                  <p>Podemos pasar horas hablando y nunca parece suficiente.</p>
                </article>

                <article className="shared-item">
                  <span>03 / 06</span>
                  <h4>Nuestro humor</h4>
                  <p>Todas las tonterías que compartimos kjkjsjs.</p>
                </article>

                <article className="shared-item">
                  <span>04 / 06</span>
                  <h4>Nuestras ganas</h4>
                  <p>Ganas de hacer de todo.</p>
                </article>

                <article className="shared-item">
                  <span>05 / 06</span>
                  <h4>La falta de sueño</h4>
                  <p>No a la mimición.</p>
                </article>

                <article className="shared-item">
                  <span>06 / 06</span>
                  <h4>El show</h4>
                  <p>Nos encanta.</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="recuerdos" className="section white">
          <div className="wrap">
            <Heading
              eyebrow="02 · NUESTRO ÁLBUM"
              title="Nuestros recuerdos"
              subtitle="Quince pequeños momentos que forman parte de nuestra historia."
            />

            <div className="memory-controls">
              <div className="memory-search">
                <Search size={19} />
                <input
                  type="text"
                  placeholder="Buscar un recuerdo..."
                  value={memorySearch}
                  onChange={(e) => {
                    setMemorySearch(e.target.value);
                    setMemoryIndex(0);
                  }}
                />
                {memorySearch && (
                  <button onClick={() => setMemorySearch('')} aria-label="Limpiar búsqueda">
                    <X size={17} />
                  </button>
                )}
              </div>

              <div className="memory-filter-row">
                <select
                  value={memoryMonth}
                  onChange={(e) => changeMemoryFilter(setMemoryMonth, e.target.value)}
                >
                  <option value="TODOS">Todos los meses</option>
                  {[...new Set(memories.map((m) => m.month))].map((month) => (
                    <option key={month} value={month}>
                      {month.charAt(0) + month.slice(1).toLowerCase()}
                    </option>
                  ))}
                </select>

                <div className="memory-type-filters">
                  {[
                    ['all', 'Todos', Layers],
                    ['photo', 'Fotos', Camera],
                    ['video', 'Videos', Video]
                  ].map(([type, label, Icon]) => (
                    <button
                      key={type}
                      className={memoryType === type ? 'filter-chip active' : 'filter-chip'}
                      onClick={() => changeMemoryFilter(setMemoryType, type)}
                    >
                      <Icon size={16} />
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <span className="memory-results">
                {filteredMemories.length} recuerdos encontrados
              </span>
            </div>

            {currentMemory ? (
              <div className="memory-carousel">
                <button
                  className="memory-nav prev"
                  aria-label="Recuerdo anterior"
                  onClick={() => setMemoryIndex((memoryIndex - 1 + filteredMemories.length) % filteredMemories.length)}
                >
                  <ChevronLeft />
                </button>

                <button className="memory-feature" onClick={() => setActiveMemory(currentMemory)}>
                  <div className="memory-feature-media">
                    {currentMemory.src ? (
                      currentMemory.type === 'video' ? (
                        <video
                          src={`${import.meta.env.BASE_URL}${currentMemory.src}`}
                          muted
                          playsInline
                        />
                      ) : (
                        <img
                          src={`${import.meta.env.BASE_URL}${currentMemory.src}`}
                          alt={currentMemory.title}
                        />
                      )
                    ) : (
                      <div className="memory-feature-placeholder">
                        {currentMemory.type === 'video' ? <Video size={42} /> : <Camera size={42} />}
                        <span>{currentMemory.type === 'video' ? 'VIDEO POR AGREGAR' : 'FOTOGRAFÍA POR AGREGAR'}</span>
                      </div>
                    )}
                    {currentMemory.type === 'video' && (
                      <span className="memory-play-mark">
                        <Play fill="currentColor" />
                      </span>
                    )}
                  </div>

                  <div className="memory-feature-caption">
                    <span className="mini-label">
                      {currentMemory.month} · {String(memories.findIndex((item) => item.id === currentMemory.id) + 1).padStart(2, '0')} / 15
                    </span>
                    <h3>{currentMemory.title}</h3>
                    <span>Ver recuerdo completo ↗</span>
                  </div>
                </button>

                <button
                  className="memory-nav next"
                  aria-label="Siguiente recuerdo"
                  onClick={() => setMemoryIndex((memoryIndex + 1) % filteredMemories.length)}
                >
                  <ChevronRight />
                </button>

                <div className="memory-carousel-footer">
                  <span>
                    {String(memoryIndex + 1).padStart(2, '0')} / {String(filteredMemories.length).padStart(2, '0')} recuerdos
                  </span>
                  <div className="memory-dots">
                    {filteredMemories.map((memory, index) => (
                      <button
                        key={memory.id}
                        aria-label={`Ir al recuerdo ${index + 1}`}
                        className={index === memoryIndex ? 'active' : ''}
                        onClick={() => setMemoryIndex(index)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <p className="memory-empty">No hay recuerdos de este tipo en ese mes todavía.</p>
            )}

            {/* Miniaturas: arrastre con mouse y desplazamiento táctil nativo. */}
            <div
              className="memory-thumbnails"
              ref={thumbnailsRef}
              onMouseDown={(e) => {
                if (e.button !== 0) return;

                const container = e.currentTarget;

                thumbnailDrag.current = {
                  active: true,
                  moved: false,
                  startX: e.clientX,
                  scrollLeft: container.scrollLeft
                };
              }}
              onMouseMove={(e) => {
                const drag = thumbnailDrag.current;

                if (!drag.active) return;

                const distance = e.clientX - drag.startX;

                if (Math.abs(distance) > 6) {
                  drag.moved = true;
                }

                if (drag.moved) {
                  e.preventDefault();
                  e.currentTarget.scrollLeft = drag.scrollLeft - distance;
                }
              }}
              onMouseUp={() => {
                thumbnailDrag.current.active = false;
              }}
              onMouseLeave={() => {
                thumbnailDrag.current.active = false;
              }}
              onClickCapture={(e) => {
                if (thumbnailDrag.current.moved) {
                  e.preventDefault();
                  e.stopPropagation();
                  thumbnailDrag.current.moved = false;
                }
              }}
            >
              {filteredMemories.map((memory, index) => (
                <button
                  key={memory.id}
                  type="button"
                  className={index === memoryIndex ? 'memory-thumb active' : 'memory-thumb'}
                  onClick={() => setMemoryIndex(index)}
                  draggable={false}
                >
                  <div className="memory-thumb-media">
                    {memory.src ? (
                      memory.type === 'video' ? (
                        <video
                          src={`${import.meta.env.BASE_URL}${memory.src}`}
                          muted
                          preload="metadata"
                          draggable={false}
                        />
                      ) : (
                        <img
                          src={`${import.meta.env.BASE_URL}${memory.src}`}
                          alt={memory.title}
                          loading="lazy"
                          draggable={false}
                        />
                      )
                    ) : (
                      <span>
                        {memory.type === 'video' ? <Video size={20} /> : <Camera size={20} />}
                      </span>
                    )}
                  </div>
                  <small>{memory.title}</small>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="stats" className="section cream numbers-section">
          <div className="wrap">
            <Heading eyebrow="03 · Nuestros Stats" title="Las estadísticas no mienten" subtitle="No se sumar ayuda." />
            <div className="numbers-grid">
              {stats.map(([value, label]) => (
                <article className="number-card" key={label}>
                  <strong>{value}</strong>
                  <p>{label}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div id="duo" className="gaming-section">
          <ValorantSection />

          <div className="starcraft-teaser">
            <span>¿Y AHORA QUÉ?</span>
            <h3>¿Futuras secciones de STARCRAFT y LOL????</h3>
            <p>Próximamente… si sobrevivimos al ladder primero. JAJAJA.</p>
            <span className="starcraft-stars">✦　✧　✦</span>
          </div>
        </div>

        <section id="cancion" className="section blush song-section">
          <div className="wrap narrow">
            <Heading eyebrow="05 · Nuestra canción" title="Nuestra canción, nuestro comienzo" />
            <div className="youtube-frame">
              <iframe
                src="https://www.youtube-nocookie.com/embed/O-aavAlSYgc"
                title="Can't Help Falling in Love — Elvis Presley"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div className="song-caption">
              <span className="mini-label">NUESTRA CANCIÓN</span>
              <h3>Can’t Help Falling in Love</h3>
              <p>Elvis Presley</p>
              <div className="song-note">
                Octubre siempre tendrá un lugar especial para mí, porque fue el mes en que empezamos a salir (técnicamente jsjs). Desde entonces, esta canción tiene un significado diferente: me recuerda a ti, a nosotros y a lo bonito que fue comenzar esta historia.
              </div>
            </div>
          </div>
        </section>

        <section id="cuestionario" className="section cream us-section">
          <div className="wrap narrow">
            <Heading
              eyebrow="06 · CUESTIONARIO DE COMPATIBILIDAD"
              title="¿Quién es?"
              subtitle="Siete preguntas para determinar la sentencia."
            />

            <div className="investigation-panel">
              <div className="investigation-topline">
                <span>EXPEDIENTE N.º 001 · INTERROGATORIO</span>
                <span>PRUEBA {String(answerIndex + 1).padStart(2, '0')} / 07</span>
              </div>

              <div className="investigation-progress">
                <span style={{ width: `${((answerIndex + (answerRevealed ? 1 : 0)) / answers.length) * 100}%` }} />
              </div>

              <span className="evidence-label">DECLARACIÓN {String(answerIndex + 1).padStart(2, '0')}</span>
              <h3 className="investigation-question">{answer[0]}</h3>

              <div className={answer[1] === 'Ambos' ? 'suspect-buttons has-both' : 'suspect-buttons'}>
                {['Mari', 'Miguel', ...(answer[1] === 'Ambos' ? ['Ambos'] : [])].map((name) => (
                  <button
                    key={name}
                    disabled={answerRevealed}
                    className={
                      answerRevealed && name === answer[1]
                        ? 'suspect-button correct'
                        : answerRevealed && name === selectedAnswer
                          ? 'suspect-button incorrect'
                          : 'suspect-button'
                    }
                    onClick={() => {
                      setSelectedAnswer(name);
                      setAnswerRevealed(true);
                    }}
                  >
                    {name.toUpperCase()}
                    <small>{name === 'Ambos' ? 'COARTÍFICES' : 'SOSPECHOSO/A'}</small>
                  </button>
                ))}
              </div>

              {answerRevealed && (
                <div className="answer-reveal">
                  <span>VEREDICTO DE ESTA PRUEBA</span>
                  <strong>{answer[1].toUpperCase()}</strong>
                  <p>
                    {selectedAnswer === answer[1]
                      ? '¡Respuesta correcta! Caso resuelto... por ahora.'
                      : `¡Te equivocaste! La investigación señala a ${answer[1]}. JAJAJA.`}
                  </p>
                  <button
                    onClick={() => {
                      if (answerIndex === answers.length - 1) {
                        setCrimeLoading(true);

                        window.setTimeout(() => {
                          setCrimeLoading(false);
                          setShowFinalVerdict(true);
                        }, 2500);
                      } else {
                        setAnswerIndex(answerIndex + 1);
                        setAnswerRevealed(false);
                        setSelectedAnswer('');
                      }
                    }}
                  >
                    {answerIndex === answers.length - 1 ? 'Revelar veredicto final' : 'Siguiente prueba'}
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>
            {crimeLoading && (
              <div className="crime-loading">
                <div className="loading-hearts">
                  <Heart fill="currentColor" />
                  <Heart fill="currentColor" />
                  <Heart fill="currentColor" />
                </div>
                <span>LOADING...</span>
              </div>
            )}
            {showFinalVerdict && (
              <div className="case-result" ref={crimeResultRef}>
                <span className="case-stamp">DEPARTAMENTO DE INVESTIGACIÓN · CASO Nº 2026</span>

                <div className="crime-image-frame">
                  {!crimeImageLoaded && <LoadingScreen inline />}

                  <img
                    className={crimeImageLoaded ? 'is-loaded' : ''}
                    src={`${import.meta.env.BASE_URL}CRIMEN.PNG`}
                    alt="Ilustración de nuestra escena del crimen"
                    onLoad={() => setCrimeImageLoaded(true)}
                    onError={() => setCrimeImageLoaded(true)}
                  />
                </div>

                <div className="case-warning">PELIGRO: 2 SOSPECHOSOS</div>
                <h3>Ambos culpables de robarse el corazón y la comida del otro.</h3>
                <p>Condenados a seguir molestándose, riéndose y queriéndose por tiempo indefinido.</p>
                <div className="case-verdict">Sentencia irrevocable. No se aceptan devoluciones.</div>
                <span className="case-closed">✦ CASO CERRADO ✦</span>

                <button
                  className="restart-investigation"
                  onClick={() => {
                    setAnswerIndex(0);
                    setAnswerRevealed(false);
                    setSelectedAnswer('');
                    setShowFinalVerdict(false);
                    setCrimeImageLoaded(false);
                  }}
                >
                  Volver a investigar
                </button>
              </div>
            )}
          </div>
        </section>

        <section id="???" className="letter-ending">
          <div className="wrap letter-ending-wrap">
            <span className="letter-eyebrow">07 · UNA ÚLTIMA COSITA</span>
            <h2>Para mi Loba 🐺</h2>
            <p className="letter-intro">Hay algo que quiero decirte antes de comenzar este nuevo año.</p>

            {!letterOpened ? (
              <div className="envelope-reveal">
                <div className="letter-envelope" aria-hidden="true">
                  <div className="envelope-paper"><Heart fill="currentColor" /></div>
                  <div className="envelope-flap"></div>
                  <div className="envelope-seal">♥</div>
                </div>
                <button className="open-letter-button" onClick={() => setLetterOpened(true)}>
                  <Mail size={18} /> Abrir mi carta
                </button>
                <span className="envelope-hint">Una pequeña sorpresa para ti</span>
              </div>
            ) : (
              <article className="letter-paper revealed">
                <div className="paper-topline">✦　UNA CARTA PARA TI　✦</div>
                <div className="paper-date">31 de diciembre de 2026</div>
                <h3>Querida mía,</h3>
                {letterParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p className="italian-ending">
                  E tra tutti i desideri che ho per questo nuovo anno, il più grande sei sempre tu. Ti amo, mia lupacchiotta. ❤️
                </p>
                <div className="paper-signature">
                  Con todo mi amor,<br />
                  <span>Un Panquesito ♡</span>
                </div>
                <div className="paper-bottom-flourish">✧　♡　✧</div>
              </article>
            )}
          </div>
        </section>
      </main>

      {initialLoading && <LoadingScreen />}

      <MemoryModal
        memory={activeMemory}
        onClose={() => setActiveMemory(null)}
        onMove={moveMemory}
      />
    </>
  );
}
