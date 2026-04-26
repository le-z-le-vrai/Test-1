// ============================================================
// DROIT ADMIN iOS APP — React Components
// ============================================================

const { useState, useEffect, useRef, useCallback } = React;

// ─── DESIGN TOKENS ─────────────────────────────────────────
const T = {
  parchment: '#f5efe0',
  ink: '#1a2332',
  inkSoft: '#3d4858',
  red: '#a8321c',
  redSoft: '#c94a33',
  gold: '#b8842d',
  goldSoft: '#d4a84a',
  sage: '#4a6b5b',
  lavender: '#6a5acd',
  warning: '#d4951f',
  bg: '#f2f2f7',
  bgCard: '#ffffff',
  sep: 'rgba(60,60,67,0.12)',
  label: 'rgba(60,60,67,0.6)',
};

// Callout colors
const CALLOUT_STYLES = {
  essential: { bg: '#fff9ed', border: '#b8842d', label: '★ ESSENTIEL', labelColor: '#b8842d' },
  prof:      { bg: '#fdecec', border: '#a8321c', label: '✎ POUR LE PARTIEL', labelColor: '#a8321c' },
  memo:      { bg: '#edf4f0', border: '#4a6b5b', label: '✦ MNÉMOTECHNIQUE', labelColor: '#4a6b5b' },
  definition:{ bg: '#f0ecf7', border: '#6a5acd', label: '§ DÉFINITION', labelColor: '#6a5acd' },
  warning:   { bg: '#fdf5e7', border: '#d4951f', label: '⚠ ATTENTION', labelColor: '#d4951f' },
};

// ─── NAVIGATION STACK HOOK ─────────────────────────────────
function useNavStack(initial) {
  const [stack, setStack] = useState([initial]);
  const push = useCallback((screen) => setStack(s => [...s, screen]), []);
  const pop  = useCallback(() => setStack(s => s.length > 1 ? s.slice(0,-1) : s), []);
  const current = stack[stack.length - 1];
  return { current, push, pop, canPop: stack.length > 1 };
}

// ─── ANIMATED SCREEN TRANSITION ────────────────────────────
function ScreenTransition({ children, id }) {
  const ref = useRef();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'translateX(100%)';
    el.style.opacity = '0';
    requestAnimationFrame(() => {
      el.style.transition = 'transform 0.32s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.2s ease';
      el.style.transform = 'translateX(0)';
      el.style.opacity = '1';
    });
  }, [id]);
  return <div ref={ref} style={{ position: 'absolute', inset: 0, background: T.bg, overflowY: 'auto', WebkitOverflowScrolling: 'touch' }}>{children}</div>;
}

// ─── REUSABLE UI COMPONENTS ─────────────────────────────────

