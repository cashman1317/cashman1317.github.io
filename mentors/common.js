/* Shared sample data and matching logic for all four Military Mentors prototypes. All people are fictional. */
const MM = {};
{
MM.opts = {
  goal: ['New career', 'Start a business', 'School or training', 'Volunteer or nonprofit work'],
  industry: ['Defense contracting', 'Federal government', 'Technology', 'Healthcare', 'Logistics and supply chain', 'Law enforcement and security', 'Skilled trades and energy', 'Finance', 'Education'],
  help: ['Translating my experience', 'Resume', 'Interviews', 'Networking', 'Salary negotiation', 'Federal hiring', 'VA benefits', 'Starting a business'],
  avail: ['Weekday daytime', 'Weekday evenings', 'Weekends'],
  commit: ['One call', '3 months', '1 year'],
  branch: ['Army', 'Navy', 'Air Force', 'Marine Corps', 'Space Force', 'Coast Guard', 'Guard or Reserve'],
  tier: ['Junior enlisted', 'Senior enlisted', 'Warrant officer', 'Junior officer', 'Senior officer'],
  fam: { logistics: 'Logistics and supply', intel: 'Intelligence', comms: 'Communications, IT and cyber', maint: 'Maintenance and engineering', medical: 'Medical', aviation: 'Aviation', combat: 'Combat arms and leadership', admin: 'Admin and HR', police: 'Military police and security' },
  style: ['Direct and challenging', 'Supportive and patient']
};
MM.civ = {
  logistics: ['Supply Chain Manager', 'Logistics Analyst', 'Operations Manager', 'Procurement Specialist'],
  intel: ['Intelligence Analyst', 'Data Analyst', 'Risk Analyst', 'Threat Analyst'],
  comms: ['Network Engineer', 'Cybersecurity Analyst', 'IT Project Manager', 'Systems Administrator'],
  maint: ['Maintenance Manager', 'Field Service Technician', 'Reliability Engineer', 'Facilities Manager'],
  medical: ['Healthcare Administrator', 'Registered Nurse', 'Medical Technologist', 'Paramedic'],
  aviation: ['Commercial Pilot', 'Air Traffic Controller', 'Aviation Maintenance Technician', 'Flight Operations Manager'],
  combat: ['Operations Manager', 'Program Manager', 'Training Manager', 'Security Manager'],
  admin: ['HR Generalist', 'Recruiter', 'Office Manager', 'Benefits Specialist'],
  police: ['Police Officer', 'Corporate Security Manager', 'Investigator', 'Loss Prevention Manager']
};
/* Guess a job family from a military term (the term list comes from the project keyword file). */
MM.guessFam = t => {
  t = (t || '').toLowerCase();
  const map = [[/supply|quartermaster|logist|transport|s4|ammunition|fuel/, 'logistics'], [/intel|s2|counterintel|geospatial|signals int|cryptolog/, 'intel'], [/signal|cyber|s6|communic|electronic|network|radio/, 'comms'], [/mainten|mechanic|engineer|sapper|construct|seabee|eod|ordnance/, 'maint'], [/medic|corpsman|nurse|health|surgeon|dental/, 'medical'], [/aviat|pilot|aircrew|crew chief|air traffic|flight|loadmaster/, 'aviation'], [/police|master-at-arms|security forces|provost|corrections/, 'police'], [/s1|admin|personnel|recruit|human resources|yeoman|finance|paralegal/, 'admin'], [/infantry|armor|artillery|special|ranger|seal|raider|squad|platoon|company|battalion|command|sergeant|officer|leader|drill|operations|s3/, 'combat']];
  for (const [r, f] of map) if (r.test(t)) return f;
  return '';
};
MM.mentors = [
  { id: 1, name: 'Dana Whitfield', branch: 'Army', tier: 'Senior enlisted', yrs: 4, fam: 'logistics', industry: 'Logistics and supply chain', role: 'Supply Chain Manager', goals: ['New career'], help: ['Translating my experience', 'Resume', 'Interviews', 'Networking'], avail: ['Weekday evenings', 'Weekends'], commit: ['3 months', '1 year'], loc: 'Texas', clear: false, style: 'Supportive and patient', days: 400, matches: 9, resp: 96, cap: 3, load: 2, anchor: true, bio: 'Retired as a First Sergeant in sustainment. Now runs a regional distribution center.' },
  { id: 2, name: 'Marcus Oyelaran', branch: 'Marine Corps', tier: 'Junior officer', yrs: 6, fam: 'combat', industry: 'Defense contracting', role: 'Program Manager', goals: ['New career'], help: ['Translating my experience', 'Networking', 'Salary negotiation', 'Interviews'], avail: ['Weekday evenings'], commit: ['3 months', '1 year'], loc: 'Virginia', clear: true, style: 'Direct and challenging', days: 900, matches: 14, resp: 91, cap: 2, load: 2, anchor: false, bio: 'Infantry officer turned program manager at a defense prime. Holds a PMP.' },
  { id: 3, name: 'Rosa Delgado', branch: 'Air Force', tier: 'Senior enlisted', yrs: 3, fam: 'comms', industry: 'Technology', role: 'Cybersecurity Analyst', goals: ['New career', 'School or training'], help: ['Translating my experience', 'Resume', 'Interviews'], avail: ['Weekday evenings', 'Weekends'], commit: ['One call', '3 months'], loc: 'Colorado', clear: true, style: 'Supportive and patient', days: 25, matches: 0, resp: 100, cap: 2, load: 0, anchor: false, bio: 'Cyber transport NCO. Used SkillBridge to land a security operations role.' },
  { id: 4, name: 'James Kirkland', branch: 'Navy', tier: 'Senior officer', yrs: 8, fam: 'aviation', industry: 'Federal government', role: 'Senior Policy Advisor', goals: ['New career'], help: ['Federal hiring', 'Networking', 'Resume', 'Salary negotiation'], avail: ['Weekday daytime'], commit: ['1 year'], loc: 'Maryland', clear: true, style: 'Direct and challenging', days: 1200, matches: 20, resp: 72, cap: 3, load: 3, anchor: true, bio: 'Retired Navy Commander and aviator. Now a GS-15 in a civilian agency.' },
  { id: 5, name: 'Keisha Brown', branch: 'Army', tier: 'Junior enlisted', yrs: 2, fam: 'medical', industry: 'Healthcare', role: 'Registered Nurse', goals: ['School or training', 'New career'], help: ['VA benefits', 'Resume', 'Translating my experience'], avail: ['Weekends'], commit: ['3 months'], loc: 'Georgia', clear: false, style: 'Supportive and patient', days: 40, matches: 1, resp: 100, cap: 2, load: 0, anchor: false, bio: 'Former combat medic. Used the GI Bill for a nursing degree.' },
  { id: 6, name: 'Tom Ricci', branch: 'Coast Guard', tier: 'Warrant officer', yrs: 5, fam: 'maint', industry: 'Skilled trades and energy', role: 'Maintenance Manager', goals: ['New career', 'Start a business'], help: ['Starting a business', 'Networking', 'Translating my experience'], avail: ['Weekday evenings', 'Weekends'], commit: ['3 months', '1 year'], loc: 'Florida', clear: false, style: 'Direct and challenging', days: 500, matches: 6, resp: 88, cap: 2, load: 1, anchor: false, bio: 'Chief Warrant Officer in engineering. Now owns a marine repair shop.' },
  { id: 7, name: 'Priya Natarajan', branch: null, tier: null, yrs: null, fam: 'intel', industry: 'Technology', role: 'Data Science Manager', goals: ['New career'], help: ['Interviews', 'Resume', 'Salary negotiation'], avail: ['Weekday daytime', 'Weekday evenings'], commit: ['One call', '3 months'], loc: 'Washington', clear: false, style: 'Direct and challenging', days: 300, matches: 5, resp: 94, cap: 2, load: 1, anchor: false, bio: 'Civilian hiring manager who has hired eleven veterans into analytics roles.' },
  { id: 8, name: 'Luis Ortega', branch: 'Army', tier: 'Warrant officer', yrs: 7, fam: 'intel', industry: 'Defense contracting', role: 'Intelligence Analyst Lead', goals: ['New career'], help: ['Translating my experience', 'Networking', 'Federal hiring', 'Interviews'], avail: ['Weekday evenings'], commit: ['3 months', '1 year'], loc: 'Virginia', clear: true, style: 'Supportive and patient', days: 700, matches: 11, resp: 90, cap: 3, load: 1, anchor: true, bio: 'All-source intelligence warrant officer. Leads a cleared analyst team.' },
  { id: 9, name: 'Hannah Becker', branch: 'Air Force', tier: 'Junior officer', yrs: 1, fam: 'admin', industry: 'Finance', role: 'HR Business Partner', goals: ['New career'], help: ['Resume', 'Interviews', 'Salary negotiation'], avail: ['Weekday evenings', 'Weekends'], commit: ['One call', '3 months'], loc: 'Ohio', clear: false, style: 'Supportive and patient', days: 12, matches: 0, resp: 100, cap: 2, load: 0, anchor: false, bio: 'Force support officer. Moved into HR at a regional bank last year.' },
  { id: 10, name: 'Darnell Hayes', branch: 'Marine Corps', tier: 'Senior enlisted', yrs: 9, fam: 'police', industry: 'Law enforcement and security', role: 'Corporate Security Director', goals: ['New career', 'Volunteer or nonprofit work'], help: ['Translating my experience', 'Interviews', 'Networking', 'VA benefits'], avail: ['Weekday daytime', 'Weekday evenings'], commit: ['3 months', '1 year'], loc: 'North Carolina', clear: true, style: 'Direct and challenging', days: 1500, matches: 18, resp: 85, cap: 3, load: 2, anchor: true, bio: 'Retired Master Sergeant, military police. Runs security for a hospital system.' },
  { id: 11, name: 'Grace Lin', branch: 'Navy', tier: 'Junior officer', yrs: 3, fam: 'maint', industry: 'Skilled trades and energy', role: 'Project Engineer', goals: ['New career', 'School or training'], help: ['Translating my experience', 'Resume', 'Interviews'], avail: ['Weekday evenings'], commit: ['3 months'], loc: 'California', clear: false, style: 'Supportive and patient', days: 18, matches: 0, resp: 100, cap: 1, load: 0, anchor: false, bio: 'Former surface warfare engineering officer. Now in utility-scale solar.' },
  { id: 12, name: 'Robert Akins', branch: 'Army', tier: 'Senior officer', yrs: 12, fam: 'combat', industry: 'Education', role: 'High School Principal', goals: ['New career', 'Volunteer or nonprofit work', 'School or training'], help: ['Networking', 'Translating my experience', 'VA benefits'], avail: ['Weekends'], commit: ['1 year'], loc: 'Texas', clear: false, style: 'Supportive and patient', days: 800, matches: 7, resp: 81, cap: 2, load: 1, anchor: false, bio: 'Retired Lieutenant Colonel. Became a teacher through a veterans teaching program.' },
  { id: 13, name: 'Simone Carter', branch: 'Guard or Reserve', tier: 'Senior enlisted', yrs: 2, fam: 'logistics', industry: 'Federal government', role: 'Contract Specialist', goals: ['New career'], help: ['Federal hiring', 'Resume', 'Interviews'], avail: ['Weekday evenings', 'Weekends'], commit: ['One call', '3 months'], loc: 'Georgia', clear: true, style: 'Direct and challenging', days: 50, matches: 1, resp: 97, cap: 2, load: 0, anchor: false, bio: 'Guard supply sergeant. Got a federal contracting job through USAJOBS.' },
  { id: 14, name: 'Wes Holloway', branch: 'Air Force', tier: 'Senior enlisted', yrs: 15, fam: 'aviation', industry: 'Skilled trades and energy', role: 'Aviation Maintenance Director', goals: ['New career', 'Start a business'], help: ['Starting a business', 'Networking', 'Salary negotiation'], avail: ['Weekday daytime'], commit: ['1 year'], loc: 'Oklahoma', clear: false, style: 'Direct and challenging', days: 1100, matches: 12, resp: 64, cap: 2, load: 2, anchor: false, bio: 'Retired Chief Master Sergeant. Runs an aircraft parts company.' },
  { id: 15, name: 'Angela Morris', branch: null, tier: null, yrs: null, fam: 'admin', industry: 'Healthcare', role: 'Talent Acquisition Lead', goals: ['New career'], help: ['Resume', 'Interviews', 'Salary negotiation', 'Translating my experience'], avail: ['Weekday daytime', 'Weekday evenings'], commit: ['One call', '3 months'], loc: 'Illinois', clear: false, style: 'Supportive and patient', days: 200, matches: 4, resp: 98, cap: 3, load: 1, anchor: false, bio: 'Military spouse and recruiter who runs a veteran hiring program.' },
  { id: 16, name: 'Ben Tsosie', branch: 'Army', tier: 'Junior enlisted', yrs: 5, fam: 'comms', industry: 'Technology', role: 'Network Engineer', goals: ['New career', 'School or training'], help: ['Translating my experience', 'Resume', 'Networking'], avail: ['Weekends'], commit: ['3 months', '1 year'], loc: 'Arizona', clear: false, style: 'Supportive and patient', days: 600, matches: 5, resp: 89, cap: 2, load: 1, anchor: false, bio: 'Signal specialist who earned CCNA and Security+ before leaving.' },
  { id: 17, name: 'Patrick Doyle', branch: 'Marine Corps', tier: 'Senior officer', yrs: 4, fam: 'logistics', industry: 'Logistics and supply chain', role: 'VP of Operations', goals: ['New career', 'Start a business'], help: ['Networking', 'Salary negotiation', 'Starting a business'], avail: ['Weekday evenings'], commit: ['1 year'], loc: 'Tennessee', clear: false, style: 'Direct and challenging', days: 35, matches: 0, resp: 100, cap: 2, load: 0, anchor: false, bio: 'Retired logistics colonel. Now operations lead at a freight company.' },
  { id: 18, name: 'Mei Tanaka', branch: 'Space Force', tier: 'Junior officer', yrs: 2, fam: 'comms', industry: 'Defense contracting', role: 'Space Systems Engineer', goals: ['New career'], help: ['Translating my experience', 'Interviews', 'Federal hiring'], avail: ['Weekday evenings', 'Weekends'], commit: ['3 months'], loc: 'Colorado', clear: true, style: 'Direct and challenging', days: 55, matches: 1, resp: 95, cap: 2, load: 1, anchor: false, bio: 'Space operations officer. Joined a satellite contractor after 8 years.' }
];
MM.byId = id => MM.mentors.find(m => m.id === id);
MM.isNew = m => m.days < 60 && m.matches < 2;
MM.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
MM.svc = m => m.branch ? `${m.branch}, ${m.tier.toLowerCase()}, out ${m.yrs} yr${m.yrs > 1 ? 's' : ''}` : 'Civilian who mentors veterans';
MM.initials = n => n.split(' ').map(w => w[0]).join('');
MM.avatar = m => `<svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="hsl(${(m.id * 47) % 360} 25% 42%)"/><text x="24" y="30" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-size="18" font-weight="700" fill="#fff">${MM.initials(m.name)}</text></svg>`;

/* Must-match filters from the brief: goal, help needed, availability, commitment. */
MM.mustFail = (m, p) => {
  const f = [];
  if (p.goal && !m.goals.includes(p.goal)) f.push('has not made this kind of move');
  if (p.help && !m.help.includes(p.help)) f.push(`does not list "${p.help}" as a strength`);
  if (p.avail && !m.avail.includes(p.avail)) f.push('no overlap in availability');
  if (p.commit && !m.commit.includes(p.commit)) f.push(`does not offer "${p.commit}"`);
  if (p.branchMust && p.branch && m.branch !== p.branch) f.push('different branch (you marked branch as must match)');
  return f;
};
/* Weighted score: high 10, medium 5, low 2, plus new-mentor boost, activity boost and load penalty. */
/* Matching weights. Staff can change them on the admin dashboard (change log C26); defaults match the brief. */
MM.Wdef = { industry: 10, yrs: 10, fam: 5, tier: 5, loc: 5, clear: 5, style: 5, branch: 2, boost: 20, act: 1, full: 30 };
MM.W = () => Object.assign({}, MM.Wdef, (MM.adm && MM.adm().w) || {});
MM.score = (m, p) => {
  const fails = MM.mustFail(m, p), W = MM.W();
  const r = [], parts = [];
  let s = 0, max = 0;
  const add = (w, ok, why, partial) => { max += w; if (ok) { s += w; r.push(why); } else if (partial) { s += w / 2; r.push(partial); } };
  add(W.industry, m.industry === p.industry, `Works in ${m.industry.toLowerCase()}`);
  if (m.yrs === null) add(W.yrs, false, '', 'Civilian who hires and mentors veterans');
  else add(W.yrs, m.yrs >= 2 && m.yrs <= 10, `Made the move ${m.yrs} years ago, recent enough to remember it`, `Left the service ${m.yrs} year${m.yrs > 1 ? 's' : ''} ago`);
  if (p.fam) add(W.fam, m.fam === p.fam, `Same field: ${(MM.opts.fam[m.fam] || "").toLowerCase()}`);
  if (p.tier && m.tier) { const d = Math.abs(MM.opts.tier.indexOf(p.tier) - MM.opts.tier.indexOf(m.tier)); add(W.tier, d <= 1, `Similar rank (${m.tier.toLowerCase()})`); }
  if (p.loc) add(W.loc, m.loc.toLowerCase() === p.loc.toLowerCase(), `Lives in ${m.loc}`);
  if (p.clear && ['Defense contracting', 'Federal government'].includes(p.industry)) add(W.clear, m.clear, 'Works in a cleared job');
  if (p.style) add(W.style, m.style === p.style, `Mentoring style: ${(m.style || "").toLowerCase()}`);
  if (p.branch) add(W.branch, m.branch === p.branch, `Also ${m.branch}`);
  let fit = max ? s / max * 100 : 50;
  parts.push(['Profile fit', Math.round(fit)]);
  let boost = 0;
  if (MM.isNew(m)) { boost = Math.round(W.boost * Math.max(0, Math.min(1 - m.days / 60, 1 - m.matches / 2))); parts.push(['New mentor boost', boost]); }
  const act = Math.round((m.resp - 80) / 4 * W.act); parts.push(['Activity boost', act]);
  const bo = MM.boostOf && MM.boostOf(m.id); if (bo) parts.push(['Staff boost', bo.pts]);
  const open = m.cap - m.load, pen = open <= 0 ? -W.full : open === 1 ? -Math.round(W.full / 5) : 0; if (pen) parts.push(['Load penalty', pen]);
  const total = Math.round(fit + boost + act + pen + (bo ? bo.pts : 0));
  return { m, fails, ok: !fails.length, total, fit: Math.round(fit), reasons: r, parts, open };
};
MM.rank = (p, list = MM.mentors) => list.map(m => MM.score(m, p)).sort((a, b) => b.ok - a.ok || b.total - a.total);
/* Words that should show crisis resources instead of only a mentor request. */
MM.crisis = t => /suicid|kill myself|end my life|self.?harm|hurt myself|homeless|evict|no money for food|can'?t pay rent/i.test(t || '');
MM.crisisHTML = '<div class="notice" role="alert"><h3>Help is available right now</h3><p>If you are thinking about harming yourself, call or text the <b>Veterans Crisis Line: dial 988 then press 1</b>, or text 838255. For housing or money emergencies, the VA National Call Center for Homeless Veterans is 877-424-3838. A staff member has also been alerted. Mentoring is not a substitute for this help.</p></div>';
MM.sel = (id, arr, ph) => `<select id="${id}">${ph !== undefined ? `<option value="">${ph}</option>` : ''}${arr.map(o => `<option>${MM.esc(o)}</option>`).join('')}</select>`;
/* Shared mentee profile form. Required questions are the five from the brief. */
MM.profileForm = (pre, extra = true) => `
<label for="${pre}goal">1. What is your main goal after retiring?</label>${MM.sel(pre + 'goal', MM.opts.goal)}
<label for="${pre}industry">2. Which industry are you aiming for?</label>${MM.sel(pre + 'industry', MM.opts.industry)}
<label for="${pre}help">3. What help do you need most?</label>${MM.sel(pre + 'help', MM.opts.help)}
<label for="${pre}avail">4. When are you free to meet?</label>${MM.sel(pre + 'avail', MM.opts.avail)}
<label for="${pre}commit">5. How long do you want a mentor?</label>${MM.sel(pre + 'commit', MM.opts.commit)}
${extra ? `<details><summary style="cursor:pointer;margin-top:14px;font-weight:600">Optional details that improve matches</summary>
<label for="${pre}branch">Branch</label>${MM.sel(pre + 'branch', MM.opts.branch, 'Prefer not to say')}
<label style="font-weight:400"><input type="checkbox" id="${pre}branchMust" style="width:auto;min-height:0"> My mentor must be from my branch</label>
<label for="${pre}tier">Final rank</label>${MM.sel(pre + 'tier', MM.opts.tier, 'Prefer not to say')}
<label for="${pre}term">Military job <small>(type your MOS, rating or role)</small></label><input id="${pre}term" list="${pre}terms" placeholder="For example Supply Sergeant"><datalist id="${pre}terms">${(window.MM_MILTERMS || []).map(t => `<option value="${MM.esc(t)}">`).join('')}</datalist>
<div id="${pre}xlate" class="meta" aria-live="polite"></div>
<label for="${pre}loc">State you live in or are moving to</label><input id="${pre}loc" placeholder="For example Texas">
<label style="font-weight:400"><input type="checkbox" id="${pre}clear" style="width:auto;min-height:0"> I hold a security clearance</label>
<label for="${pre}style">Mentoring style you want</label>${MM.sel(pre + 'style', MM.opts.style, 'No preference')}
</details>` : ''}`;
MM.readProfile = pre => {
  const g = k => document.getElementById(pre + k), v = k => g(k) ? (g(k).type === 'checkbox' ? g(k).checked : g(k).value.trim()) : '';
  const term = v('term'), fam = MM.guessFam(term);
  return { goal: v('goal'), industry: v('industry'), help: v('help'), avail: v('avail'), commit: v('commit'), branch: v('branch'), branchMust: v('branchMust'), tier: v('tier'), term, fam, loc: v('loc'), clear: v('clear'), style: v('style') };
};
MM.bindXlate = pre => {
  const i = document.getElementById(pre + 'term'), o = document.getElementById(pre + 'xlate');
  if (!i) return;
  const run = () => { const f = MM.guessFam(i.value); o.textContent = f ? `Civilian jobs that use this experience: ${MM.civ[f].join(', ')}` : (i.value ? 'No civilian translation found yet. Staff can add one.' : ''); };
  i.addEventListener('input', run); run();
};
MM.fillProfile = (pre, p) => { for (const k in p) { const e = document.getElementById(pre + k); if (!e) continue; if (e.type === 'checkbox') e.checked = !!p[k]; else e.value = p[k]; } };
MM.sampleProfile = { goal: 'New career', industry: 'Logistics and supply chain', help: 'Translating my experience', avail: 'Weekday evenings', commit: '3 months', branch: 'Army', tier: 'Senior enlisted', term: 'Supply Sergeant', loc: 'Texas', style: 'Supportive and patient' };
MM.mentorCard = (sc, actions = '', opts = {}) => {
  const m = sc.m;
  return `<article class="card">
  <div class="row" style="align-items:flex-start;flex-wrap:nowrap">${MM.avatar(m)}<div><h3>${MM.esc(m.name)}</h3><div class="meta">${MM.esc(m.role)} · ${MM.esc(m.industry)}<br>${MM.esc(MM.svc(m))} · ${MM.esc(m.loc)}</div></div></div>
  <div class="chips">${MM.isNew(m) ? '<span class="chip new">New mentor</span>' : ''}${m.anchor ? '<span class="chip anchor">Anchor mentor</span>' : ''}${opts.slots !== false ? `<span class="chip">${Math.max(0, m.cap - m.load)} of ${m.cap} slots open</span>` : ''}${opts.resp !== false ? `<span class="chip">Replies to ${m.resp}% of requests</span>` : ''}</div>
  <p style="font-size:15px">${MM.esc(m.bio)}</p>
  ${opts.reasons && sc.reasons.length ? `<div class="meta">Why we suggest them</div><ul class="reasons">${sc.reasons.slice(0, 4).map(x => `<li>${MM.esc(x)}</li>`).join('')}</ul>` : ''}
  ${opts.score ? `<div class="meta">Match score ${sc.total}</div><div class="bar"><i style="width:${Math.max(4, Math.min(100, sc.total))}%"></i></div>` : ''}
  ${actions ? `<div class="row" style="margin-top:12px">${actions}</div>` : ''}
</article>`;
};
/* Simulated mentor reply to a request. Returns accept, decline (with reason) or expire. */
MM.reasons = ['At capacity', "Schedule doesn't fit", 'Outside my experience', 'Not a good personal fit'];
MM.reply = (sc, forceDecline) => {
  const m = sc.m;
  if (forceDecline) return { r: 'decline', why: sc.open <= 0 ? 'At capacity' : MM.reasons[(m.id + 1) % 3] };
  const roll = Math.random() * 100;
  if (roll > m.resp) return { r: 'expire' };
  if (sc.open <= 0) return { r: 'decline', why: 'At capacity' };
  const pAccept = 35 + sc.fit * 0.55;
  return roll < pAccept ? { r: 'accept' } : { r: 'decline', why: sc.fit < 45 ? 'Outside my experience' : MM.reasons[m.id % 4] };
};
MM.pfx = window.MMREAL ? 'mm' + MMREAL.key + '-' : 'mm-';
MM.save = (k, v) => { try { localStorage.setItem(MM.pfx + k, JSON.stringify(v)); } catch (e) {} };
MM.load = k => { try { return JSON.parse(localStorage.getItem(MM.pfx + k)); } catch (e) { return null; } };
}
/* Fictional mentees, used on the mentor-side demo. days = days since they joined. */
MM.mentees = [
  { id: 101, name: 'Carlos Vega', branch: 'Army', tier: 'Senior enlisted', term: 'Supply Sergeant', goal: 'New career', industry: 'Logistics and supply chain', help: 'Translating my experience', avail: 'Weekday evenings', commit: '3 months', loc: 'Texas', days: 3, note: 'Retiring in 60 days after 21 years in Army sustainment. Want to land an operations role near San Antonio.' },
  { id: 102, name: 'Tasha Greene', branch: 'Air Force', tier: 'Senior enlisted', term: 'Cyber Operations', goal: 'New career', industry: 'Technology', help: 'Resume', avail: 'Weekends', commit: '3 months', loc: 'Colorado', days: 9, note: 'I have Security+ and 20 years in comms. My resume reads like an EPR and I need it to read civilian.' },
  { id: 103, name: 'Mike Brennan', branch: 'Navy', tier: 'Senior officer', term: 'Operations Officer', goal: 'Start a business', industry: 'Skilled trades and energy', help: 'Starting a business', avail: 'Weekday evenings', commit: '1 year', loc: 'Florida', days: 40, note: 'Retired Commander. Want to start a marine services company and need someone who has done it.' },
  { id: 104, name: 'Aaliyah Ross', branch: 'Marine Corps', tier: 'Junior enlisted', term: 'Military Police', goal: 'School or training', industry: 'Law enforcement and security', help: 'VA benefits', avail: 'Weekends', commit: '3 months', loc: 'North Carolina', days: 1, note: 'Medically retired after 6 years. Want to use the GI Bill for a criminal justice degree.' },
  { id: 105, name: 'Greg Haskins', branch: 'Guard or Reserve', tier: 'Warrant officer', term: 'Military Intelligence', goal: 'New career', industry: 'Defense contracting', help: 'Networking', avail: 'Weekday evenings', commit: '1 year', loc: 'Virginia', days: 22, clear: true, note: 'TS/SCI, 24 years Guard. Looking for cleared analyst leadership roles.' }
];
/* Admin changes layer (change log C23). Staff edits on the admin dashboard are stored under 'mm-admin'
   and applied to every page: paused mentors drop out of all demos, capacity and anchor edits apply everywhere,
   and staff matches add to a mentor's load. Remove this block and the admin tools in admin.html to undo. */
