export function OfficeScene({ t }) {
  return (
    <div className="room">
      <div className="wall back" />
      <div className="wall left" />
      <div className="wall right" />
      <div className="window" />
      <div className="bookcase a" />
      <div className="bookcase b" />
      <div className="bookcase c" />
      <div className="floor" />
      <div className="lamp a" />
      <div className="lamp b" />
      <div className="lamp c" />
      <div className="plant a" />
      <div className="plant b" />
      <div className="plant c" />
      <div className="potted a" />
      <div className="potted b" />
      <div className="potted c" />
      <div className="desk d1" />
      <div className="desk d2" />
      <div className="desk d3" />
      <div className="desk d4" />
      <div className="screen a" />
      <div className="screen b" />
      <div className="screen c" />
      <div className="mug a" />
      <div className="mug b" />
      <div className="mug c" />
      <div className="couch" />
      <div className="chair a" />
      <div className="chair b" />
      <div className="chair c" />

      <Agent variant="work a" />
      <Agent variant="sleep b" />
      <Agent variant="idle c" />
      <Agent variant="task d" />

      <div className="badge w">Arquimedes: <span>{t.labels.working}</span></div>
      <div className="badge s">Sophia: <span>{t.labels.sleeping}</span></div>
      <div className="badge i">Hermes: <span>{t.labels.idle}</span></div>
      <div className="badge t">Radar: <span>{t.labels.task}</span></div>

      <div className="hud">
        <div className="mini">
          <div className="row">
            <strong>{t.liveActivity}</strong>
            <span className="muted">5s</span>
          </div>
          <div className="bars">
            <div className="bar"><i style={{ width: '86%' }} /></div>
            <div className="bar"><i style={{ width: '54%', background: 'linear-gradient(90deg,var(--gold),#ffe0a3)' }} /></div>
            <div className="bar"><i style={{ width: '38%', background: 'linear-gradient(90deg,var(--red),#ffa5a5)' }} /></div>
          </div>
        </div>
        <div className="mini">
          <div className="row">
            <strong>{t.queue}</strong>
            <span className="muted">4</span>
          </div>
          <div className="muted" style={{ lineHeight: 1.6, marginTop: 10 }}>
            {t.queueItems.map((item) => <div key={item}>• {item}</div>)}
          </div>
        </div>
      </div>
    </div>
  );
}

function Agent({ variant }) {
  const [kind, slot] = variant.split(' ');
  return (
    <div className={`agent ${kind} ${slot}`}>
      <div className="shadow" />
      <div className="hair" />
      <div className="head"><div className="eyes" /></div>
      <div className="arm l" />
      <div className="arm r" />
      <div className="body" />
      <div className="legs" />
    </div>
  );
}
