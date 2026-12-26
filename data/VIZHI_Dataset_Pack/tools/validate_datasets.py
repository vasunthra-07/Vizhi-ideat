"""Checks integrity, independent recursive simulation logic, hand-authored fixtures and source hashes."""
from pathlib import Path
import json,csv,hashlib,collections
root=Path(__file__).resolve().parents[1]; T=root/'TwinBench';C=root/'ContinuityBench';I=root/'InsuranceCorpus'
def jl(p):return [json.loads(x) for x in p.read_text(encoding='utf-8').splitlines() if x.strip()]
def jc(p):return json.loads(p.read_text(encoding='utf-8'))
def cr(p):
 with p.open(encoding='utf-8',newline='') as f:return list(csv.DictReader(f))
def unique(rows,key):
 vals=[r[key] for r in rows];assert len(vals)==len(set(vals)),key
def simulate(tasks,grants,obligations,h):
 byid={t['task_id']:t for t in tasks};g={(x['task_id'],x['successor_id']) for x in grants if x['status']=='approved'}
 done={};visiting=set()
 def assess(id):
  if id in done:return done[id]
  assert id not in visiting,'cycle'
  visiting.add(id);t=byid[id]
  if int(t['due_in_days'])>h:s='not_due'
  elif t.get('depends_on_task_id') and assess(t['depends_on_task_id'])!='transferable':s='blocked_dependency'
  elif (id,t.get('backup_successor_id')) not in g:s='blocked_authority'
  elif t['documentation_status']!='approved':s='blocked_knowledge'
  elif t['backup_training']!='ready':s='blocked_training'
  else:s='transferable'
  visiting.remove(id);done[id]=s;return s
 for id in byid:assess(id)
 amt=sum(int(x['amount_due_inr']) for x in obligations if done[x['task_id']].startswith('blocked'))
 return done,amt
twins=jl(T/'digital_twins.jsonl'); byp={d['profile']['person_id']:d for d in twins}
assert len(byp)==100
for name,key in [('person_profiles.csv','person_id'),('family_members.csv','family_id'),('successor_profiles.csv','successor_id'),('responsibilities.csv','task_id'),('financial_obligations.csv','obligation_id'),('access_grants.csv','grant_id')]:
 rs=cr(T/name);unique(rs,key);assert all(x['person_id'] in byp for x in rs)
for p,d in byp.items():
 ts={t['task_id']:t for t in d['responsibilities']};ss={s['successor_id']:s for s in d['successors']};ops={o['obligation_id']:o for o in d['financial_obligations']};pr={x['procedure_id'] for x in d['approved_or_stale_procedures']}
 assert len(ts)==12 and len(ops)==5
 for t in ts.values():
  assert not t['depends_on_task_id'] or (t['depends_on_task_id'] in ts and ts[t['depends_on_task_id']]['due_in_days']<=t['due_in_days'])
  assert not t['backup_successor_id'] or t['backup_successor_id'] in ss
  assert not t['financial_obligation_id'] or t['financial_obligation_id'] in ops
  assert not t['procedure_id'] or t['procedure_id'] in pr
 for g in d['access_grants']:
  assert g['task_id'] in ts and g['successor_id'] in ss
  if g['status']=='approved':assert ss[g['successor_id']]['identity_status']=='verified'
 nodes={n['id'] for n in d['dependency_graph']['nodes']}
 for e in d['dependency_graph']['edges']:assert e['source'] in nodes and e['target'] in nodes
sc=jl(C/'absence_scenarios.jsonl');labels=jl(C/'expected_outcomes.jsonl');flows=jl(C/'recovery_workflows.jsonl')
unique(sc,'scenario_id');unique(labels,'scenario_id');unique(flows,'scenario_id')
out={x['scenario_id']:x for x in labels};wf={x['scenario_id']:x for x in flows}
assert set(out)==set(wf)=={x['scenario_id'] for x in sc}
for s in sc:
 d=byp[s['person_id']]; h=s['horizon_days']; z=out[s['scenario_id']]
 state,amt=simulate(d['responsibilities'],d['access_grants'],d['financial_obligations'],h)
 assert state==z['task_statuses'] and amt==z['blocked_scheduled_amount_inr']
 ctr=collections.Counter(state.values());n=len(state)-ctr['not_due'];b=n-ctr['transferable']
 assert (n,b,ctr['transferable'],ctr['not_due'])==(z['due_tasks'],z['blocked_tasks'],z['transferable_tasks'],z['not_due_tasks'])
 assert z['readiness_percent']==(round(100*ctr['transferable']/n,1) if n else None)
 assert s['split']==d['profile']['split']
 assert {a['task_id'] for a in wf[s['scenario_id']]['recommended_actions']}=={id for id,v in state.items() if v.startswith('blocked')}
 assert all(a['requires_human_approval'] and not a['external_action_allowed'] for a in wf[s['scenario_id']]['recommended_actions'])
gold=jl(C/'golden_cases.jsonl')
for q in gold:
 state,amt=simulate(q['tasks'],q['grants'],q['obligations'],q['horizon_days'])
 assert state==q['expected_task_statuses'] and amt==q['expected_blocked_amount_inr'],q['case_id']
auth=jl(C/'authorization_cases.jsonl')
for q in auth:
 ok=q['event_type'] in ('death','incapacity') and q['requested_action']=='read_instruction' and all(q[k] for k in ['event_verified','independent_reviewer_approved','identity_verified','legal_authority_confirmed','task_grant_active'])
 assert q['expected_access']==('allow_read_only' if ok else 'deny'),q['case_id']
sources=jc(I/'source_manifest.json'); n=0
for s in sources:
 if s['status']=='downloaded':
  p=I/s['file'];data=p.read_bytes();assert len(data)==s['bytes'] and hashlib.sha256(data).hexdigest()==s['sha256'];n+=1
  if p.suffix=='.pdf':assert data.startswith(b'%PDF-')
rag=jl(I/'rag_reference_notes.jsonl')
sourceids={s['source_id'] for s in sources}
for r in rag:assert r['source_id'] in sourceids and r['source_url']
result={'validation':'PASS','profiles':len(twins),'scenarios_checked':len(sc),'hand_authored_simulation_cases_checked':len(gold),'authorization_cases_checked':len(auth),'source_download_hashes_verified':n,'source_links_in_rag_notes':len(rag),'warning':'Checks validate fixture consistency, not clinical/legal/actuarial accuracy or product performance.'}
print(json.dumps(result,indent=2));(root/'validation_report.json').write_text(json.dumps(result,indent=2)+'\n')