/* Mentor applications waiting for staff review (change log C24). Approved ones join every demo as new mentors. */
MM.applicants = [
  { id: 201, name: 'Renee Castillo', branch: 'Air Force', tier: 'Senior enlisted', yrs: 3, fam: 'medical', industry: 'Healthcare', role: 'Clinic Operations Manager', goals: ['New career', 'School or training'], help: ['Resume', 'Interviews', 'Translating my experience'], avail: ['Weekday evenings'], commit: ['3 months'], loc: 'Texas', clear: false, style: 'Supportive and patient', days: 0, matches: 0, resp: 90, cap: 2, load: 0, anchor: false, bio: 'Retired Air Force medical technician. Now manages three outpatient clinics.', checks: { dd214: true, bg: true, refs: 2, training: true }, applied: 2 },
  { id: 202, name: 'Tom Whitaker', branch: 'Navy', tier: 'Senior officer', yrs: 8, fam: 'maint', industry: 'Skilled trades and energy', role: 'Owner, marine repair company', goals: ['Start a business'], help: ['Starting a business', 'Networking'], avail: ['Weekends'], commit: ['1 year'], loc: 'Florida', clear: false, style: 'Direct and challenging', days: 0, matches: 0, resp: 90, cap: 1, load: 0, anchor: false, bio: 'Retired Navy engineering officer who started a boat repair business in Jacksonville.', checks: { dd214: true, bg: true, refs: 1, training: false }, applied: 5 },
  { id: 203, name: 'Keisha Monroe', branch: 'Army', tier: 'Junior officer', yrs: 5, fam: 'comms', industry: 'Technology', role: 'Cloud Security Engineer', goals: ['New career'], help: ['Resume', 'Interviews', 'Salary negotiation'], avail: ['Weekday evenings', 'Weekends'], commit: ['3 months', '1 year'], loc: 'Colorado', clear: true, style: 'Practical and structured', days: 0, matches: 0, resp: 90, cap: 3, load: 0, anchor: false, bio: 'Former Army signal officer. Now secures cloud systems for a defense tech firm.', checks: { dd214: true, bg: true, refs: 2, training: true }, applied: 1 },
  { id: 204, name: 'Brad Kessler', branch: null, tier: null, yrs: null, fam: 'admin', industry: 'Finance', role: 'Recruiter, regional bank', goals: ['New career'], help: ['Resume', 'Interviews'], avail: ['Weekday evenings'], commit: ['3 months'], loc: 'Virginia', clear: false, style: 'Supportive and patient', days: 0, matches: 0, resp: 90, cap: 2, load: 0, anchor: false, bio: 'Civilian recruiter who has hired over 40 veterans.', checks: { dd214: null, bg: false, refs: 0, training: false }, applied: 9 }
];
MM.allMentors = MM.mentors.slice();
MM.adm = () => Object.assign({ paused: {}, cap: {}, anchor: {}, matches: [], log: [], apps: {}, ann: null, w: null }, MM.load('admin') || {});
MM.admSave = (a, msg) => { if (msg) a.log.unshift({ t: Date.now(), msg }); a.log = a.log.slice(0, 200); MM.save('admin', a); MM.applyAdmin(); };
MM.applyAdmin = () => {
  const a = MM.adm();
  for (const ap of MM.applicants) if (a.apps[ap.id] === 'ok' && !MM.allMentors.includes(ap)) MM.allMentors.push(ap);
  for (const m of MM.allMentors) {
    if (!m._base) m._base = { cap: m.cap, anchor: m.anchor, load: m.load };
    m.cap = a.cap[m.id] ?? m._base.cap; m.anchor = a.anchor[m.id] ?? m._base.anchor;
    m.load = m._base.load + a.matches.filter(x => x.mentor === m.id).length;
    m.paused = !!a.paused[m.id];
  }
  MM.mentors = MM.allMentors.filter(m => !m.paused);
};
MM.byId = id => MM.allMentors.find(m => m.id === id);
MM.applyAdmin();
MM.declineReasons = ['At capacity', "Schedule doesn't fit", 'Outside my experience', 'Not a good personal fit', 'Conduct concern (goes to staff)'];
/* Viewing as: mentee, mentor or admin. Elements with data-v="mentee mentor staff" show only in those views; admin sees everything. */
MM.roles = { mentee: 'Mentee', mentor: 'Mentor', admin: 'Admin' };
MM.role = () => { const r = MM.load('role'); return MM.roles[r] ? r : 'mentee'; };
MM.setRole = r => { MM.save('role', r); document.body.dataset.role = r; MM.onRole.forEach(f => f(r)); MM.vbar(); };
MM.onRole = [];
MM.vbar = () => {
  const b = document.getElementById('vbar'); if (!b || window.MMREAL) return;
  const r = MM.role();
  b.textContent = { mentee: 'Mentee view: you see what a service member looking for a mentor sees.', mentor: 'Mentor view: you see what a volunteer mentor sees, and you answer the requests.', admin: 'Admin view: you see the mentee, the mentor and the private staff panels side by side.' }[r];
};
/* Stand-alone website mode (change log C49). Each proposal is also published as its own site: a site.js file sets
   window.MMREAL before common.js loads. Accounts are stored in this browser only; signing in sets the view. */