function SectionHeader({ title, subtitle, large }) {
  return (
    <div style={{ padding: large ? '28px 18px 8px' : '22px 18px 6px' }}>
      {subtitle && <div style={{ fontFamily: '-apple-system', fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', color: T.label, textTransform: 'uppercase', marginBottom: 4 }}>{subtitle}</div>}
      <div style={{ fontFamily: '-apple-system', fontSize: large ? 28 : 20, fontWeight: 700, color: T.ink, lineHeight: 1.15 }}>{title}</div>
    </div>
  );
}

function Card({ children, style }) {
  return (
    <div style={{ background: T.bgCard, borderRadius: 14, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', ...style }}>{children}</div>
  );
}

function ListRow({ label, sublabel, badge, badgeColor, right, onPress, last }) {
  const [pressed, setPressed] = useState(false);
  return (
    <div
      onTouchStart={() => setPressed(true)} onTouchEnd={() => setPressed(false)}
      onMouseDown={() => setPressed(true)} onMouseUp={() => setPressed(false)} onMouseLeave={() => setPressed(false)}
      onClick={onPress}
      style={{
        display: 'flex', alignItems: 'center', padding: '12px 16px', gap: 12, cursor: 'pointer',
        background: pressed ? 'rgba(0,0,0,0.04)' : 'transparent',
        transition: 'background 0.1s',
        borderBottom: last ? 'none' : `0.5px solid ${T.sep}`,
        userSelect: 'none',
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: '-apple-system', fontSize: 16, color: T.ink, fontWeight: 400, lineHeight: 1.3 }}>{label}</div>
        {sublabel && <div style={{ fontFamily: '-apple-system', fontSize: 13, color: T.label, marginTop: 2, lineHeight: 1.3 }}>{sublabel}</div>}
      </div>
      {badge && <div style={{ fontFamily: '-apple-system', fontSize: 11, fontWeight: 600, color: 'white', background: badgeColor || T.red, borderRadius: 5, padding: '2px 7px', letterSpacing: '0.03em', whiteSpace: 'nowrap', flexShrink: 0 }}>{badge}</div>}
      {right && <div style={{ fontFamily: '-apple-system', fontSize: 14, color: T.label, flexShrink: 0 }}>{right}</div>}
      {onPress && <svg width="7" height="12" viewBox="0 0 7 12" fill="none" style={{ flexShrink: 0, opacity: 0.35 }}><path d="M1 1L6 6L1 11" stroke="#3C3C43" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
    </div>
  );
}

function NavBar({ title, subtitle, onBack, backLabel, bgColor, dark }) {
  const textColor = dark ? 'white' : T.ink;
  const subColor  = dark ? 'rgba(255,255,255,0.7)' : T.label;
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 20,
      background: bgColor || 'rgba(242,242,247,0.92)',
      backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
      borderBottom: `0.5px solid ${dark ? 'rgba(255,255,255,0.15)' : T.sep}`,
      padding: '0 8px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', height: 44, gap: 4 }}>
        {onBack && (
          <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: 2, background: 'none', border: 'none', cursor: 'pointer', padding: '8px 4px', color: dark ? 'white' : '#007AFF', fontSize: 16, fontFamily: '-apple-system', fontWeight: 400 }}>
            <svg width="9" height="15" viewBox="0 0 9 15" fill="none"><path d="M8 1L1.5 7.5L8 14" stroke={dark ? 'white' : '#007AFF'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span style={{ marginLeft: 2 }}>{backLabel || 'Retour'}</span>
          </button>
        )}
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontFamily: '-apple-system', fontSize: 17, fontWeight: 600, color: textColor, lineHeight: 1.2 }}>{title}</div>
          {subtitle && <div style={{ fontFamily: '-apple-system', fontSize: 11, color: subColor }}>{subtitle}</div>}
        </div>
        {onBack && <div style={{ width: 80 }}></div>}
      </div>
    </div>
  );
}

function Pill({ label, color }) {
  return <span style={{ display: 'inline-block', fontFamily: '-apple-system', fontSize: 11, fontWeight: 600, color: 'white', background: color, borderRadius: 5, padding: '2px 7px', letterSpacing: '0.03em' }}>{label}</span>;
}

