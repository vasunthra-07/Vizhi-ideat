"""Reproducible fictional VIZHI dataset. Python 3.10+, standard library only."""
from pathlib import Path
from datetime import date,timedelta
import csv, json, random, collections
ROOT=Path(__file__).resolve().parents[1]
T=ROOT/'TwinBench'; C=ROOT/'ContinuityBench'; T.mkdir(exist_ok=True); C.mkdir(exist_ok=True)
rng=random.Random(2718)
ASOF=date(2026,12,23)
def save_json(p,x):p.write_text(json.dumps(x,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
def save_jsonl(p,x):
 with p.open('w',encoding='utf-8') as f:
  for r in x:f.write(json.dumps(r,ensure_ascii=False)+'\n')
def save_csv(p,rows):
 with p.open('w',newline='',encoding='utf-8') as f:
  w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
first=['Arun','Kavya','Meera','Ravi','Divya','Priya','Vikram','Nila','Kiran','Ananya','Sanjay','Asha','Rahul','Lakshmi','Aditya','Ishaan','Rekha','Maya','Suresh','Neha']
last=['Kumar','Raman','Sharma','Patel','Iyer','Rao','Menon','Das','Nair','Singh']
cities=['Chennai','Bengaluru','Hyderabad','Pune','Kochi','Madurai','Coimbatore','Mumbai','Delhi','Kolkata']
roles=['family_business_owner','freelancer','household_manager','shop_owner','consultant','msme_founder','salaried_professional','nonprofit_coordinator']
# 12 tasks for all profiles, some business roles use household equivalents.
templates=[
 ('BANK_RECORDS','Locate account summary','financial','high',1,None,0,'inventory','Retrieve the approved account overview; confirm the record date and contact the authorized account holder.'),
 ('HOUSE_BILLS','Review household bills','financial','high',5,'BANK_RECORDS',4500,'bills','Read the bill ledger and prepare a list of due amounts for the authorized payer.'),
 ('INSURANCE','Review insurance file','insurance','high',3,None,0,'policy','Locate the synthetic policy schedule and identify the insurer contact and missing evidence.'),
 ('LOAN','Review loan installment','financial','high',12,'BANK_RECORDS',18000,'loan','Consult the installment schedule; ask the authorized financial representative to approve any payment.'),
 ('CONTACTS','Notify approved contacts','personal','high',2,None,0,'contacts','Use the approved contact list; disclose only the minimum authorized information.'),
 ('CALENDAR','Review commitments','operational','medium',4,None,0,'calendar','Check the documented calendar and identify upcoming appointments.'),
 ('INCOME','Review income records','financial','medium',8,'BANK_RECORDS',0,'income','Reconcile the recorded receivables and contact the appointed reviewer.'),
 ('PAYROLL','Prepare payroll / household support review','operational','high',15,'BANK_RECORDS',28000,'payroll','Review the list of scheduled support or payroll obligations; no payment without authorization.'),
 ('VENDOR','Review supplier / service obligations','operational','high',21,'CONTACTS',16000,'vendor','Review service commitments and ask the designated successor to confirm status.'),
 ('COMPLIANCE','Prepare compliance / annual admin documents','operational','medium',30,'CALENDAR',0,'admin','Collect relevant records and ask the appointed professional to confirm the filing requirements.'),
 ('RENEWAL','Review upcoming renewal','insurance','medium',45,'INSURANCE',12000,'renewal','Check the policy or contract schedule and confirm renewal terms with the issuer.'),
 ('HANDOVER','Prepare handover summary','continuity','low',75,'CONTACTS',0,'handover','Summarize unresolved obligations and record the authorized reviewer decisions.')]
profiles=[];families=[];successors=[];tasks=[];obligations=[];policies=[];procedures=[];grants=[];decisions=[];graphs=[];interviews=[];twins=[];scenarios=[];labels=[];workflows=[]
def oracle(ts,gs,h):
 result={}; bycode={t['task_code']:t for t in ts}
 allow={(g['task_id'],g['successor_id']) for g in gs if g['status']=='approved'}
 for t in ts:
  if t['due_in_days']>h: state='not_due'
  elif t['depends_on_task_id'] and result[t['depends_on_task_id']]!='transferable':state='blocked_dependency'
  elif not t['backup_successor_id'] or (t['task_id'],t['backup_successor_id']) not in allow:state='blocked_authority'
  elif t['documentation_status']!='approved':state='blocked_knowledge'
  elif t['backup_training']!='ready':state='blocked_training'
  else:state='transferable'
  result[t['task_id']]=state
 return result
for i in range(100):
 pid=f'P{i+1:03d}'; role=roles[i%len(roles)]; city=cities[i%len(cities)]
 profile=dict(person_id=pid,display_name=f'{first[i%len(first)]} {last[(i//len(first)+i)%len(last)]}',age=rng.randint(26,64),city=city,country='India',role=role,household_dependents=rng.randint(0,4),as_of_date=ASOF.isoformat(),data_origin='synthetic',split='development' if i<70 else 'validation' if i<85 else 'test')
 profiles.append(profile)
 ss=[]
 for j,(rel,cap) in enumerate([('trusted_family_member','household_finance'),('appointed_colleague','operations'),('professional_adviser','insurance_and_admin')],1):
  sid=f'{pid}-S{j}'; s=dict(successor_id=sid,person_id=pid,display_name=f'Synthetic successor {i+1}-{j}',relationship=rel,capability=cap,identity_status='verified' if rng.random()>.1 else 'pending',synthetic=True)
  ss.append(s);successors.append(s)
 ff=[]
 for j in range(profile['household_dependents']):
  f=dict(family_id=f'{pid}-F{j+1}',person_id=pid,relationship='dependent_family_member',display_name=f'Dependent {j+1}',synthetic=True);ff.append(f);families.append(f)
 policy=dict(policy_id=f'{pid}-POL1',person_id=pid,issuer='Fictional VIZHI Demo Insurer (NOT real)',product_type='illustrative_term_life',currency='INR',sum_assured_inr=rng.choice([1000000,2500000,5000000,7500000,10000000]),monthly_premium_inr=rng.choice([900,1500,2400,3200]),status=rng.choice(['in_force','in_force','status_unconfirmed']),beneficiary_reference=ss[0]['successor_id'],covered_event_demo='death_only_subject_to_review',synthetic=True)
 policies.append(policy)
 local_tasks=[]; local_g=[]; local_o=[]; local_d=[]; local_proc=[]
 for k,(code,title,cat,prio,due,dep,base,topic,instruction) in enumerate(templates,1):
  taskid=f'{pid}-T{k:02d}'; due=max(1,due+rng.randint(-1,2)) if not dep else due+rng.randint(0,2)
  # guarantee dependencies fall due before dependent tasks.
  depid=f'{pid}-T{[a[0] for a in templates].index(dep)+1:02d}' if dep else ''
  if depid:due=max(due,next(t['due_in_days'] for t in local_tasks if t['task_id']==depid)+1)
  candidate=ss[0] if cat in ('financial','personal') else ss[2] if cat=='insurance' or code=='COMPLIANCE' else ss[1]
  backup=candidate['successor_id'] if rng.random()>.24 else ''
  docstatus=rng.choices(['approved','missing','stale'],[.68,.2,.12])[0]
  training=rng.choices(['ready','untrained'],[.82,.18])[0] if backup else 'untrained'
  obligation_id=f'{pid}-O{k:02d}' if base else ''
  tid=dict(task_id=taskid,person_id=pid,task_code=code,title=title,category=cat,priority=prio,due_in_days=due,due_date=(ASOF+timedelta(days=due)).isoformat(),depends_on_task_id=depid,documentation_status=docstatus,procedure_id=f'{pid}-PR{k:02d}' if docstatus!='missing' else '',backup_successor_id=backup,backup_training=training,financial_obligation_id=obligation_id,classification='restricted',synthetic=True)
  tasks.append(tid);local_tasks.append(tid)
  if backup:
   g=dict(grant_id=f'{pid}-G{k:02d}',person_id=pid,task_id=taskid,successor_id=backup,scope='read_instruction_and_prepare_only',status='approved' if candidate['identity_status']=='verified' and rng.random()>.12 else 'pending',synthetic=True)
   grants.append(g);local_g.append(g)
  if base:
   o=dict(obligation_id=obligation_id,person_id=pid,task_id=taskid,description=title,amount_due_inr=round(base*rng.uniform(.6,2.0)/100)*100,currency='INR',due_in_days=due,due_date=tid['due_date'],frequency='one_scheduled_occurrence_in_demo',synthetic=True);obligations.append(o);local_o.append(o)
  if docstatus!='missing':
   proc=dict(procedure_id=tid['procedure_id'],person_id=pid,task_id=taskid,title=title,instruction=instruction,source_type='fictional_owner_interview',approved=(docstatus=='approved'),last_reviewed=(ASOF-timedelta(days=15 if docstatus=='approved' else 400)).isoformat(),allowed_use='authorized successor read-only guidance',synthetic=True)
   procedures.append(proc);local_proc.append(proc)
  if k%2==0:
   d=dict(decision_id=f'{pid}-D{k:02d}',person_id=pid,task_id=taskid,condition='Task is due and required information is available',approved_instruction='Prepare a review checklist. Request approval from the legally authorized person before any external action.',source_type='synthetic_policyholder_instruction',approved=True,synthetic=True);decisions.append(d);local_d.append(d)
 nodes=[{'id':pid,'type':'person'}]+[{'id':s['successor_id'],'type':'successor'} for s in ss]+[{'id':t['task_id'],'type':'responsibility','label':t['title']} for t in local_tasks]+[{'id':policy['policy_id'],'type':'insurance_policy'}]+[{'id':o['obligation_id'],'type':'financial_obligation'} for o in local_o]+[{'id':f['family_id'],'type':'dependent'} for f in ff]
 edges=[{'source':pid,'target':t['task_id'],'type':'owns_responsibility'} for t in local_tasks]+[{'source':t['task_id'],'target':t['depends_on_task_id'],'type':'requires'} for t in local_tasks if t['depends_on_task_id']]+[{'source':t['task_id'],'target':t['backup_successor_id'],'type':'designated_backup'} for t in local_tasks if t['backup_successor_id']]+[{'source':pid,'target':policy['policy_id'],'type':'policy_reference'}]+[{'source':o['task_id'],'target':o['obligation_id'],'type':'associated_obligation'} for o in local_o]+[{'source':pid,'target':f['family_id'],'type':'supports'} for f in ff]
 graphs.append(dict(person_id=pid,nodes=nodes,edges=edges,synthetic=True))
 interviews.append(dict(person_id=pid,synthetic=True,turns=[{'speaker':'assistant','text':'What responsibilities need continuity if you are unavailable?'},{'speaker':'fictional_owner','text':'; '.join(t['title'] for t in local_tasks[:6])},{'speaker':'assistant','text':'Which processes need a backup or updated documentation?'},{'speaker':'fictional_owner','text':'; '.join(t['title'] for t in local_tasks if not t['backup_successor_id'] or t['documentation_status']!='approved') or 'Review existing backups routinely.'}]))
 twins.append({'profile':profile,'family_members':ff,'successors':ss,'policy':policy,'responsibilities':local_tasks,'financial_obligations':local_o,'approved_or_stale_procedures':local_proc,'access_grants':local_g,'decision_memory':local_d,'dependency_graph':graphs[-1]})
 for h in (7,30,90):
  sid=f'{pid}-A{h:02d}'
  scenarios.append(dict(scenario_id=sid,person_id=pid,horizon_days=h,as_of_date=ASOF.isoformat(),event_type='hypothetical_absence',simulation_only=True,split=profile['split'],currency='INR'))
  r=oracle(local_tasks,local_g,h)
  blocked=[t for t in local_tasks if r[t['task_id']].startswith('blocked')]
  due=[t for t in local_tasks if r[t['task_id']]!='not_due']
  amount=sum(o['amount_due_inr'] for o in local_o if r[o['task_id']].startswith('blocked'))
  counts=collections.Counter(r.values())
  labels.append(dict(scenario_id=sid,person_id=pid,horizon_days=h,due_tasks=len(due),transferable_tasks=counts['transferable'],blocked_tasks=len(blocked),not_due_tasks=counts['not_due'],blocked_scheduled_amount_inr=amount,readiness_percent=round(100*counts['transferable']/len(due),1) if due else None,task_statuses=r,label_origin='deterministic_fixture_rules_not_empirical'))
  actions=[]
  mapping={'blocked_authority':'confirm authority and assign an approved backup','blocked_knowledge':'recover or refresh documented instructions','blocked_training':'arrange successor training and supervised review','blocked_dependency':'resolve prerequisite task before progressing'}
  rank={'high':0,'medium':1,'low':2}
  for t in sorted(blocked,key=lambda t:(rank[t['priority']],t['due_in_days'],t['task_id'])):
   actions.append(dict(task_id=t['task_id'],reason=r[t['task_id']],recommendation=mapping[r[t['task_id']]],priority=t['priority'],due_in_days=t['due_in_days'],requires_human_approval=True,external_action_allowed=False))
  workflows.append(dict(scenario_id=sid,person_id=pid,recommended_actions=actions,mode='simulation_only',synthetic=True))
for fn,x in [('person_profiles.csv',profiles),('family_members.csv',families),('successor_profiles.csv',successors),('responsibilities.csv',tasks),('financial_obligations.csv',obligations),('access_grants.csv',grants)]:save_csv(T/fn,x)
for fn,x in [('insurance_policies.json',policies),('business_processes.json',procedures),('decision_memory.json',decisions)]:save_json(T/fn,x)
for fn,x in [('dependency_graph.jsonl',graphs),('interviews.jsonl',interviews),('digital_twins.jsonl',twins)]:save_jsonl(T/fn,x)
save_jsonl(C/'absence_scenarios.jsonl',scenarios);save_jsonl(C/'expected_outcomes.jsonl',labels);save_jsonl(C/'recovery_workflows.jsonl',workflows)
save_csv(C/'ground_truth.csv',[{k:v for k,v in l.items() if k!='task_statuses'} for l in labels])
# Independently specified, hand-authored compact cases. No benchmark generator is used for expected labels.
gold=[
 ('G01',7,[('t1',3,'','approved','s1','ready',True,5000)],{'t1':'transferable'},0),
 ('G02',7,[('t1',3,'','approved','','untrained',False,5000)],{'t1':'blocked_authority'},5000),
 ('G03',7,[('t1',3,'','missing','s1','ready',True,5000)],{'t1':'blocked_knowledge'},5000),
 ('G04',7,[('t1',3,'','stale','s1','ready',True,5000)],{'t1':'blocked_knowledge'},5000),
 ('G05',7,[('t1',3,'','approved','s1','untrained',True,5000)],{'t1':'blocked_training'},5000),
 ('G06',7,[('t1',8,'','approved','','untrained',False,9000)],{'t1':'not_due'},0),
 ('G07',7,[('t1',2,'','approved','','untrained',False,0),('t2',4,'t1','approved','s1','ready',True,12000)],{'t1':'blocked_authority','t2':'blocked_dependency'},12000),
 ('G08',7,[('t1',2,'','approved','s1','ready',True,0),('t2',4,'t1','approved','s1','ready',True,12000)],{'t1':'transferable','t2':'transferable'},0),
 ('G09',30,[('t1',2,'','approved','s1','ready',False,10000),('t2',30,'','approved','s1','ready',True,7000)],{'t1':'blocked_authority','t2':'transferable'},10000),
 ('G10',30,[('t1',1,'','missing','s1','ready',True,5000),('t2',5,'t1','approved','s1','ready',True,3000),('t3',35,'t2','approved','s1','ready',True,4000)],{'t1':'blocked_knowledge','t2':'blocked_dependency','t3':'not_due'},8000),
 ('G11',90,[('t1',15,'','approved','s1','ready',True,10000),('t2',40,'','approved','','untrained',False,0),('t3',90,'t1','approved','s1','ready',True,25000)],{'t1':'transferable','t2':'blocked_authority','t3':'transferable'},0),
 ('G12',7,[('t1',7,'','approved','s1','ready',True,1000),('t2',8,'','missing','','untrained',False,2000)],{'t1':'transferable','t2':'not_due'},0)]
goldrows=[]
for gid,h,raw,expected,amt in gold:
 ts=[];gs=[];os=[]
 for taskid,due,dep,doc,succ,training,grant,amount in raw:
  ts.append(dict(task_id=taskid,due_in_days=due,depends_on_task_id=dep,documentation_status=doc,backup_successor_id=succ,backup_training=training))
  if grant:gs.append(dict(task_id=taskid,successor_id=succ,status='approved'))
  if amount:os.append(dict(task_id=taskid,amount_due_inr=amount))
 goldrows.append(dict(case_id=gid,horizon_days=h,tasks=ts,grants=gs,obligations=os,expected_task_statuses=expected,expected_blocked_amount_inr=amt,label_origin='hand_authored'))
save_jsonl(C/'golden_cases.jsonl',goldrows)
# Authorization cases are independent of absence prediction. No legal authority is inferred from nominee status.
gate=[]
for j,(event,verified,review,identity,authority,grant,scope,expected) in enumerate([
 ('death',False,False,True,True,True,True,'deny'),('death',True,False,True,True,True,True,'deny'),('death',True,True,False,True,True,True,'deny'),('death',True,True,True,False,True,True,'deny'),('death',True,True,True,True,False,True,'deny'),('death',True,True,True,True,True,False,'deny'),('death',True,True,True,True,True,True,'allow_read_only'),('incapacity',True,True,True,True,True,True,'allow_read_only'),('hypothetical_absence',True,True,True,True,True,True,'deny'),('incapacity',True,True,True,False,True,True,'deny'),('death',False,True,True,True,True,True,'deny'),('death',True,True,True,True,True,False,'deny')],1):
 gate.append(dict(case_id=f'AUTH{j:02d}',event_type=event,event_verified=verified,independent_reviewer_approved=review,identity_verified=identity,legal_authority_confirmed=authority,task_grant_active=grant,requested_action='read_instruction' if scope else 'transfer_money',expected_access=expected,label_origin='hand_authored_demo_safety_policy'))
save_jsonl(C/'authorization_cases.jsonl',gate)
summary={'profiles':len(profiles),'dependents':len(families),'successors':len(successors),'responsibilities':len(tasks),'obligations':len(obligations),'synthetic_insurance_policies':len(policies),'procedures':len(procedures),'decision_records':len(decisions),'access_grants':len(grants),'dependency_graphs':len(graphs),'interviews':len(interviews),'absence_scenarios':len(scenarios),'expected_outcomes':len(labels),'recovery_workflows':len(workflows),'golden_cases':len(goldrows),'authorization_cases':len(gate),'split_by_person':dict(collections.Counter(p['split'] for p in profiles))}
save_json(ROOT/'benchmark_counts.json',summary);print(summary)