MM.acct = () => MM.load('acct');
MM.signIn = (a) => { MM.save('acct', a); MM.setRole(a.role); };
MM.signOut = () => { MM.save('acct', null); MM.save('role', 'mentee'); location.href = 'index.html'; };
MM.home = r => r === 'mentor' ? 'mentor.html' : r === 'admin' ? 'admin.html' : MMREAL.core;
MM.realNav = nav => {
  const here = location.pathname.split('/').pop() || 'index.html', a = MM.acct();
  if (!a && MM.load('role') && MM.load('role') !== 'mentee') MM.save('role', 'mentee');
  document.body.dataset.role = MM.role(); document.body.classList.add('real');
  const menu = (label, items, cls) => {
    const x = document.createElement('details'); x.className = 'xmenu' + (cls ? ' ' + cls : '');
    if (!cls && items.some(i => i[0] === here)) x.dataset.cur = '1';
    x.innerHTML = `<summary>${label}</summary><ul>` + items.map(([h, t, d]) => `<li><a href="${h}"${h === here ? ' aria-current="page"' : ''}>${t}${d ? `<small>${d}</small>` : ''}</a></li>`).join('') + '</ul>';
    nav.appendChild(x);
    x.addEventListener('toggle', () => { if (!x.open) return; nav.querySelectorAll('details.xmenu').forEach(o => { if (o !== x) o.open = false; }); const ul = x.querySelector('ul'); if (innerWidth > 600) { const r = x.getBoundingClientRect(); if (r.left + 260 > innerWidth) { ul.style.left = 'auto'; ul.style.right = '0'; } else { ul.style.left = '0'; ul.style.right = 'auto'; } } else ul.style.left = ul.style.right = ''; });
    document.addEventListener('click', e => { if (x.open && !x.contains(e.target)) x.open = false; });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && x.open) { x.open = false; x.querySelector('summary').focus(); } });
    return x;
  };
  menu('Career tools', [['translator.html', 'Job code translator', 'Military code to civilian jobs'], ['resume.html', 'Resume check', 'Score and fix your resume'], ['timeline.html', 'Transition timeline', 'Milestones from your separation date'], ['benefits.html', 'Benefits checklist', 'What to file for, and by when']]);
  if (MM.role() === 'admin') { const l = document.createElement('a'); l.href = 'admin.html'; l.textContent = 'Staff dashboard'; if (here === 'admin.html') l.setAttribute('aria-current', 'page'); nav.appendChild(l); }
  if (a) {
    const rl = { mentee: 'Service member', mentor: 'Mentor', admin: 'Program staff' }[a.role];
    const x = menu(MM.esc(a.name.split(' ')[0]), [[MM.home(a.role), 'My dashboard', rl + ' account'], ['workspace.html', 'Messages', 'Chat and resume notes'], ['#signout', 'Sign out', '']], 'role acct');
    x.querySelector('a[href="#signout"]').onclick = e => { e.preventDefault(); MM.signOut(); };
  } else {
    const l = document.createElement('a'); l.href = 'signin.html'; l.className = 'role'; l.textContent = 'Sign in'; if (here === 'signin.html') l.setAttribute('aria-current', 'page'); nav.appendChild(l);
  }
  const bar = document.createElement('div'); bar.id = 'vbar'; nav.after(bar);
  document.addEventListener('click', e => { const r = e.target.closest('a[href="#reset"]'); if (!r) return; e.preventDefault(); Object.keys(localStorage).filter(k => k.startsWith(MM.pfx)).forEach(k => localStorage.removeItem(k)); location.href = 'index.html'; });
  const hd = document.querySelector('header.hero');
  if (hd && here === MMREAL.core && (!a || /welcome=1/.test(location.search))) {
    const n = document.createElement('div'); n.className = 'band'; n.style.paddingBottom = '0';
    n.innerHTML = a ? `<div class="wrap"><div class="notice good" role="status"><b>Welcome, ${MM.esc(a.name.split(' ')[0])}.</b> Your account is set up. Start below.</div></div>`
      : '<div class="wrap"><div class="notice">You are browsing as a guest. <a href="signup.html">Create a free account</a> or <a href="signin.html">sign in</a> to save your progress.</div></div>';
    hd.after(n);
  }
  if (here === 'mentor.html' && MM.role() !== 'mentor' && hd) { hd.querySelector('h1').textContent = 'Become a mentor'; const p = hd.querySelector('p'); if (p) p.textContent = 'Give 2 to 4 hours a month to someone who just took off the uniform. Apply, get verified, and see what answering requests looks like.'; document.title = 'Become a mentor · Military Mentors'; }
  if (here === 'admin.html' && MM.role() !== 'admin') {
    document.querySelectorAll('body > section, body > main, body > header').forEach(e => e.hidden = true);
    const g = document.createElement('main'); g.className = 'band'; g.innerHTML = '<div class="wrap" style="max-width:560px"><h1>Staff only</h1><p>The staff dashboard is for program staff. Sign in with a staff account to see it.</p><a class="btn" href="signin.html">Sign in</a></div>';
    (document.querySelector('footer') || document.body).before(g);
  }
};
MM.realMap = () => [
  [MMREAL.name, [['index.html', 'Home'], ['index.html#how', 'How it works'], [MMREAL.core, MMREAL.coreLabel], ['index.html#faq', 'Questions']]],
  ['Career tools', [['translator.html', 'Job code translator'], ['resume.html', 'Resume check'], ['timeline.html', 'Transition timeline'], ['benefits.html', 'Benefits checklist']]],
  ['Mentors', [['mentor.html', 'Become a mentor'], ['mentor.html', 'Mentor dashboard'], ['workspace.html', 'Messages']]],
  ['Account', [['signup.html', 'Create an account'], ['signin.html', 'Sign in'], ['admin.html', 'Staff sign in'], ['#reset', 'Reset prototype data']]]
];
{
  const nav = document.querySelector('nav.top');
  if (nav && window.MMREAL) MM.realNav(nav);
  else if (nav) {
    nav.querySelectorAll('a[href="mentor.html"]').forEach(a => a.dataset.v = 'mentor');
    const w = document.createElement('label'); w.className = 'role'; w.htmlFor = 'roleSel'; w.textContent = 'Viewing as';
    const s = document.createElement('select'); s.id = 'roleSel';
    s.innerHTML = Object.entries(MM.roles).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
    w.appendChild(s); nav.appendChild(w);
    if (!nav.querySelector('a[href="admin.html"]')) { const a = document.createElement('a'); a.href = 'admin.html'; a.textContent = 'Admin dashboard'; a.dataset.v = 'staff'; if (location.pathname.endsWith('admin.html')) a.setAttribute('aria-current', 'page'); nav.insertBefore(a, w); }
    const here = location.pathname.split('/').pop();
    const menu = (label, items) => {
      const x = document.createElement('details'); x.className = 'xmenu';
      if (items.some(i => i[0] === here)) x.dataset.cur = '1';
      x.innerHTML = `<summary>${label}</summary><ul>` + items.map(([h, t, d]) => `<li><a href="${h}"${h === here ? ' aria-current="page"' : ''}>${t}<small>${d}</small></a></li>`).join('') + '</ul>';
      nav.insertBefore(x, w);
      x.addEventListener('toggle', () => { if (!x.open) return; nav.querySelectorAll('details.xmenu').forEach(o => { if (o !== x) o.open = false; }); const ul = x.querySelector('ul'); if (innerWidth > 600) { const r = x.getBoundingClientRect(); if (r.left + 260 > innerWidth) { ul.style.left = 'auto'; ul.style.right = '0'; } else { ul.style.left = '0'; ul.style.right = 'auto'; } } else ul.style.left = ul.style.right = ''; });
      document.addEventListener('click', e => { if (x.open && !x.contains(e.target)) x.open = false; });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && x.open) { x.open = false; x.querySelector('summary').focus(); } });
    };
    nav.querySelectorAll('a[href="resume.html"]').forEach(a => a.remove());
    menu('Transition tools', [['translator.html', 'Job code translator', 'Military code to civilian jobs'], ['timeline.html', 'Transition timeline', 'Milestones from your separation date'], ['benefits.html', 'Benefits checklist', 'What to file for, and by when'], ['resume.html', 'Resume check', 'Score and fix your resume']]);
    menu('Website extras', [['budget.html', 'Budget', 'What it costs to run the real site'], ['ideas.html', 'Ideas for the site', 'Features we could add next'], ['changelog.html', 'Change log', 'Everything added, and how to remove it'], ['https://claude.ai/artifact/6hW1hCF2N74p28vHfiK5x2', 'Features document', 'Every feature by role, opens on claude.ai'], ['https://claude.ai/artifact/WiMA7ghHsHcJZT1dQQn3Hq', 'Research brief', 'Opens on claude.ai'], ['https://claude.ai/artifact/RHaMdHWBFFYTfoUuYPArtd', 'Matching proposals', 'Opens on claude.ai']]);
    const bar = document.createElement('div'); bar.id = 'vbar'; bar.className = 'vbar'; bar.setAttribute('aria-live', 'polite'); nav.after(bar);
    s.value = MM.role(); document.body.dataset.role = MM.role(); MM.vbar();
    s.onchange = () => MM.setRole(s.value);
  }
}
/* Private location matching (coffee meetups). Only mentors and admins see it; mentees never do. */
MM.cities = { 'San Antonio, TX': [29.42, -98.49], 'Austin, TX': [30.27, -97.74], 'Killeen, TX': [31.12, -97.73], 'Dallas, TX': [32.78, -96.8], 'Houston, TX': [29.76, -95.37], 'El Paso, TX': [31.76, -106.49], 'Arlington, VA': [38.88, -77.1], 'Fredericksburg, VA': [38.3, -77.46], 'Norfolk, VA': [36.85, -76.29], 'Washington, DC': [38.91, -77.04], 'Annapolis, MD': [38.98, -76.49], 'Colorado Springs, CO': [38.83, -104.82], 'Denver, CO': [39.74, -104.99], 'Augusta, GA': [33.47, -81.97], 'Atlanta, GA': [33.75, -84.39], 'Jacksonville, FL': [30.33, -81.66], 'Tampa, FL': [27.95, -82.46], 'Seattle, WA': [47.61, -122.33], 'Tacoma, WA': [47.25, -122.44], 'Dayton, OH': [39.76, -84.19], 'Jacksonville, NC': [34.75, -77.43], 'Fayetteville, NC': [35.05, -78.88], 'Raleigh, NC': [35.78, -78.64], 'Charlotte, NC': [35.23, -80.84], 'San Diego, CA': [32.72, -117.16], 'Oklahoma City, OK': [35.47, -97.52], 'Chicago, IL': [41.88, -87.63], 'Phoenix, AZ': [33.45, -112.07], 'Nashville, TN': [36.16, -86.78], 'Honolulu, HI': [21.31, -157.86] };
MM.mentorCity = { 1: 'San Antonio, TX', 2: 'Arlington, VA', 3: 'Colorado Springs, CO', 4: 'Annapolis, MD', 5: 'Augusta, GA', 6: 'Jacksonville, FL', 7: 'Seattle, WA', 8: 'Fredericksburg, VA', 9: 'Dayton, OH', 10: 'Jacksonville, NC', 11: 'San Diego, CA', 12: 'Killeen, TX', 13: 'Atlanta, GA', 14: 'Oklahoma City, OK', 15: 'Chicago, IL', 16: 'Phoenix, AZ', 17: 'Nashville, TN', 18: 'Colorado Springs, CO' };
MM.coffeeDefault = { 1: [true, 25], 2: [true, 15], 4: [false, 25], 8: [true, 40], 10: [true, 30], 12: [true, 60], 13: [true, 20], 16: [false, 25], 18: [true, 25] };
MM.coffee = () => { const s = MM.load('coffee') || {}; const o = {}; for (const m of MM.allMentors) { const d = MM.coffeeDefault[m.id] || [false, 25]; o[m.id] = { on: s[m.id]?.on ?? d[0], r: s[m.id]?.r ?? d[1] }; } return o; };
MM.miles = (a, b) => { const R = 3959, t = x => x * Math.PI / 180, [la1, lo1] = a, [la2, lo2] = b; const h = Math.sin(t(la2 - la1) / 2) ** 2 + Math.cos(t(la1)) * Math.cos(t(la2)) * Math.sin(t(lo2 - lo1) / 2) ** 2; return Math.round(2 * R * Math.asin(Math.sqrt(h))); };
MM.locPanel = (elId, opts = {}) => {
  const el = document.getElementById(elId); if (!el) return;
  const key = 'loc-' + (opts.key || elId);
  let L = MM.load(key) || { me: opts.mentor || 1, dest: opts.dest || 'San Antonio, TX', on: false, log: [] };
  const cityList = `<datalist id="${elId}-cities">${Object.keys(MM.cities).map(c => `<option value="${c}">`).join('')}</datalist>`;
  el.innerHTML = `<h2>Coffee meetups: private location matching</h2>
  <p>Introduces a mentee to opted-in mentors near where the mentee is moving, for an in-person coffee. It's off unless a mentor or staff member turns it on, and mentees never see this section or the mentors' locations.</p>
  <div class="grid" style="align-items:start;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr))">
  <div class="card" data-v="mentor"><span class="vtag">Mentor</span><h3>Your in-person setting</h3>
    <label for="${elId}-me">Signed in as</label><select id="${elId}-me">${MM.mentors.map(m => `<option value="${m.id}">${MM.esc(m.name)}</option>`).join('')}</select>
    <p class="meta" id="${elId}-city"></p>
    <label style="font-weight:400"><input type="checkbox" id="${elId}-on" style="width:auto;min-height:0"> I'm open to meeting mentees in person near me</label>
    <label for="${elId}-r">How far I'll travel</label><select id="${elId}-r"><option value="15">15 miles</option><option value="25">25 miles</option><option value="40">40 miles</option><option value="60">60 miles</option></select>
    <p class="meta">Only staff see this. They'll ask you before sharing anything with a mentee.</p></div>
  <div class="card" data-v="staff" style="background:var(--sand2)"><span class="vtag">Admin</span><h3>Find mentors near a mentee</h3>
    <label for="${elId}-dest">City the mentee is moving to</label><input id="${elId}-dest" list="${elId}-cities">${cityList}
    <label style="font-weight:400"><input type="checkbox" id="${elId}-allow" style="width:auto;min-height:0"> Turn on location matching for this mentee (they agreed to meet in person)</label>
    <div id="${elId}-res" style="margin-top:10px"></div><div id="${elId}-log" class="log" style="margin-top:10px"></div></div>
  </div>`;
  const $ = s => document.getElementById(elId + '-' + s);
  function draw() {
    const C = MM.coffee(), me = C[L.me];
    $('me').value = L.me; $('city').textContent = 'Your city: ' + MM.mentorCity[L.me];
    $('on').checked = me.on; $('r').value = String(me.r); $('r').disabled = !me.on;
    $('dest').value = L.dest; $('allow').checked = L.on;
    const d = MM.cities[L.dest];
    if (!L.on) $('res').innerHTML = '<p class="meta">Off for this mentee. Turn it on only after the mentee agrees to meet in person.</p>';
    else if (!d) $('res').innerHTML = '<p class="meta">Pick a city from the list.</p>';
    else {
      const near = MM.mentors.map(m => ({ m, c: C[m.id], mi: MM.miles(d, MM.cities[MM.mentorCity[m.id]]) })).filter(x => x.c.on && x.mi <= x.c.r).sort((a, b) => a.mi - b.mi);
      $('res').innerHTML = near.length ? near.map(x => `<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:6px 0"><span><b>${MM.esc(x.m.name)}</b><br><span class="meta">${MM.esc(MM.mentorCity[x.m.id])} · ${x.mi} miles · travels up to ${x.c.r}</span></span><button class="ghost" data-intro="${x.m.id}">Introduce for coffee</button></div>`).join('') : '<p>No opted-in mentors within their travel distance of this city. Offer a video call instead, and note the gap for mentor recruiting.</p>';
    }
    $('log').innerHTML = L.log.map(t => `<div class="good">${MM.esc(t)}</div>`).join('');
    MM.save(key, L);
  }
  const saveC = (f) => { const s = MM.load('coffee') || {}, C = MM.coffee(); s[L.me] = { ...C[L.me], ...f }; MM.save('coffee', s); draw(); };
  $('me').onchange = () => { L.me = +$('me').value; draw(); };
  $('on').onchange = () => saveC({ on: $('on').checked });
  $('r').onchange = () => saveC({ r: +$('r').value });
  $('dest').onchange = () => { L.dest = $('dest').value; draw(); };
  $('allow').onchange = () => { L.on = $('allow').checked; draw(); };
  el.addEventListener('click', e => { const id = e.target.dataset?.intro; if (id) { L.log.unshift(`Introduced ${MM.byId(+id).name} to the mentee for coffee in ${L.dest}. Both got an email and can set a time in their workspace.`); draw(); } });
  draw();
};
/* Separation date shared by the benefits checklist and the timeline. Stored as YYYY-MM-DD in local time. */
MM.ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
MM.parseYmd = s => { const [y, m, d] = (s || '').split('-').map(Number); return y ? new Date(y, m - 1, d) : null; };
MM.today = () => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); };
MM.addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
MM.fmtDate = d => d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
MM.sep = () => { const s = MM.load('sep'); return { date: s?.date || MM.ymd(MM.addDays(MM.today(), 200)), retiring: s?.retiring ?? true, combat: s?.combat ?? false, sample: !s }; };
MM.setSep = v => MM.save('sep', v);