// ─── CONTENT BLOCK RENDERER ────────────────────────────────
function BlockRenderer({ block }) {
  switch (block.type) {
    case 'para':
      return <p style={{ fontFamily: '-apple-system', fontSize: 15, lineHeight: 1.6, color: T.inkSoft, margin: '0 0 12px' }}>{block.text}</p>;

    case 'h3':
      return <h3 style={{ fontFamily: '-apple-system', fontSize: 17, fontWeight: 700, color: T.ink, margin: '20px 0 8px', lineHeight: 1.3 }}>{block.text}</h3>;

    case 'callout': {
      const s = CALLOUT_STYLES[block.variant] || CALLOUT_STYLES.definition;
      return (
        <div style={{ background: s.bg, borderLeft: `4px solid ${s.border}`, borderRadius: '0 10px 10px 0', padding: '10px 14px', margin: '12px 0' }}>
          <div style={{ fontFamily: '-apple-system', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: s.labelColor, textTransform: 'uppercase', marginBottom: 6 }}>{s.label}</div>
          {block.title && <div style={{ fontFamily: '-apple-system', fontSize: 15, fontWeight: 600, color: T.ink, marginBottom: 6, lineHeight: 1.3 }}>{block.title}</div>}
          <div style={{ fontFamily: '-apple-system', fontSize: 14, lineHeight: 1.65, color: T.inkSoft, whiteSpace: 'pre-line' }}>{block.text}</div>
        </div>
      );
    }

    case 'juris':
      return (
        <div style={{ background: 'white', borderLeft: '4px solid ' + T.red, borderRadius: '0 10px 10px 0', padding: '10px 14px', margin: '10px 0', boxShadow: '0 1px 4px rgba(0,0,0,0.07)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
            <div style={{ fontFamily: 'ui-monospace, "SF Mono", monospace', fontSize: 12, fontWeight: 600, color: T.red, lineHeight: 1.4, flex: 1 }}>{block.ref}</div>
            {block.tag && <Pill label={block.tag} color={T.red} />}
          </div>
          <div style={{ fontFamily: '-apple-system', fontSize: 14, lineHeight: 1.6, color: T.inkSoft }}>{block.text}</div>
        </div>
      );

    case 'process':
      return (
        <div style={{ margin: '12px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {block.steps.map((step, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, background: 'white', borderRadius: 10, padding: '10px 12px', boxShadow: '0 1px 3px rgba(0,0,0,0.07)', borderLeft: `3px solid ${T.gold}` }}>
              <div style={{ width: 28, height: 28, background: T.gold, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: 'ui-monospace', fontSize: 12, fontWeight: 700, color: 'white' }}>{step.n}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: '-apple-system', fontSize: 14, fontWeight: 600, color: T.ink, marginBottom: 3 }}>{step.title}</div>
                <div style={{ fontFamily: '-apple-system', fontSize: 13, lineHeight: 1.5, color: T.inkSoft }}>{step.text}</div>
              </div>
            </div>
          ))}
        </div>
      );

    case 'two-cols':
      return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, margin: '12px 0' }}>
          {[{...block.left, accent: T.sage}, {...block.right, accent: T.red}].map((col, i) => (
            <div key={i} style={{ background: 'white', borderTop: `3px solid ${col.accent}`, borderRadius: '0 0 10px 10px', padding: '10px 10px' }}>
              <div style={{ fontFamily: '-apple-system', fontSize: 13, fontWeight: 700, color: col.accent, marginBottom: 6, lineHeight: 1.3 }}>{col.title}</div>
              <div style={{ fontFamily: '-apple-system', fontSize: 12, lineHeight: 1.55, color: T.inkSoft, whiteSpace: 'pre-line' }}>{col.text}</div>
            </div>
          ))}
        </div>
      );

    case 'pyramid':
      const colors = ['#a8321c','#c43e28','#b8842d','#a57324','#4a6b5b','#3d4858'];
      const widths = ['42%','55%','68%','80%','91%','100%'];
      return (
        <div style={{ margin: '16px 0', background: 'white', borderRadius: 12, padding: '14px 10px', boxShadow: '0 1px 4px rgba(0,0,0,0.07)' }}>
          <div style={{ fontFamily: '-apple-system', fontSize: 12, fontWeight: 600, color: T.label, textAlign: 'center', marginBottom: 10, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Hiérarchie des normes</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 3, alignItems: 'center' }}>
            {block.levels.map((lv, i) => (
              <div key={i} style={{ width: widths[i], background: colors[i], borderRadius: 4, padding: '5px 8px', textAlign: 'center' }}>
                <div style={{ fontFamily: '-apple-system', fontSize: 11, fontWeight: 600, color: 'white', lineHeight: 1.3 }}>{lv}</div>
              </div>
            ))}
          </div>
        </div>
      );

    default: return null;
  }
}

// ─── SCREENS ─────────────────────────────────────────────────

