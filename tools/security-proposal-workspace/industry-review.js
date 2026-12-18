/* Project 004. These are selected prompts for planning. They do not decide
   whether a law applies, score compliance or create audit evidence. */
(() => {
  'use strict';
  const sources = {
    core: ['NIST CSF', '2.0', 'https://doi.org/10.6028/NIST.CSWP.29', 'The NIST Cybersecurity Framework organizes security work into Govern, Identify, Protect, Detect, Respond and Recover. These questions sample all six functions.'],
    hipaa: ['HIPAA Security Rule', '45 CFR Part 164', 'https://www.hhs.gov/hipaa/for-professionals/security/laws-regulations/index.html', 'You indicated a covered role handling electronic protected health information in the US.'],
    ftc: ['FTC Safeguards Rule', '16 CFR Part 314', 'https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know', 'You indicated a US financial activity under FTC jurisdiction.'],
    pci: ['PCI DSS', '4.0.1', 'https://www.pcisecuritystandards.org/faqs/does-pci-dss-apply-to-merchants-who-outsource-all-payment-processing-operations-and-never-store-process-or-transmit-cardholder-data/', 'The Payment Card Industry Data Security Standard is relevant because you accept cards. Confirm your validation duties with your payment provider or acquiring bank.'],
    ssdf: ['NIST SSDF', '1.1', 'https://doi.org/10.6028/NIST.SP.800-218', 'The NIST Secure Software Development Framework is relevant because you distribute software to customers.']
  };
  const areas = {
    hipaa: ['Do you handle electronic patient information as a US health plan, covered provider, clearinghouse or their business associate?', 'Check your HIPAA role', 'Confirm your role and data flows with your privacy lead before applying the Security Rule.'],
    ftc: ['Do you provide financial services under the US FTC Safeguards Rule, such as tax preparation or certain nonbank lending?', 'Confirm your financial regulator', 'Ask your compliance lead which regulator covers your services and what customer information you hold.'],
    pci: ['Do you accept card payments, even through another company?', 'Trace your payment process', 'Ask your acquiring bank or payment provider which card payment responsibilities you retain.'],
    ssdf: ['Do you build and distribute software to customers?', 'Check who distributes software', 'Confirm with engineering whether you publish software for customers to install.']
  };
  function check(id, group, ref, domain, priority, prompt, action, proof) {
    return {id, group, ref, domain, priority, prompt, action, proof};
  }
  const sectors = {
    health: ['Healthcare', 'hipaa', check('patient','core','PR.AA-05','Protect','high',
      'Do you check that staff can only open the patient records their roles require?',
      'Review who can open patient records', 'Compare the access list with current clinical roles and record any corrections.')],
    money: ['Financial services', 'ftc', check('accounts','core','PR.AA-05','Protect','high',
      'Are permissions to initiate and approve payments kept separate?',
      'Separate payment initiation from approval', 'Check the permissions report and test with two fictional users.')],
    shop: ['Retail and hospitality', 'pci', check('till','core','ID.AM-01','Identify','medium',
      'Can you account for every checkout device in use?',
      'Inventory checkout devices', 'Reconcile checkout locations and device identifiers against the inventory.')],
    software: ['Software and technology', 'ssdf', check('publish','core','PR.AA-05','Protect','high',
      'Is access to publish production changes limited to approved roles?',
      'Restrict who can publish changes', 'Compare release permissions with authorized roles and remove stale access.')],
    learning: ['Education', 'hipaa', check('term','core','PR.AA-05','Protect','high',
      'Do you remove access to student records when staff change roles or leave?',
      'Review access to student records', 'Check a recent role change against the access removal log.')],
    factory: ['Manufacturing', 'ssdf', check('plant','core','ID.AM-01','Identify','high',
      'Do you have a current inventory of devices connected to the production floor?',
      'Inventory production equipment', 'Compare the asset register with a walkthrough approved by operations.')],
    service: ['Professional services', 'ftc', check('client','core','PR.AA-05','Protect','high',
      'Do you remove client folder access when an engagement ends?',
      'Remove access after each engagement', 'Review permissions for a closed engagement and document the changes.')],
    other: ['Other industry', 'pci', check('vendor','core','GV.SC-04','Govern','medium',
      'Have you listed which suppliers are most critical to keeping your services running?',
      'Identify critical suppliers', 'Review the supplier list with service owners and record critical dependencies.')]
  };
  const base = [
    check('lead','core','GV.RR-02','Govern','medium','Does someone have clear responsibility for security decisions?',
      'Assign responsibility for security', 'Record who makes decisions and who covers absences.'),
    check('apps','core','ID.AM-02','Identify','medium','Do you keep an up to date list of the applications and services you use?',
      'Inventory your applications and services', 'Compare the list with active subscriptions and document missing services.'),
    check('mfa','core','PR.AA-03','Protect','high','Do all administrators need a second factor to sign in?',
      'Require a second factor for administrators', 'Review the sign in policy and test an administrator login with a test account.'),
    check('sharing','core','PR.DS-02','Protect','high','Have you tested how sensitive information is protected when sent to someone outside your organization?',
      'Test protection for outgoing information', 'Use fictional content and approved test accounts to compare a sensitive message with an ordinary one. Record detection and actual delivery separately.'),
    check('monitor','core','DE.CM-09','Detect','medium','Do you monitor computers or applications for unusual activity?',
      'Monitor for unusual activity', 'Use a safe test alert to show where an event appears and who receives it.'),
    check('triage','core','RS.MA-02','Respond','high','Does someone check incident reports to confirm what happened and how urgent it is?',
      'Set up incident triage', 'Run a fictional incident and document who reviewed it and how they decided urgency.'),
    check('restore','core','PR.DS-11','Protect','high','Have you successfully restored important data in a test?',
      'Test a restore of important data', 'Record the restore date, the test result and whether the recovered files opened.'),
    check('integrity','core','RC.RP-03','Recover','high','Do you verify that a backup is intact and safe before using it for recovery?',
      'Verify backups before recovery', 'Keep the integrity check and safety review from before the restore. A successful restore alone is insufficient.')
  ];
  const extra = [
    check('audit','hipaa','§ 164.312(b)','Audit controls','high','Can you record and examine who accessed electronic patient information?',
      'Set up and test patient access logs', 'Enable access logging in a test system. Open a fictional patient record and confirm that the log shows who opened it and when.'),
    check('risk','hipaa','§ 164.308(a)(1)(ii)(A)','Risk analysis','high','Have you assessed risks to electronic patient information across all systems that handle it?',
      'Assess risks to electronic patient information', 'Review a dated risk analysis covering where information is stored, used and sent.'),
    check('qualified','ftc','§ 314.4(a)','Oversight','high','Is a qualified individual responsible for overseeing the information security program?',
      'Designate a qualified individual', 'Check the written assignment, responsibilities and reporting line.'),
    check('program','ftc','§ 314.3(a)','Security program','high','Do you maintain a written security program for customer information?',
      'Document the customer information security program', 'Review the written administrative, technical and physical safeguards with the designated lead.'),
    check('cvv','pci','3.3.1','Payment data','high','Have you confirmed that card security codes are never kept after payment authorization?',
      'Check for retained card security codes', 'Review payment settings and provider documentation. If codes are retained, stop retention and involve your payment security lead. Never collect codes as evidence.'),
    check('channels','pci','12.5.2','Payment scope','medium','Have you documented how card payments flow and which systems are involved?',
      'Map your card payment channels', 'Trace one fictional transaction per channel, including outsourced payment steps, with your provider.'),
    check('release','ssdf','PS.2.1','Release integrity','high','Can customers verify that the software they download is authentic and unchanged?',
      'Provide a way to verify each release', 'Verify a test download with the published signature or integrity information.'),
    check('report','ssdf','RV.1.3','Vulnerability reports','medium','Have you published a way to report software vulnerabilities and a policy for responding?',
      'Publish a vulnerability reporting policy', 'Check the policy and trace a fictional report to its assigned reviewer.')
  ];
  const values = {yes:'Yes', part:'Partly', no:'No', unsure:'Not sure',na:'Does not apply'};
  const entries = Object.entries;
  function blank() { return {sector:'', scope:{}, answers:{}, page:0}; }
  function active(state) {
    const sector = sectors[state.sector];
    const order = Object.keys(areas).sort((a,b) => Number(b === sector[1]) - Number(a === sector[1]));
    const groups = order.filter(key => state.scope[key] === 'yes');
    const checks = [sector[2], ...groups.flatMap(key => extra.filter(item => item.group === key)), ...base];
    return {order, groups, checks};
  }
  function clinic() {
    const state = {sector:'health',scope:{hipaa:'yes',pci:'yes',ftc:'no',ssdf:'no'},answers:{},page:0};
    const {checks} = active(state);
    for (const q of checks) state.answers[q.id] = 'yes';
    Object.assign(state.answers, {audit:'no',sharing:'part',channels:'unsure'});
    state.page = 1 + Math.ceil(checks.length / 5);
    return state;
  }
  function evaluate(state) {
    const {order,groups,checks} = active(state);
    const answered = checks.map(q => ({...q, answer:state.answers[q.id]}));
    const items = answered.filter(q => q.answer !== 'na');
    const missing = items.filter(q => q.answer === 'no' || q.answer === 'part')
      .sort((a,b) => Number(b.priority === 'high') - Number(a.priority === 'high') ||
        Number(b.answer === 'no') - Number(a.answer === 'no'));
    const unknown = items.filter(q => q.answer === 'unsure');
    const scope = order.filter(key => state.scope[key] === 'unsure');
    return {groups:['core', ...groups], items, missing, unknown, scope,skipped:answered.filter(q => q.answer === 'na')};
  }
  const name = key => sources[key][0] + (['core','ssdf','pci'].includes(key) ? ' ' + sources[key][1] : '');
  function workspace(rows, sample) {
    const now = new Date();
    const date = new Date(now.getTime() - now.getTimezoneOffset()*60000).toISOString().slice(0,10);
    const data = {requirements:[],controls:[],evidence:[]};
    const action_plan = rows.map((q, requirement_index) => {
      const suffix = String(requirement_index + 1).padStart(3,'0');
      const [framework,framework_version,source_url] = sources[q.group];
      const control_id = 'SAFE-' + suffix;
      const priority = q.priority;
      const unsure = q.answer === 'unsure';
      data.requirements.push({requirement_id:'GAP-' + suffix,domain:q.domain,priority,
        requirement:q.prompt,control_ids:control_id,coverage_review:'pending',reviewer:'',reviewed_on:'',
        framework,framework_version,source_ref:q.ref,source_url});
      data.controls.push({control_id,title:q.action,status:unsure?'unknown':q.answer==='part'?'partial':'not_implemented',
        owner:'',target_date:'',evidence_ids:'',statement:(sample?'Fictional clinic. ':'') +
          'Self assessment response was “' + values[q.answer] + '”. Evidence review is pending.'});
      return {requirement_index,action_id:'ACT-' + suffix,title:unsure?'Verify first. ' + q.prompt:q.action,
        verification_criteria:q.proof,priority,owner:'',due_date:''};
    });
    return {format:'security-proposal-workspace',version:1,as_of:date,max_age_days:180,data,action_plan};
  }
  const disclaimer = 'This US focused review covers selected practices. It cannot determine legal obligations or certify compliance.';
  const ranking = 'High priority comes first. Within each priority, No comes before Partly. Ties follow question order, starting with your industry. These priorities are suggestions.';
  const exercise = 'For Microsoft 365, try a Purview data loss prevention rule in simulation with a fictional marker. Compare a matching message with a clean one. A simulated match shows detection only.';
  function report(state, sample) {
    const {groups,items,missing,unknown,scope,skipped} = evaluate(state);
    const lines = ['Project 004  /  Security gap review',sectors[state.sector][0],sample?'Fictional clinic':'Self assessment',disclaimer,'',
      'SCOPE', ...entries(areas).map(([key, [prompt]]) => prompt + '  ' + values[state.scope[key]]),
      ...skipped.map(q => 'Excluded as inapplicable. ' + q.prompt), '', 'WHAT TO FIX FIRST', ranking];
    if (!missing.length) lines.push('No gaps reported in the answered checks. Review the evidence before relying on these answers.');
    function item(q) {
      lines.push('', name(q.group) + '  /  ' + q.ref + '  /  ' + q.domain,
        q.prompt + '  ' + values[q.answer], (q.answer === 'unsure' ? 'Verify' : q.priority.toUpperCase()) + '  /  ' + q.action, q.proof);
      if (q.id === 'sharing') lines.push(exercise);
    }
    missing.forEach(item);
    lines.push('', 'WHAT TO VERIFY');
    for (const key of scope) lines.push(areas[key][1], areas[key][2]);
    unknown.forEach(item);
    if (!unknown.length && !scope.length) lines.push('No uncertain answers.');
    lines.push('', 'REPORTED IN PLACE');
    for (const q of items.filter(q => q.answer === 'yes')) lines.push(name(q.group) + '  /  ' + q.ref, q.prompt + '  Yes', q.proof);
    lines.push('', 'GUIDANCE');
    for (const key of [...groups,...scope]) lines.push(name(key), sources[key][2]);
    return lines.join(String.fromCharCode(10));
  }
  function mount(root, host = {}) {
    if (!root) return;
    let state = blank(), saved = null;
    const el = (parent, tag, text, cls) => {
      const item = document.createElement(tag);
      if (text) item.textContent = text;
      if (cls) item.className = cls;
      parent.append(item);
      return item;
    };
    function button(parent,label,handler,cls = '') {
      const b = el(parent,'button',label,'cursor-interaction ' + cls);
      b.type = 'button';
      b.addEventListener('click', handler);
      return b;
    }
    function controls(parent) {return el(parent,'div','','ir-controls');}
    function kicker(parent,text) {return el(parent,'p',text,'ir-kicker');}
    function small(parent,text) {return el(parent,'p',text,'ir-small');}
    function source(parent,key) {
      if (!host.download) return;
      if (window.top !== window.self) {
        small(parent,'Guidance for reference · ' + sources[key][2]);
        return;
      }
      const a = el(parent,'a','Read the guidance ↗','cursor-interaction');
      a.href = sources[key][2];
      a.target = '_blank';
      a.rel = 'noreferrer noopener';
    }
    function go(page) {
      state.page = page;
      draw(true);
    }
    function choices(panel,rows,target,isScope,next) {
      const section = el(panel,'div','','ir-question-list');
      const options = isScope ? ['yes','no','unsure'] : ['yes','part','no','unsure'];
      const missing = () => rows.filter(q => !target[q.id]);
      const live = el(panel,'p','','ir-progress');
      live.setAttribute('aria-live','polite');
      function update() {
        const left = missing().length;
        live.textContent = left ? left + (left === 1 ? ' answer left' : ' answers left') : 'All questions answered';
      }
      rows.forEach(q => {
        const line = el(section,'div','','ir-line');
        const text = el(line,'div');
        if (!isScope) kicker(text,q.domain + '  /  ' + name(q.group));
        const prompt = el(text,'p',q.prompt,'ir-prompt');
        prompt.id = 'ir-label-' + q.id;
        const buttons = el(line,'div','','ir-options');
        buttons.setAttribute('role','group');
        buttons.setAttribute('aria-labelledby',prompt.id);
        buttons.dataset.question = q.id;
        const sectorQuestion = q.id === sectors[state.sector][2].id;
        if (sectorQuestion) line.classList.add('ir-sector');
        for (const v of sectorQuestion ? [...options,'na'] : options) {
          const b = button(buttons,values[v],() => {
            target[q.id] = v;
            for (const child of buttons.children) child.setAttribute('aria-pressed',String(child === b));
            line.classList.remove('ir-missing');
            update();
          });
          b.setAttribute('aria-pressed',String(target[q.id] === v));
          b.dataset.value = v;
        }
      });
      update();
      const nav = controls(panel);
      if (state.page) button(nav,'Back',() => go(state.page-1));
      button(nav,next,() => {
        const first = missing()[0];
        if (first) {
          const group = section.querySelector('[data-question="' + first.id + '"]');
          group.parentElement.classList.add('ir-missing');
          live.textContent = 'Choose an answer for each question. You can select Not sure.';
          group.firstElementChild.focus();
          return;
        }
        go(state.page + 1);
      },'ir-primary');
      return nav;
    }
    function setup(panel) {
      const label = el(panel,'label','Industry','ir-label');
      const select = el(label,'select','','cursor-interaction');
      for (const [value,[title]] of [['',['Choose your industry']], ...entries(sectors)]) {
        const option = el(select,'option',title);
        option.value = value;
        option.selected = state.sector === value;
      }
      const body = el(panel,'div');
      function fill() {
        body.replaceChildren();
        if (state.sector) {
          const {order} = active(state);
          small(body,'Which activities apply? Choose Not sure if you need to confirm your role.');
          choices(body,order.map(key => ({id:key,prompt:areas[key][0]})),state.scope,true,'Review practices');
        } else {
          small(body,'You’ll get a starting framework, a list of gaps and the evidence to check next.');
        }
        if (!saved) button(body,'See a clinic example →',() => {
          saved = state;
          state = clinic();
          draw(true);
        },'ir-text');
      }
      select.addEventListener('change', () => { state.sector = select.value; fill(); });
      fill();
    }
    function one(parent,q,verify) {
      const row = el(parent,'article','','ir-item');
      const caption = verify?'Verify':q.priority + ' priority';
      kicker(row,caption + '  /  ' + name(q.group) + '  /  ' + q.ref);
      el(row,'h3',verify?q.prompt:q.action);
      if (!verify) small(row,'You answered “' + values[q.answer] + '” to “' + q.prompt + '”');
      el(row,'p',q.proof);
      if (q.id === 'sharing') small(row,exercise);
    }
    function result(panel) {
      const {groups,items,missing,unknown,scope,skipped} = evaluate(state);
      const first = missing[0];
      const verify = unknown.length + scope.length;
      const rows = [...missing,...unknown];
      const headline = el(panel,'div','','ir-highlight');
      if (first) {
        kicker(headline,'Start here  /  ' + name(first.group) + '  /  ' + first.priority + ' priority');
        el(headline,'h3',first.action);
        el(headline,'p','You answered “' + values[first.answer] + '” to “' + first.prompt + '”');
        el(headline,'p',first.proof);
        if (first.id === 'sharing') small(headline,exercise);
      } else if (verify) {
        kicker(headline,'Verify first');
        el(headline,'h3',scope.length?areas[scope[0]][1]:unknown[0].prompt);
        el(headline,'p',scope.length?areas[scope[0]][2]:unknown[0].proof);
        small(headline,'No gaps reported so far. Uncertain answers still need review.');
      } else {
        kicker(headline,'Next step  /  Evidence review');
        el(headline,'h3','No gaps reported in these checks');
        el(headline,'p','Pick a Yes answer below and confirm it with evidence. Start with a record of your most recent restore test.');
      }
      const counts = el(panel,'div','','ir-counts');
      for (const [n,label] of [[missing.length,'Reported gaps'],[verify,'To verify'],[items.length-rows.length,'Reported in place']]) {
        const cell = el(counts,'div');
        el(cell,'strong',String(n));
        el(cell,'span',label);
      }
      if (host.download || (rows.length && host.openPlan)) {
        const actions = controls(panel);
        if (rows.length && host.openPlan) button(actions,'Open action plan',() => host.openPlan(workspace(rows,Boolean(saved))),'ir-primary');
        if (host.download) button(actions,'Download review',() => host.download('security-gap-review.txt',report(state,Boolean(saved)),'text/plain;charset=utf-8'));
        if (rows.length && host.openPlan) small(panel,'The plan opens ' + rows.length + (rows.length===1?' item':' items') + ' for evidence review. Uncertain practices become verification tasks. Scope questions stay in your report.');
      }
      el(panel,'h3','Which guidance fits?','ir-sub');
      if (skipped.length) small(panel,'Excluded as inapplicable · ' + skipped[0].prompt);
      small(panel,'Open a section to see the checks, next steps and evidence for each answer.');
      for (const key of groups) {
        const own = items.filter(q => q.group === key);
        const count = missing.filter(q => q.group === key).length;
        const pending = unknown.filter(q => q.group === key).length;
        const details = el(panel,'details');
        const summary = el(details,'summary','','cursor-interaction');
        el(summary,'span',name(key));
        let label = count + (count===1?' gap':' gaps') + ' in ' + own.length + ' checks';
        if (pending) label += ' · ' + pending + ' to verify';
        el(summary,'span',label,count?'ir-warning':'ir-small');
        small(details,sources[key][3]);
        for (const q of missing.filter(q => q.group === key)) one(details,q,false);
        for (const q of own.filter(q => q.answer === 'yes')) {
          const line = el(details,'div','','ir-item');
          kicker(line,'Reported yes  /  ' + q.ref);
          el(line,'p',q.prompt);
          small(line,q.proof);
        }
        if(pending) small(details,'See What to verify below for uncertain answers.');
        source(details,key);
      }
      const method = el(panel,'details');
      el(method,'summary','How priorities work','cursor-interaction');
      small(method,ranking);
      small(method,'Practices affecting access to sensitive information, recovery or urgent incident handling usually receive high priority. These ratings reflect this review’s judgment, independent of any official rating.');
      if (verify) {
        el(panel,'h3','What to verify','ir-sub');
        small(panel,'These answers need confirmation. They do not count as gaps.');
        for (const key of scope) {
          const row = el(panel,'article','','ir-item');
          kicker(row,'Confirm scope  /  ' + name(key));
          el(row,'h3',areas[key][1]);
          el(row,'p',areas[key][2]);
          source(row,key);
        }
        unknown.forEach(q => one(panel,q,true));
      }
      const nav = controls(panel);
      button(nav,'Edit answers',() => go(1));
      button(nav,'Change industry or activities',() => go(0));
      if (!saved) button(nav,'Start over',() => {
        state = blank();
        draw(true);
      },'ir-text');
    }
    function draw(focus = false) {
      root.replaceChildren();
      const panel = el(root,'div','','ir-panel');
      const profile = state.sector ? active(state) : null;
      const last = profile ? 1 + Math.ceil(profile.checks.length/5) : 1;
      const done = state.page === last;
      const heading = el(panel,'div','','ir-heading');
      const trail = saved ? 'Fictional clinic' : 'Project 004';
      const step = !state.page ? '01  /  Profile' : done ? '03  /  Findings' : '02  /  Practices';
      kicker(heading,trail + '    ·    ' + step);
      const title = el(heading,'h2',!state.page ? 'Where are your security gaps?' :
        done ? sectors[state.sector][0] + ' review' : 'What do you have in place?');
      if (saved) button(heading,'Return to your review',() => { state = saved; saved = null; draw(true); },'ir-text');
      if (!state.page) {
        el(heading,'p','Choose your industry and tell us what you do. No names, files or account details needed.');
        setup(panel);
      } else if (!done) {
        const start = (state.page - 1)*5;
        const rows = profile.checks.slice(start,start + 5);
        small(heading,sectors[state.sector][0] + '  ·  Questions ' + (start+1) + ' to ' + (start + rows.length) + ' of ' + profile.checks.length + '. Choose Partly for incomplete work.');
        choices(panel,rows,state.answers,false,state.page === last-1?'Show my findings':'Continue');
      } else result(panel);
      small(panel,disclaimer + (host.download?' Answers stay in this tab until you download a copy or leave.':'')).classList.add('ir-note');
      if (focus && host.openPlan) {
        title.tabIndex = -1;
        title.focus({preventScroll:true});
        title.scrollIntoView({block:'center',behavior:'instant'});
      }
    }
    draw();
  }
  window.IndustryReview = {mount};
})();