/* Site map in the footer of every page (change log C16). Remove this block to take it out. */
{
  const f = document.querySelector('footer .wrap');
  if (f) {
    const groups = window.MMREAL ? MM.realMap() : [
      ['Demos', [['index.html', 'Home'], ['directory.html', 'A. Directory'], ['assigned.html', 'B. Assigned'], ['cohorts.html', 'C. Cohorts'], ['shortlist.html', 'D. Shortlist']]],
      ['Transition tools', [['translator.html', 'Job code translator'], ['timeline.html', 'Transition timeline'], ['benefits.html', 'Benefits checklist'], ['resume.html', 'Resume check'], ['workspace.html', 'Workspace']]],
      ['For mentors and staff', [['mentor.html', 'Mentor page'], ['admin.html', 'Admin dashboard']]],
      ['Website extras', [['budget.html', 'Budget'], ['ideas.html', 'Ideas for the site'], ['changelog.html', 'Change log']]]
    ];
    const n = document.createElement('nav'); n.className = 'smap'; n.setAttribute('aria-label', 'Site map');
    n.innerHTML = groups.map(([h, l]) => `<div><b>${h}</b><ul>${l.map(([u, t]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul></div>`).join('') +
      '<div><b>Need help now?</b><ul><li><a href="tel:988">Veterans Crisis Line: dial 988, press 1</a></li></ul></div>';
    f.parentNode.insertBefore(n, f);
  }
}
/* Phone menu button (change log C22). Remove this block and the .navtog CSS to show the full nav on phones again. */
{
  const nav = document.querySelector('nav.top'), brand = nav && nav.querySelector('b');
  if (brand) {
    const t = document.createElement('button'); t.type = 'button'; t.className = 'navtog'; t.setAttribute('aria-expanded', 'false'); t.textContent = 'Menu';
    brand.after(t);
    t.onclick = () => { const o = nav.classList.toggle('open'); t.setAttribute('aria-expanded', o); t.textContent = o ? 'Close' : 'Menu'; };
  }
}

