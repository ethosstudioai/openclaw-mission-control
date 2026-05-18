export function DashboardView({ t }) {
  const metrics = [
    { label: 'Tarefas ativas', value: '12', hint: '4 em andamento' },
    { label: t.cronJobs, value: '7', hint: t.nextCron },
    { label: t.health, value: '99%', hint: t.systemStable }
  ];

  return (
    <section className="panel dash active">
      <div className="grid">
        {metrics.map((m) => (
          <div className="card c1" key={m.label}>
            <div className="label">{m.label}</div>
            <div className="metric">{m.value}</div>
            <div className="label">{m.hint}</div>
          </div>
        ))}

        <div className="card c2">
          <div className="row">
            <strong>{t.team}</strong>
            <span className="pill">Live</span>
          </div>
          <div className="bars">
            <div className="bar"><i style={{ width: '84%' }} /></div>
            <div className="bar"><i style={{ width: '58%', background: 'linear-gradient(90deg,var(--gold),#ffe0a3)' }} /></div>
            <div className="bar"><i style={{ width: '34%', background: 'linear-gradient(90deg,var(--red),#ff9f9f)' }} /></div>
          </div>
          <div className="muted" style={{ marginTop: 10 }}>{t.teamFooter}</div>
        </div>

        <div className="card c3">
          <div className="row"><strong>{t.queue}</strong></div>
          <div className="mini-list" style={{ marginTop: 10 }}>
            {t.queueItems.map((item, idx) => (
              <div className="mini-row" key={item}>
                <span>{item}</span>
                <strong>{['02:10', '12:30', '18:00', '20:15'][idx] || '--'}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="card c4">
          <div className="row"><strong>{t.recentActivity}</strong></div>
          <div className="timeline" style={{ marginTop: 10 }}>
            <div className="tl"><div className="dot green"></div><div>Arquimedes finalizou revisão</div><div>2m</div></div>
            <div className="tl"><div className="dot teal"></div><div>Hermes entrou em idle</div><div>8m</div></div>
            <div className="tl"><div className="dot gold"></div><div>Sophia concluiu cron</div><div>14m</div></div>
          </div>
        </div>

        <div className="card c5">
          <div className="row">
            <strong>{t.dailyDigest}</strong>
            <span className="tag warn">ready</span>
          </div>
          <div className="muted" style={{ marginTop: 10 }}>{t.dailyLine}</div>
        </div>
      </div>
    </section>
  );
}
