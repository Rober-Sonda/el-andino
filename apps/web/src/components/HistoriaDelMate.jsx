import React, { useEffect } from 'react';
import { Leaf, MapPin, Users, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const chapters = [
  {
    title: 'Los pueblos guaraníes y la yerba mate',
    icon: MapPin,
    paragraphs: [
      'Antes de la llegada de los europeos, los pueblos guaraníes de la región donde hoy se encuentran Paraguay, el noreste argentino y el sur de Brasil ya conocían y utilizaban la yerba mate, o ka’a. Sus hojas se consumían de distintas maneras, entre ellas como bebida.',
      'El conocimiento de la planta, su recolección y preparación formaba parte de prácticas compartidas entre comunidades. Los pueblos guaraníes siguen vivos y mantienen culturas y tradiciones diversas en la región.'
    ]
  },
  {
    title: 'Creencias y relatos de origen',
    icon: BookOpen,
    paragraphs: [
      'En distintas tradiciones orales guaraníes existen relatos que explican el origen de la yerba mate y su importancia para la vida en comunidad. Algunas versiones presentan la planta como un regalo de divinidades y la vinculan con la hospitalidad y el encuentro.',
      'Estos relatos forman parte de la memoria cultural de las comunidades. Como sucede con otras tradiciones orales, existen distintas versiones y no deben confundirse con una explicación histórica única sobre el origen de la planta.'
    ]
  },
  {
    title: 'La yerba en tiempos coloniales',
    icon: Leaf,
    paragraphs: [
      'Durante la época colonial, el consumo de yerba se extendió entre poblaciones no indígenas y se convirtió en una actividad comercial importante. Los conocimientos y el trabajo de los pueblos guaraníes fueron fundamentales en esa expansión.',
      'En los siglos XVII y XVIII, las misiones jesuíticas desarrollaron el cultivo de la yerba en la región. Tras la expulsión de los jesuitas en 1767, la producción y el comercio continuaron bajo otras formas de organización.'
    ]
  },
  {
    title: 'Una costumbre compartida',
    icon: Users,
    paragraphs: [
      'Con el tiempo, el mate se integró a la vida cotidiana de diferentes sectores sociales y se difundió por el Río de la Plata y otras zonas de Sudamérica. Sus formas de preparación y consumo variaron según el lugar y la época.',
      'Hoy el mate sigue reuniendo a personas de distintas generaciones. Su historia combina la herencia de los pueblos originarios con los cambios sociales y culturales de la región.'
    ]
  }
];

const HistoriaDelMate = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="historia-page" style={styles.page}>
      
      {/* Hero Section */}
      <header style={styles.hero}>
        <style>{`
          .force-black-text {
            color: #000 !important;
            -webkit-text-fill-color: #000 !important;
          }
          .history-card:hover .bg-icon,
          .history-card:active .bg-icon {
            transform: scale(1.15) translate(-10px, 10px) !important;
            color: var(--color-accent) !important;
            opacity: 0.08 !important;
          }
          @media (max-width: 768px) {
            .small-drop-cap {
              display: none !important;
            }
            .history-card {
              padding: 2rem 1.5rem !important;
            }
            .inner-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
        <div style={styles.heroOverlay}></div>
        <div style={styles.heroContent}>
          <p className="force-black-text" style={styles.kicker}>Una historia compartida</p>
          <h1 className="force-black-text" style={styles.title}>Historia del mate</h1>
          <p style={styles.subtitle}>De los pueblos guaraníes a las rondas de hoy: una historia de conocimientos, encuentros y tradiciones.</p>
        </div>
      </header>

      {/* Main Content */}
      <main style={styles.main}>
        <div style={styles.cardsContainer}>
          
          {chapters.map(({ title, icon: Icon, paragraphs }) => (
            <section key={title} className="history-card" style={styles.card}>
              <div className="bg-icon" style={styles.bgIcon}>{React.createElement(Icon, { size: 200 })}</div>
              <div style={styles.cardContent}>
                <div className="small-drop-cap" style={styles.smallIcon}>{React.createElement(Icon, { size: 32, color: 'var(--color-accent)' })}</div>
                <h2 style={styles.cardTitle}>{title}</h2>
                {paragraphs.map((paragraph) => <p key={paragraph} style={styles.text}>{paragraph}</p>)}
              </div>
            </section>
          ))}

        </div>

        <p style={styles.source}>
          Fuente: <a href="https://yerbamateargentina.org.ar/es/El-%20mate%20-y%20-su%20-historia.html" target="_blank" rel="noreferrer" style={styles.sourceLink}>Instituto Nacional de la Yerba Mate</a>.
        </p>

        <div style={{ textAlign: 'center', marginTop: '6rem', marginBottom: '2rem' }}>
          <button onClick={() => { window.scrollTo(0, 0); navigate('/'); }} className="hero-btn" style={styles.bottomButton}>
            Volver a la Tienda
          </button>
        </div>

      </main>
    </div>
  );
};

const styles = {
  page: {
    backgroundColor: 'var(--color-bg)',
    color: 'var(--color-text)',
    minHeight: '100vh',
  },
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    padding: '1.5rem 5%',
    background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)',
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
  },
  backButton: {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.2)',
    color: '#fff',
    padding: '0.8rem 1.5rem',
    borderRadius: '50px',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
  },
  hero: {
    height: '60vh',
    minHeight: '500px',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: 'url("/hero_historia.png")', // Dark green sunrise aesthetic
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(to bottom, rgba(255,255,255,0.1), var(--color-bg))',
  },
  heroContent: {
    position: 'relative',
    zIndex: 10,
    textAlign: 'center',
    maxWidth: '900px',
    padding: '0 2rem',
  },
  kicker: {
    color: '#000',
    textTransform: 'uppercase',
    letterSpacing: '3px',
    fontWeight: '800',
    marginBottom: '1rem',
    textShadow: '0 0 8px rgba(255,255,255,0.8), 0 0 15px rgba(255,255,255,0.4)',
  },
  title: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(3rem, 6vw, 5rem)',
    color: '#000',
    lineHeight: '1.1',
    marginBottom: '1.5rem',
    textShadow: '0 0 12px rgba(255,255,255,0.8), 0 0 20px rgba(255,255,255,0.5)',
  },
  subtitle: {
    fontSize: '1.3rem',
    color: 'rgba(255,255,255,0.9)',
    maxWidth: '700px',
    margin: '0 auto',
    lineHeight: '1.6',
    textWrap: 'balance',
    textShadow: '0 2px 10px rgba(0,0,0,0.9)',
  },
  main: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '4rem 5%',
  },
  cardsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3rem',
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    background: 'var(--glass-bg)',
    borderRadius: '24px',
    border: '1px solid var(--glass-border)',
    padding: '3rem',
    boxShadow: 'var(--shadow-soft)',
    overflow: 'hidden'
  },
  cardContent: {
    position: 'relative',
    zIndex: 1,
  },
  cardTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '2rem',
    color: 'var(--color-primary-dark)',
    marginBottom: '1.5rem',
  },
  smallIcon: {
    background: 'rgba(189, 83, 25, 0.1)',
    width: '60px',
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '16px',
    float: 'left',
    marginRight: '1.5rem',
    marginBottom: '0.5rem',
  },
  bgIcon: {
    position: 'absolute',
    top: '-30px',
    right: '-10px',
    color: 'var(--color-text)',
    opacity: 0.03,
    zIndex: 0,
    transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    pointerEvents: 'none',
  },
  text: {
    fontSize: '1.15rem',
    lineHeight: '1.8',
    marginBottom: '1.5rem',
    opacity: 0.85,
    textAlign: 'justify',
  },
  source: {
    marginTop: '2rem',
    color: 'var(--color-text-muted)',
    textAlign: 'center',
  },
  sourceLink: {
    color: 'var(--color-accent)',
    textDecoration: 'underline',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
    marginTop: '3rem',
  },
  innerCard: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid var(--glass-border)',
    borderRadius: '16px',
    padding: '2rem',
  },
  innerCardTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.5rem',
    color: 'var(--color-accent)',
    marginBottom: '1rem',
    paddingBottom: '0.8rem',
    borderBottom: '1px solid var(--glass-border)',
  },
  innerCardText: {
    fontSize: '1.05rem',
    lineHeight: '1.7',
    opacity: 0.9,
    textAlign: 'justify',
  },
  listContainer: {
    marginTop: '3rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  listItem: {
    paddingLeft: '1.5rem',
    borderLeft: '3px solid var(--color-accent)',
  },
  listTitle: {
    fontSize: '1.4rem',
    color: 'var(--color-primary-dark)',
    marginBottom: '0.5rem',
  },
  listDesc: {
    fontSize: '1.1rem',
    lineHeight: '1.6',
    opacity: 0.85,
    textAlign: 'justify',
  },
  bottomButton: {
    background: 'var(--color-accent)',
    color: '#fff',
    border: 'none',
    padding: '1.2rem 3rem',
    borderRadius: '50px',
    fontSize: '1.2rem',
    fontWeight: '700',
    cursor: 'pointer',
    letterSpacing: '1px',
    boxShadow: '0 10px 30px rgba(189, 83, 25, 0.3)',
    transition: 'all 0.3s ease',
  }
};

export default HistoriaDelMate;