/* Site-wide announcement banner set by staff on the admin dashboard (change log C25). */
{
  const vb = document.getElementById('vbar');
  const draw = () => {
    document.getElementById('annc')?.remove();
    const n = MM.adm().ann, r = MM.role();
    if (!n || !vb || MM.load('anndis') === n.id || (n.aud !== 'all' && r !== 'admin' && n.aud !== r)) return;
    const d = document.createElement('div'); d.id = 'annc'; d.className = 'annc'; d.setAttribute('role', 'status');
    d.innerHTML = `<div><b>Announcement${r === 'admin' && n.aud !== 'all' ? ' (to ' + n.aud + 's only)' : ''}:</b> ${MM.esc(n.text)}</div><button type="button" class="sm ghost" aria-label="Dismiss announcement">Dismiss</button>`;
    d.querySelector('button').onclick = () => { MM.save('anndis', n.id); d.remove(); };
    vb.after(d);
  };
  MM.drawAnn = draw; MM.onRole.push(draw); draw();
}
/* Direct messages between program staff and mentors (change log C32). Stored under 'mm-staffmsg', one thread per mentor id.
   Id 99 is "you" on the mentor page. Sample mentors send a short reply so the demo feels live. */
MM.smsg = id => (MM.load('staffmsg') || {})[id] || [];
MM.smsgAdd = (id, from, text) => { const all = MM.load('staffmsg') || {}; (all[id] = all[id] || []).push({ from, text, t: Date.now() }); MM.save('staffmsg', all); };
MM.smsgReplies = ["Thanks for the heads-up. I'll reach out to them this week.", 'Got it. I can take one more mentee if you need me to.', "Understood. I'll log our next meeting on the site.", 'Thanks. Can we talk by phone on Thursday?'];
MM.smsgUI = (elId, id, side, title) => {
  const el = document.getElementById(elId); if (!el) return;
  const who = side === 'staff' ? 'mentor' : 'staff';
  const draw = () => {
    const L = MM.smsg(id);
    el.querySelector('.smlog').innerHTML = L.length ? L.map(m => `<div class="smm ${m.from === side ? 'me' : ''}"><span class="meta">${m.from === 'staff' ? 'Program staff' : (id === 99 ? 'You (mentor)' : MM.esc(MM.byId(id)?.name || 'Mentor'))} · ${new Date(m.t).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</span><div>${MM.esc(m.text)}</div></div>`).join('') : `<p class="meta">No messages yet.</p>`;
    const lg = el.querySelector('.smlog'); lg.scrollTop = lg.scrollHeight;
  };
  el.innerHTML = `${title || ''}<div class="smlog" aria-live="polite"></div><form class="smf row" style="margin-top:8px;flex-wrap:nowrap"><label class="sr" for="${elId}-t">Message</label><input id="${elId}-t" maxlength="500" placeholder="Write a message" autocomplete="off"><button type="submit">Send</button></form>`;
  el.querySelector('form').onsubmit = e => {
    e.preventDefault(); const i = el.querySelector('input'), t = i.value.trim(); if (!t) return;
    MM.smsgAdd(id, side, t); i.value = ''; draw();
    if (side === 'staff' && id !== 99) setTimeout(() => { MM.smsgAdd(id, 'mentor', MM.smsgReplies[MM.smsg(id).length % MM.smsgReplies.length]); draw(); }, 1200);
    if (side === 'mentor') setTimeout(() => { MM.smsgAdd(id, 'staff', 'Thanks for writing. A staff member will answer within 1 business day.'); draw(); }, 1200);
  };
  draw(); return draw;
};

