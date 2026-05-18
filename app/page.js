"use client";

import { useMemo, useState } from 'react';
import { strings } from '../components/strings';
import { LanguageToggle } from '../components/LanguageToggle';
import { DashboardView } from '../components/DashboardView';
import { OfficeView } from '../components/OfficeView';

export default function Home() {
  const [lang, setLang] = useState('pt');
  const [tab, setTab] = useState('dashboard');
  const t = useMemo(() => strings[lang], [lang]);

  return (
    <div className="shell" data-lang={lang}>
      <div className="topbar">
        <div className="brand"><div className="logo" /><span>{t.nav}</span></div>
        <LanguageToggle lang={lang} onChange={setLang} />
      </div>

      <aside className="sidebar col">
        <h3 className="section-title">{t.team}</h3>
        <div className="hero">
          <div className="row">
            <div>
              <div className="big">18</div>
              <div className="muted">{t.agentsOnline}</div>
            </div>
            <span className="pill">Live</span>
          </div>
        </div>
        <div className="list">
          <div className="item"><div className="dot green" /><div><strong>Arquimedes</strong><div className="muted">{lang === 'pt' ? 'Trabalhando · revisão de docs' : 'Working · docs review'}</div></div><span className="tag">work</span></div>
          <div className="item"><div className="dot teal" /><div><strong>Hermes</strong><div className="muted">{lang === 'pt' ? 'Ocioso · aguardando tarefa' : 'Idle · waiting for task'}</div></div><span className="tag">idle</span></div>
          <div className="item"><div className="dot gold" /><div><strong>Sophia</strong><div className="muted">{lang === 'pt' ? 'Dormindo · cron concluído' : 'Sleeping · cron finished'}</div></div><span className="tag warn">sleep</span></div>
          <div className="item"><div className="dot red" /><div><strong>Radar</strong><div className="muted">{lang === 'pt' ? 'Bloqueado · precisa revisão' : 'Blocked · needs review'}</div></div><span className="tag bad">blocked</span></div>
        </div>
        <div style={{ height: 14 }} />
        <div className="statcard">
          <div className="row"><span className="muted">{t.doneToday}</span><strong>27</strong></div>
          <div className="row"><span className="muted">{t.cronJobs}</span><strong>14</strong></div>
          <div className="row"><span className="muted">Sub-agents</span><strong>9</strong></div>
        </div>
      </aside>

      <main className="center col">
        <div className="center-head">
          <div>
            <div className="title">{tab === 'dashboard' ? t.dashboardTab : t.officeTab}</div>
            <div className="sub">{tab === 'dashboard' ? (lang === 'pt' ? 'cockpit limpo, mais próximo do tenacitOS' : 'clean cockpit, closer to tenacitOS') : t.officeInfo}</div>
          </div>
          <div className="tabbar">
            <button className={`tab ${tab === 'dashboard' ? 'active' : ''}`} onClick={() => setTab('dashboard')}>{t.dashboardTab}</button>
            <button className={`tab ${tab === 'office' ? 'active' : ''}`} onClick={() => setTab('office')}>{t.officeTab}</button>
          </div>
        </div>

        {tab === 'dashboard' ? <DashboardView t={t} /> : <OfficeView t={t} />}

        <div className="footer">Concept prototype · {tab === 'dashboard' ? 'Dashboard' : 'Office'} + PT/EN</div>
      </main>

      <aside className="inspector col">
        <h3 className="section-title">{t.operations}</h3>
        <div className="card">
          <div className="row"><span className="muted">{t.systemHealth}</span><span className="tag">99%</span></div>
          <div style={{ height: 10 }} />
          <div className="bars"><div className="bar"><i style={{ width: '92%' }} /></div></div>
        </div>
        <div className="card">
          <div className="row"><span className="muted">{t.cronJobs}</span><strong>{t.nextCron}</strong></div>
          <div className="muted" style={{ lineHeight: 1.6, marginTop: 10 }}>
            {t.cronList.map((item) => <div key={item}>{item}</div>)}
          </div>
        </div>
        <div className="card">
          <div className="row"><span className="muted">{t.language}</span><span className="tag">PT / EN</span></div>
          <div className="muted" style={{ lineHeight: 1.6, marginTop: 10 }}>{lang === 'pt' ? 'Troca manual no topo · lembrar preferência no perfil' : 'Manual switch on top · remember preference in profile'}</div>
        </div>
        <div className="card">
          <div className="row"><span className="muted">Office</span><span className="tag warn">3D</span></div>
          <div className="muted" style={{ lineHeight: 1.6, marginTop: 10 }}>{t.officeInfo}</div>
        </div>
      </aside>
    </div>
  );
}