// HOME
function HomeScreen({ onPush }) {
  const chaptersData = window.CHAPTERS_DATA;
  const urgent = chaptersData.find(c => c.id === 'rep');
  const quickAccess = [chaptersData.find(c=>c.id==='methodo'), chaptersData.find(c=>c.id==='rep')];

  return (
    <div style={{ background: T.bg, minHeight: '100%', paddingBottom: 32 }}>
      {/* Hero header */}
      <div style={{ background: 'linear-gradient(160deg, #1a2332 0%, #0f1620 100%)', padding: '20px 18px 24px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 160, height: 160, borderRadius: '50%', background: 'rgba(184,132,45,0.12)' }}></div>
        <div style={{ position: 'absolute', bottom: -20, left: -20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(168,50,28,0.12)' }}></div>
        <div style={{ fontFamily: '-apple-system', fontSize: 11, fontWeight: 600, color: 'rgba(212,168,74,0.9)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>L2 · Semestre 4 · F. Colin</div>
        <div style={{ fontFamily: '-apple-system', fontSize: 26, fontWeight: 700, color: 'white', lineHeight: 1.2, marginBottom: 4 }}>Droit Administratif</div>
        <div style={{ fontFamily: '-apple-system', fontSize: 14, color: 'rgba(232,223,200,0.75)', fontStyle: 'italic' }}>Le contrôle de l'administration</div>
      </div>

      {/* Quick access */}
      <div style={{ padding: '18px 18px 0' }}>
        <div style={{ fontFamily: '-apple-system', fontSize: 13, fontWeight: 600, color: T.label, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 10 }}>Accès rapide</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {quickAccess.map(ch => (
            <div key={ch.id} onClick={() => onPush({ screen: 'chapter', chapter: ch })}
              style={{ background: ch.color, borderRadius: 14, padding: '14px 14px', cursor: 'pointer', position: 'relative', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
              <div style={{ position: 'absolute', bottom: -10, right: -10, fontSize: 44, opacity: 0.12, userSelect: 'none' }}>{ch.icon}</div>
              <div style={{ fontFamily: '-apple-system', fontSize: 11, color: 'rgba(255,255,255,0.7)', marginBottom: 4, letterSpacing: '0.03em' }}>{ch.num}</div>
              <div style={{ fontFamily: '-apple-system', fontSize: 15, fontWeight: 700, color: 'white', lineHeight: 1.2 }}>{ch.title}</div>
              <div style={{ fontFamily: '-apple-system', fontSize: 12, color: 'rgba(255,255,255,0.65)', marginTop: 4 }}>{ch.subtitle}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Cours sections */}
      <div style={{ padding: '20px 18px 0' }}>
        <div style={{ fontFamily: '-apple-system', fontSize: 13, fontWeight: 600, color: T.label, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 10 }}>Plan du cours</div>
        <Card>
          {chaptersData.map((ch, i) => (
            <ListRow
              key={ch.id}
              label={ch.title}
              sublabel={ch.subtitle}
              badge={ch.num}
              badgeColor={ch.color}
              onPress={() => onPush({ screen: 'chapter', chapter: ch })}
              last={i === chaptersData.length - 1}
            />
          ))}
        </Card>
      </div>

      {/* Tip card */}
      <div style={{ padding: '18px 18px 0' }}>
        <div style={{ background: '#1a2332', borderRadius: 14, padding: '14px 16px', boxShadow: '0 2px 8px rgba(0,0,0,0.12)' }}>
          <div style={{ fontFamily: '-apple-system', fontSize: 11, fontWeight: 700, color: T.goldSoft, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>💡 Rappel partiel</div>
          <div style={{ fontFamily: '-apple-system', fontSize: 14, color: 'rgba(232,223,200,0.85)', lineHeight: 1.6 }}>
            Qualifier · Structurer · Citer. Ces 3 réflexes sortent de n'importe quel cas pratique.
          </div>
        </div>
      </div>
    </div>
  );
}

// CHAPTER DETAIL (sections list)
function ChapterScreen({ chapter, onBack, onPush }) {
  return (
    <ScreenTransition id={chapter.id}>
      <div style={{ background: T.bg, minHeight: '100%', paddingBottom: 40 }}>
        <div style={{ background: `linear-gradient(150deg, ${chapter.color} 0%, ${chapter.color}cc 100%)`, paddingBottom: 24 }}>
          <NavBar title={chapter.title} subtitle={chapter.subtitle} onBack={onBack} backLabel="Cours" dark />
          <div style={{ padding: '8px 18px 0' }}>
            <div style={{ fontFamily: '-apple-system', fontSize: 12, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{chapter.group || 'Vue d\'ensemble'}</div>
          </div>
        </div>
        <div style={{ padding: '18px 18px 0' }}>
          <Card>
            {chapter.sections.map((sec, i) => (
              <ListRow
                key={sec.id}
                label={sec.title}
                sublabel={`${sec.blocks.length} blocs de contenu`}
                onPress={() => onPush({ screen: 'section', section: sec, chapter })}
                last={i === chapter.sections.length - 1}
              />
            ))}
          </Card>
        </div>
      </div>
    </ScreenTransition>
  );
}

// SECTION READER
function SectionReader({ section, chapter, onBack }) {
  return (
    <ScreenTransition id={section.id}>
      <div style={{ background: T.bg, minHeight: '100%', paddingBottom: 60 }}>
        <NavBar title={section.title} onBack={onBack} backLabel={chapter.title} />
        <div style={{ padding: '16px 18px' }}>
          {section.blocks.map((block, i) => (
            <BlockRenderer key={i} block={block} />
          ))}
        </div>
      </div>
    </ScreenTransition>
  );
}

// COURS TAB
function CoursScreen({ onPush }) {
  const chaptersData = window.CHAPTERS_DATA;
  const groups = [null, 'Titre 1', 'Titre 2', 'Titre 3'];
  const grouped = groups.map(g => chaptersData.filter(c => c.group === g));

  return (
    <div style={{ background: T.bg, minHeight: '100%', paddingBottom: 32 }}>
      <SectionHeader title="Cours" subtitle="Droit administratif L2" large />
      {grouped.map((group, gi) => (
        group.length > 0 && (
          <div key={gi} style={{ padding: '10px 18px 0' }}>
            <div style={{ fontFamily: '-apple-system', fontSize: 13, fontWeight: 600, color: T.label, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 8 }}>
              {groups[gi] || 'Outils'}
            </div>
            <Card>
              {group.map((ch, i) => (
                <div key={ch.id} onClick={() => onPush({ screen: 'chapter', chapter: ch })}
                  style={{
                    display: 'flex', alignItems: 'center', padding: '12px 16px', gap: 12, cursor: 'pointer',
                    borderBottom: i < group.length - 1 ? `0.5px solid ${T.sep}` : 'none',
                  }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: ch.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontSize: ch.num.length > 2 ? 11 : 16, color: 'white', fontFamily: '-apple-system', fontWeight: 700 }}>{ch.num}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: '-apple-system', fontSize: 16, color: T.ink, fontWeight: 500 }}>{ch.title}</div>
                    <div style={{ fontFamily: '-apple-system', fontSize: 13, color: T.label, marginTop: 1 }}>{ch.subtitle}</div>
                  </div>
                  <svg width="7" height="12" viewBox="0 0 7 12" fill="none" style={{ opacity: 0.3 }}><path d="M1 1L6 6L1 11" stroke="#3C3C43" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              ))}
            </Card>
          </div>
        )
      ))}
    </div>
  );
}

// JURISPRUDENCE TAB
function JurisScreen({ onPush }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('Tous');
  const themes = ['Tous', 'REP', 'Sources', 'Responsabilité', 'Procédure', 'Compétence'];
  const juris = window.JURIS_DATA;

  const filtered = juris.filter(j => {
    const matchTheme = filter === 'Tous' || j.theme === filter;
    const q = query.toLowerCase();
    const matchQ = !q || j.name.toLowerCase().includes(q) || j.year.includes(q) || j.summary.toLowerCase().includes(q) || j.court.toLowerCase().includes(q);
    return matchTheme && matchQ;
  });

  return (
    <div style={{ background: T.bg, minHeight: '100%', paddingBottom: 32 }}>
      <SectionHeader title="Jurisprudence" subtitle="50 arrêts clés" large />

      {/* Search */}
      <div style={{ padding: '0 18px 12px' }}>
        <div style={{ background: 'rgba(118,118,128,0.12)', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px' }}>
          <svg width="15" height="15" viewBox="0 0 20 20" fill="none"><circle cx="8.5" cy="8.5" r="5.5" stroke="rgba(60,60,67,0.5)" strokeWidth="1.5"/><path d="M12.5 12.5L16.5 16.5" stroke="rgba(60,60,67,0.5)" strokeWidth="1.5" strokeLinecap="round"/></svg>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Rechercher un arrêt…"
            style={{ border: 'none', background: 'none', outline: 'none', fontFamily: '-apple-system', fontSize: 15, color: T.ink, flex: 1 }}
          />
          {query && <button onClick={() => setQuery('')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: '-apple-system', fontSize: 14, color: T.label }}>✕</button>}
        </div>
      </div>

      {/* Filter chips */}
      <div style={{ overflowX: 'auto', padding: '0 18px 14px', display: 'flex', gap: 8, scrollbarWidth: 'none', WebkitScrollbar: { display: 'none' } }}>
        {themes.map(t => (
          <button key={t} onClick={() => setFilter(t)}
            style={{
              fontFamily: '-apple-system', fontSize: 13, fontWeight: 500,
              padding: '6px 14px', borderRadius: 20, border: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
              background: filter === t ? T.red : 'white',
              color: filter === t ? 'white' : T.inkSoft,
              boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
              transition: 'all 0.15s',
            }}>{t}</button>
        ))}
      </div>

      {/* Count */}
      <div style={{ padding: '0 18px 8px', fontFamily: '-apple-system', fontSize: 12, color: T.label }}>{filtered.length} arrêt{filtered.length > 1 ? 's' : ''}</div>

      {/* List */}
      <div style={{ padding: '0 18px' }}>
        <Card>
          {filtered.map((j, i) => (
            <div key={j.id} onClick={() => onPush({ screen: 'juris-detail', juris: j })}
              style={{ display: 'flex', alignItems: 'flex-start', padding: '12px 14px', gap: 10, cursor: 'pointer', borderBottom: i < filtered.length - 1 ? `0.5px solid ${T.sep}` : 'none' }}>
              <div style={{ minWidth: 46, height: 46, background: T.red + '12', borderRadius: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <div style={{ fontFamily: 'ui-monospace', fontSize: 13, fontWeight: 700, color: T.red, lineHeight: 1 }}>{j.year}</div>
                <div style={{ fontFamily: '-apple-system', fontSize: 9, color: T.red, opacity: 0.7, marginTop: 2 }}>{j.court}</div>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: '-apple-system', fontSize: 15, fontWeight: 600, color: T.ink, marginBottom: 2 }}>{j.name}</div>
                <div style={{ fontFamily: '-apple-system', fontSize: 13, color: T.label, marginBottom: 4 }}>{j.theme}</div>
                <div style={{ fontFamily: '-apple-system', fontSize: 13, color: T.inkSoft, lineHeight: 1.45, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{j.summary}</div>
              </div>
              {j.tag && j.tag.includes('★') && <Pill label="★" color={T.gold} />}
            </div>
          ))}
          {filtered.length === 0 && (
            <div style={{ padding: '32px 16px', textAlign: 'center', fontFamily: '-apple-system', fontSize: 15, color: T.label }}>Aucun résultat</div>
          )}
        </Card>
      </div>
    </div>
  );
}

// JURIS DETAIL
function JurisDetailScreen({ juris, onBack }) {
  return (
    <ScreenTransition id={juris.id}>
      <div style={{ background: T.bg, minHeight: '100%', paddingBottom: 60 }}>
        <NavBar title="Arrêt" onBack={onBack} backLabel="Jurisprudence" />
        <div style={{ padding: '16px 18px' }}>
          <Card style={{ marginBottom: 16 }}>
            <div style={{ padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div style={{ fontFamily: 'ui-monospace, "SF Mono", monospace', fontSize: 11, color: T.red, fontWeight: 700, letterSpacing: '0.05em' }}>{juris.court}</div>
                {juris.tag && <Pill label={juris.tag} color={juris.tag.includes('TD') ? T.sage : T.gold} />}
              </div>
              <div style={{ fontFamily: '-apple-system', fontSize: 22, fontWeight: 700, color: T.ink, marginBottom: 4, lineHeight: 1.2 }}>{juris.name}</div>
              <div style={{ fontFamily: 'ui-monospace', fontSize: 16, fontWeight: 600, color: T.red, marginBottom: 12 }}>{juris.year}</div>
              <div style={{ background: T.red + '12', borderRadius: 8, padding: '6px 12px', display: 'inline-block', marginBottom: 12 }}>
                <span style={{ fontFamily: '-apple-system', fontSize: 12, fontWeight: 600, color: T.red }}>{juris.theme}</span>
              </div>
            </div>
          </Card>
          <div style={{ background: 'white', borderRadius: 14, padding: '16px', borderLeft: `5px solid ${T.red}` }}>
            <div style={{ fontFamily: '-apple-system', fontSize: 11, fontWeight: 700, color: T.label, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>Apport</div>
            <div style={{ fontFamily: '-apple-system', fontSize: 15, lineHeight: 1.7, color: T.inkSoft }}>{juris.summary}</div>
          </div>
        </div>
      </div>
    </ScreenTransition>
  );
}

// RÉVISER TAB
function ReviserScreen({ onPush }) {
  const [tab, setTab] = useState('mnemo');
  const mnemo = window.MNEMO_DATA;
  const articles = window.ARTICLES_DATA;

  return (
    <div style={{ background: T.bg, minHeight: '100%', paddingBottom: 32 }}>
      <SectionHeader title="Réviser" subtitle="Outils & mémorisation" large />

      {/* Segmented control */}
      <div style={{ padding: '0 18px 16px' }}>
        <div style={{ background: 'rgba(118,118,128,0.12)', borderRadius: 10, padding: 2, display: 'flex' }}>
          {[['mnemo','Mnémotechniques'],['articles','Articles']].map(([id,label]) => (
            <button key={id} onClick={() => setTab(id)}
              style={{
                flex: 1, padding: '7px 0', border: 'none', cursor: 'pointer', borderRadius: 8,
                fontFamily: '-apple-system', fontSize: 13, fontWeight: 600,
                background: tab === id ? 'white' : 'transparent',
                color: tab === id ? T.ink : T.label,
                boxShadow: tab === id ? '0 1px 3px rgba(0,0,0,0.12)' : 'none',
                transition: 'all 0.2s',
              }}>{label}</button>
          ))}
        </div>
      </div>

      {tab === 'mnemo' && (
        <div style={{ padding: '0 18px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {mnemo.map(m => (
              <MnemoCard key={m.id} mnemo={m} onPress={() => onPush({ screen: 'mnemo-detail', mnemo: m })} />
            ))}
          </div>
        </div>
      )}

      {tab === 'articles' && (
        <div style={{ padding: '0 18px' }}>
          <Card>
            {articles.map((a, i) => (
              <div key={i} style={{ padding: '11px 14px', borderBottom: i < articles.length - 1 ? `0.5px solid ${T.sep}` : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <div style={{ fontFamily: 'ui-monospace', fontSize: 12, fontWeight: 700, color: T.red, flexShrink: 0, marginTop: 1, minWidth: 90 }}>{a.ref}</div>
                  <div style={{ fontFamily: '-apple-system', fontSize: 14, color: T.inkSoft, lineHeight: 1.45 }}>{a.objet}</div>
                </div>
              </div>
            ))}
          </Card>
        </div>
      )}
    </div>
  );
}

function MnemoCard({ mnemo, onPress }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ background: 'white', borderRadius: 14, overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', borderLeft: `4px solid ${T.sage}` }}>
      <div onClick={() => setOpen(!open)} style={{ padding: '14px 16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: '-apple-system', fontSize: 15, fontWeight: 600, color: T.ink, lineHeight: 1.3, marginBottom: 4 }}>{mnemo.title}</div>
          <div style={{ fontFamily: 'ui-monospace', fontSize: 13, fontWeight: 700, color: T.sage }}>{mnemo.short}</div>
        </div>
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" style={{ flexShrink: 0, transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'none', opacity: 0.4 }}><path d="M1 1L6 6L11 1" stroke="#3C3C43" strokeWidth="1.5" strokeLinecap="round"/></svg>
      </div>
      {open && (
        <div style={{ padding: '0 16px 14px', borderTop: `0.5px solid ${T.sep}` }}>
          <div style={{ fontFamily: '-apple-system', fontSize: 14, color: T.inkSoft, lineHeight: 1.7, whiteSpace: 'pre-line', paddingTop: 10 }}>{mnemo.content}</div>
        </div>
      )}
    </div>
  );
}

// MNEMO DETAIL
function MnemoDetailScreen({ mnemo, onBack }) {
  return (
    <ScreenTransition id={mnemo.id}>
      <div style={{ background: T.bg, minHeight: '100%', paddingBottom: 60 }}>
        <NavBar title="Mnémotechnique" onBack={onBack} backLabel="Réviser" />
        <div style={{ padding: '16px 18px' }}>
          <div style={{ background: T.sage, borderRadius: 16, padding: '20px', marginBottom: 16, textAlign: 'center' }}>
            <div style={{ fontFamily: 'ui-monospace', fontSize: 28, fontWeight: 900, color: 'white', letterSpacing: '0.05em', marginBottom: 4 }}>{mnemo.short}</div>
          </div>
          <Card style={{ marginBottom: 14 }}>
            <div style={{ padding: '14px 16px' }}>
              <div style={{ fontFamily: '-apple-system', fontSize: 17, fontWeight: 600, color: T.ink, lineHeight: 1.3, marginBottom: 14 }}>{mnemo.title}</div>
              <div style={{ fontFamily: '-apple-system', fontSize: 15, color: T.inkSoft, lineHeight: 1.75, whiteSpace: 'pre-line' }}>{mnemo.content}</div>
            </div>
          </Card>
        </div>
      </div>
    </ScreenTransition>
  );
}

// ─── TAB BAR ─────────────────────────────────────────────────
const TABS = [
  { id: 'home',   label: 'Accueil', icon: (a) => <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 9.5L12 3L21 9.5V20C21 20.55 20.55 21 20 21H15V15H9V21H4C3.45 21 3 20.55 3 20V9.5Z" fill={a?'#a8321c':'none'} stroke={a?'#a8321c':'rgba(60,60,67,0.5)'} strokeWidth="1.6"/></svg> },
  { id: 'cours',  label: 'Cours',   icon: (a) => <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="2" stroke={a?'#a8321c':'rgba(60,60,67,0.5)'} strokeWidth="1.6"/><line x1="7" y1="9" x2="17" y2="9" stroke={a?'#a8321c':'rgba(60,60,67,0.5)'} strokeWidth="1.4" strokeLinecap="round"/><line x1="7" y1="13" x2="14" y2="13" stroke={a?'#a8321c':'rgba(60,60,67,0.5)'} strokeWidth="1.4" strokeLinecap="round"/></svg> },
  { id: 'juris',  label: 'Arrêts',  icon: (a) => <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke={a?'#a8321c':'rgba(60,60,67,0.5)'} strokeWidth="1.6"/><path d="M8 12L11 15L16 9" stroke={a?'#a8321c':'rgba(60,60,67,0.5)'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { id: 'reviser',label: 'Réviser', icon: (a) => <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3L14.09 8.26L20 9.27L16 13.14L17.18 19.02L12 16.22L6.82 19.02L8 13.14L4 9.27L9.91 8.26L12 3Z" stroke={a?'#a8321c':'rgba(60,60,67,0.5)'} strokeWidth="1.6" fill={a?'#a8321c':'none'} strokeLinejoin="round"/></svg> },
];

function TabBar({ active, onSelect }) {
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(249,249,249,0.94)',
      backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
      borderTop: `0.5px solid rgba(0,0,0,0.12)`,
      display: 'flex', paddingBottom: 20, paddingTop: 8,
    }}>
      {TABS.map(tab => {
        const isActive = active === tab.id;
        return (
          <button key={tab.id} onClick={() => onSelect(tab.id)}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, background: 'none', border: 'none', cursor: 'pointer', padding: '2px 0' }}>
            {tab.icon(isActive)}
            <span style={{ fontFamily: '-apple-system', fontSize: 10, fontWeight: isActive ? 600 : 400, color: isActive ? T.red : 'rgba(60,60,67,0.5)', letterSpacing: '0.01em' }}>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────
function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [navState, setNavState] = useState({ home: [{ screen: 'home' }], cours: [{ screen: 'cours' }], juris: [{ screen: 'juris' }], reviser: [{ screen: 'reviser' }] });

  const currentStack = navState[activeTab];
  const current = currentStack[currentStack.length - 1];
  const canPop = currentStack.length > 1;

  const push = useCallback((route) => {
    setNavState(s => ({ ...s, [activeTab]: [...s[activeTab], route] }));
  }, [activeTab]);

  const pop = useCallback(() => {
    setNavState(s => {
      const stack = s[activeTab];
      if (stack.length <= 1) return s;
      return { ...s, [activeTab]: stack.slice(0, -1) };
    });
  }, [activeTab]);

  const handleTabSelect = (id) => {
    if (id === activeTab) {
      // reset stack on double-tap
      setNavState(s => ({ ...s, [id]: [s[id][0]] }));
    } else {
      setActiveTab(id);
    }
  };

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', background: T.bg, overflow: 'hidden' }}>
      {/* Content area */}
      <div style={{ flex: 1, overflow: 'hidden', position: 'relative', marginBottom: 74 }}>
        <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', WebkitOverflowScrolling: 'touch' }}>
          {activeTab === 'home' && (
            current.screen === 'home' ? <HomeScreen onPush={push} /> :
            current.screen === 'chapter' ? <ChapterScreen chapter={current.chapter} onBack={pop} onPush={push} /> :
            current.screen === 'section' ? <SectionReader section={current.section} chapter={current.chapter} onBack={pop} /> :
            null
          )}
          {activeTab === 'cours' && (
            current.screen === 'cours' ? <CoursScreen onPush={push} /> :
            current.screen === 'chapter' ? <ChapterScreen chapter={current.chapter} onBack={pop} onPush={push} /> :
            current.screen === 'section' ? <SectionReader section={current.section} chapter={current.chapter} onBack={pop} /> :
            null
          )}
          {activeTab === 'juris' && (
            current.screen === 'juris' ? <JurisScreen onPush={push} /> :
            current.screen === 'juris-detail' ? <JurisDetailScreen juris={current.juris} onBack={pop} /> :
            null
          )}
          {activeTab === 'reviser' && (
            current.screen === 'reviser' ? <ReviserScreen onPush={push} /> :
            current.screen === 'mnemo-detail' ? <MnemoDetailScreen mnemo={current.mnemo} onBack={pop} /> :
            null
          )}
        </div>
      </div>

      {/* Tab bar */}
      <TabBar active={activeTab} onSelect={handleTabSelect} />
    </div>
  );
}

// Mount
const root = ReactDOM.createRoot(document.getElementById('app-root'));
root.render(<App />);