/* Staff boosts (change log C34). Mentor boosts add points in MM.score until their end date; priority mentees go first in mentor inboxes. */
MM.boostOf = id => { const b = (MM.adm().boost || {})[id]; return b && (!b.until || b.until >= MM.ymd(MM.today())) ? b : null; };
MM.prio = id => !!(MM.adm().prio || {})[id];
/* Mentors book time with program staff (change log C35). Staff open 20-minute slots on the admin dashboard; mentors book them on the mentor page. */
MM.sched = () => {
  let S = MM.load('sched');
  if (!S) { S = { slots: [] }; let d = MM.today(), n = 0; while (S.slots.length < 8) { d = MM.addDays(d, 1); if (d.getDay() === 0 || d.getDay() === 6) continue; for (const h of [10, 14]) { const t = new Date(d); t.setHours(h, 0, 0, 0); S.slots.push({ id: 's' + (++n), t: t.getTime(), by: null, topic: '' }); } } MM.save('sched', S); }
  S.slots.sort((a, b) => a.t - b.t); return S;
};
MM.fmtSlot = t => new Date(t).toLocaleString([], { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
MM.schedTopics = ['A mentee I am worried about', 'Ending or changing a match', 'Using the site', 'Training or resources', 'Something else'];
MM.bookUI = elId => {
  const el = document.getElementById(elId); if (!el) return;
  const draw = () => {
    const S = MM.sched(), mine = S.slots.filter(s => s.by === 99 && s.t > Date.now()), open = S.slots.filter(s => !s.by && s.t > Date.now());
    el.innerHTML = (mine.length ? `<h3>Your booked calls</h3><ul class="nlist">${mine.map(s => `<li><b>${MM.fmtSlot(s.t)}</b>, 20 minutes<br><span class="meta">${MM.esc(s.topic)}</span><br><button type="button" class="ghost nbtn" data-cancel="${s.id}" style="margin-top:4px">Cancel</button></li>`).join('')}</ul>` : '') +
      `<h3>Open times</h3>${open.length ? `<label for="${elId}-tp">What is it about?</label>${MM.sel(elId + '-tp', MM.schedTopics)}<div class="row" style="margin-top:10px;gap:8px">${open.map(s => `<button type="button" class="ghost sm" data-book="${s.id}">${MM.fmtSlot(s.t)}</button>`).join('')}</div>` : '<p class="meta">No open times right now. Send staff a message above and they will add some.</p>'}<p class="meta" aria-live="polite" id="${elId}-st"></p>`;
  };
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const S = MM.sched();
    if (b.dataset.book) { const s = S.slots.find(x => x.id === b.dataset.book); s.by = 99; s.topic = document.getElementById(elId + '-tp').value; MM.save('sched', S); MM.smsgAdd(99, 'mentor', `I booked a call for ${MM.fmtSlot(s.t)} about: ${s.topic}.`); draw(); document.getElementById(elId + '-st').textContent = `Booked for ${MM.fmtSlot(s.t)}. Staff will call you at that time.`; MM.onSched && MM.onSched(); }
    if (b.dataset.cancel) { const s = S.slots.find(x => x.id === b.dataset.cancel); MM.smsgAdd(99, 'mentor', `I canceled my call on ${MM.fmtSlot(s.t)}.`); s.by = null; s.topic = ''; MM.save('sched', S); draw(); document.getElementById(elId + '-st').textContent = 'Canceled. The time is open again.'; MM.onSched && MM.onSched(); }
  };
  draw(); return draw;
};
/* Page-view counter for the analytics export (change log C39). Counts views per page and view in this browser only. */
{
  const v = MM.load('views') || { pages: {}, ev: [] }, pg = (location.pathname.split('/').pop() || 'index.html'), r = MM.role();
  const k = v.pages[pg] = v.pages[pg] || { mentee: 0, mentor: 0, admin: 0 }; k[r] = (k[r] || 0) + 1;
  v.ev.push({ t: Date.now(), page: pg, role: r }); v.ev = v.ev.slice(-500); MM.save('views', v);
}
/* Mentee-first calls to action on every page (change log C42): a "Find my mentor" button in the top bar,
   a call-to-action strip above the footer, and a sticky button on phones.
   Role-aware since change log C48: in the Mentor view the same three spots point mentors to their dashboard. */
{
  const pg = location.pathname.split('/').pop() || 'index.html';
  const R = window.MMREAL, core = R ? (MM.acct() ? R.core : 'signup.html') : 'shortlist.html', cpg = R ? R.core : 'shortlist.html';
  const go = e => { e.preventDefault(); if (!R) MM.setRole('mentee'); location.href = core; };
  const nav = document.querySelector('nav.top'), role = nav && nav.querySelector('.role'), f = document.querySelector('footer');
  const draw = () => {
    document.querySelectorAll('.navcta,.ctaband,.stickycta').forEach(x => x.remove());
    if (R && MM.role() === 'admin') return;
    const m = MM.role() === 'mentor';
    const skip = m ? ['mentor.html', 'admin.html', 'signup.html', 'signin.html'].includes(pg) : [cpg, 'mentor.html', 'admin.html', 'signup.html', 'signin.html'].includes(pg);
    if (role && (m ? pg !== 'mentor.html' : pg !== cpg) && !(R && !MM.acct() && pg === 'signup.html')) {
      const a = document.createElement('a'); a.className = 'navcta';
      if (m) { a.href = 'mentor.html'; a.textContent = 'My mentor dashboard'; } else { a.href = core; a.textContent = R && !MM.acct() ? 'Get started' : 'Find my mentor'; a.onclick = go; }
      role.before(a);
    }
    if (f && !skip) {
      const c = document.createElement('section'); c.className = 'band ctaband';
      if (m) {
        c.setAttribute('aria-label', 'Mentor dashboard');
        c.innerHTML = '<div class="wrap row" style="justify-content:space-between;align-items:center"><div><h2 style="margin:0">Someone is waiting for a mentor like you</h2><p style="margin:6px 0 0">Check your requests, reply to messages and plan your next call. It takes a few minutes a week.</p></div><a class="btn" href="mentor.html">Open my mentor dashboard</a></div>';
      } else {
        c.setAttribute('aria-label', 'Find a mentor');
        c.innerHTML = `<div class="wrap row" style="justify-content:space-between;align-items:center"><div><h2 style="margin:0">Ready for a mentor who has been where you are?</h2><p style="margin:6px 0 0">${R ? R.band : 'Free for service members. Answer 5 questions and see your shortlist in about 2 minutes.'}</p></div><a class="btn" href="${core}">${R && !MM.acct() ? 'Get started, free' : 'Find my mentor'}</a></div>`;
        c.querySelector('a').onclick = go;
      }
      f.before(c);
    }
    if (!skip && !document.querySelector('.mbar') && !MM.load('stickyoff')) {
      const s = document.createElement('div'); s.className = 'stickycta';
      s.innerHTML = m ? '<a class="btn" href="mentor.html">Open my mentor dashboard</a><button type="button" class="ghost sm" aria-label="Hide this button">Hide</button>'
        : `<a class="btn" href="${core}">Find my mentor, free</a><button type="button" class="ghost sm" aria-label="Hide this button">Hide</button>`;
      if (!m) s.querySelector('a').onclick = go;
      s.querySelector('button').onclick = () => { MM.save('stickyoff', 1); s.remove(); };
      document.body.appendChild(s);
    }
  };
  draw(); MM.onRole.push(draw);
}
