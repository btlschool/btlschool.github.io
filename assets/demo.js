/* الوضع التجريبي للوحة الإدارة: admin.html?demo=1
   بيانات وهمية داخل المتصفح فقط، لا اتصال بالباكند ولا كتابة في أي شيت. */
(function(){
'use strict';
var ROLES={admin:{name:'إسلام (مدير)',role:'admin',owner:true},support:{name:'سارة (إدارية)',role:'support'},finance:{name:'كريم (مالية)',role:'finance'},teacher:{name:'أ. سمير (أستاذ)',role:'teacher'}};
var role='admin';
function D(d,t,e){return {d:d,t:t,e:e}}
var T={t1:'أ. سمير',t2:'أ. ليلى',t3:'أ. Karim',t4:'أ. نور'};
function g(id,code,lang,lv,age,t,sch,mem,o){return Object.assign({group_id:id,code:code,language:lang,level:lv,age_group:age,teacher_id:t,teacher:T[t]||'',start_date:'2099-01-10',schedule:sch,times_set:sch.length>0,members:mem,saved:Math.max(0,mem-1),closed:false,late_ok:false,status:'open',seats_min:5,seats_max:12,intro_time:'21:15',ad_open_at:'',ad_launch_at:''},o||{})}
var GROUPS=[
 g('g1','EN - A1.1 - DEC26','EN','A1.1','adult','t1',[D(6,'20:00','22:00'),D(1,'20:00','22:00')],9,{ad_open_at:'x',ad_launch_at:'x'}),
 g('g2','FR - B1.2 - DEC26','FR','B1.2','adult','t2',[D(6,'20:00','22:00'),D(3,'18:00','20:00')],5,{ad_open_at:'x'}),
 g('g3','EN - K3 - DEC26','EN','K3','kids','t3',[D(0,'16:00','18:00'),D(2,'16:00','18:00')],7,{ad_open_at:'x',ad_launch_at:'x'}),
 g('g4','FR - A2.1 - DEC26','FR','A2.1','adult','t1',[D(6,'20:00','22:00'),D(4,'20:00','22:00')],12,{closed:true,ad_open_at:'x',ad_launch_at:'x'}),
 g('g5','EN - B2.1 - DEC26','EN','B2.1','adult','t2',[D(5,'10:00','12:00'),D(1,'18:00','20:00')],3),
 g('g6','EN - A1.2 - JAN27','EN','A1.2','adult','',[],4),
 g('g7','FR - K2 - JAN27','FR','K2','kids','t4',[D(3,'16:00','18:00'),D(5,'14:00','16:00')],6,{ad_open_at:'x'}),
 g('g8','EN - B1.1 - JAN27','EN','B1.1','adult','t3',[D(0,'20:00','22:00'),D(2,'20:00','22:00')],8,{ad_open_at:'x',ad_launch_at:'x'})];
function inbox(){return {staff:ROLES[role],payments_pending:3,outreach_pending:4,outreach_urgent:1,stops_pending:2,stops_final:1,avail_missing:3,ad_pending:2,orders_unpaid:5}}
var PAY=[
 {payment_id:'p1',payer:'Amine Bouzid',submitted_at:'2026-11-27T20:10:00',amount:15000,account:'CCP ••• 4821',order_id:'ORD-1042',lines:[{name:'Amine Bouzid',group_code:'EN - A1.1 - DEC26',discount_pct:0}]},
 {payment_id:'p2',payer:'Sara Khelifi',submitted_at:'2026-11-27T11:30:00',amount:27000,account:'CCP ••• 4821',order_id:'ORD-1041',lines:[{name:'Sara Khelifi',group_code:'FR - B1.2 - DEC26',discount_pct:10},{name:'Yacine K.',group_code:'EN - K3 - DEC26',discount_pct:10}]},
 {payment_id:'p3',payer:'Walid Tebbal',submitted_at:'2026-11-26T09:00:00',amount:9000,account:'CCP ••• 7733',order_id:'ORD-1038',lines:[{name:'Walid T.',group_code:'EN - K3 - DEC26',discount_pct:0}]}];
var SVG='<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="#eee"/><text x="150" y="200" text-anchor="middle" font-size="22" fill="#888">DEMO RECEIPT</text></svg>';
var RC={mime:'image/svg+xml',b64:btoa(SVG)};
var SETS=[{title:'الأسعار',items:[{key:'registration_open',label:'التسجيل مفتوح (أوقفه عند الطوارئ)',value:'1',kind:'bool'},{key:'receipt_tg_forward',label:'إرسال نسخة من كل وصل إلى تلغرام',value:'0',kind:'bool'},{key:'price_adult',label:'سعر الدورة للكبار (دج)',value:'15000',kind:'number'},{key:'price_kids',label:'سعر الدورة للصغار (دج)',value:'9000',kind:'number'}]},{title:'الأفواج',items:[{key:'seats_min',label:'الحد الأدنى للمشاركين',value:'5',kind:'number'},{key:'seats_max',label:'الحد الأقصى للمشاركين',value:'12',kind:'number'}]},{title:'الخصومات',items:[{key:'discount_tier1_min',label:'أفواج الشريحة 1',value:'2',kind:'number'},{key:'discount_tier1_pct',label:'نسبة الشريحة 1',value:'5',kind:'number'},{key:'discount_tier2_min',label:'أفواج الشريحة 2',value:'4',kind:'number'},{key:'discount_tier2_pct',label:'نسبة الشريحة 2',value:'10',kind:'number'}]}];
function sched(data){var all=GROUPS;if(role==='teacher')all=all.filter(function(x){return x.teacher_id==='t1'});
 data=data||{};all=all.filter(function(x){return (!data.language||x.language===data.language)&&(!data.level||x.level===data.level)&&(!data.teacher_id||x.teacher_id===data.teacher_id)&&(!data.age_group||x.age_group===data.age_group)});
 return {teachers:Object.keys(T).map(function(k){return {id:k,name:T[k]}}),groups:all,contact:{phone:'0699184817',facebook:'BTL School',auto_post:false},slots:['8-10','10-12','12-14','14-16','16-18','18-20','20-22'],scoped:role==='teacher'}}
function times(data){var gp=GROUPS.filter(function(x){return x.group_id===data.group_id})[0]||GROUPS[0],ranked=[],all=[];
 [[6,'20-22',9,9],[1,'20-22',8,9],[3,'18-20',7,9],[4,'20-22',9,9],[5,'10-12',6,9]].forEach(function(r,i){ranked.push({key:'k'+i,d:r[0],slot:r[1],s:r[1].split('-')[0]+':00',free:r[2],total:r[3],missing:r[2]<r[3]?['Nour E.']:[]})});
 [[0,'16-18',4,9],[2,'14-16',3,9]].forEach(function(r,i){all.push({key:'a'+i,d:r[0],slot:r[1],s:r[1].split('-')[0],free:r[2],total:r[3]})});all=all.concat(ranked);
 return {group:gp,members:gp.members,nosave:[{name:'Nour E.'}],ranked:ranked,all:all}}
var SBXR=false,SBXP=[['new','p','مشارك جديد','يبدأ من التسجيل والاختبار والدفع، بلا أي بيانات'],['mounir','p','مشارك مشترك في فوج','حصص وحضور ووصل مدفوع'],['sara','p','مشارك طلبه ينتظر الدفع','طلب مجمّد وحساب CCP معروض'],['admin','s','مدير','كل الصلاحيات'],['support','s','دعم','متابعة الدفع والتواصل وطلبات التوقف'],['fin1','s','صاحب حساب CCP (الرئيسي)','استلام نقدي وصندوق وأجور'],['t1','s','أستاذ (فوج جارٍ)','أفواجه وأجره المستحق']].map(function(x){return {key:x[0],group:x[1],label:x[2],desc:x[3]}}),
 SBXC=[{section:'المشاركون',title:'سجّل ولم يُكمل ملفه الشخصي',tag:'جديد'},{section:'الطلبات والمدفوعات',title:'تقسيط CCP: دفع 60% والباقي ينتظر',tag:'متابعة'},{section:'الأفواج',title:'فوج ممتلئ (3 مقاعد)',tag:'FR - B1.1'}];
function sbxOv(){return {ready:SBXR,seeded_at:SBXR?'2026-12-05T09:40:00':'',cases:SBXR?SBXC:[],url:'#',personas:SBXP}}
function h(action,data){
 switch(action){
 case 'staff_owner_overview':return sbxOv();
 case 'staff_owner_setup':SBXR=true;return sbxOv();
 case 'staff_owner_seed':SBXR=true;return sbxOv();
 case 'staff_owner_enter':var rm={admin:'admin',support:'support',fin1:'finance',t1:'teacher'}[data.persona];if(rm){role=rm;return {kind:'staff',label:(SBXP.filter(function(p){return p.key===data.persona})[0]||{}).label,token:'s'+new Array(64).join('a'),staff:ROLES[rm]}}return {kind:'user',label:'مشارك',token:'s'+new Array(64).join('a')};
case 'wallet_dashboard':return {account:{account_id:'a1',label:'CCP عمر',holder_name:'عمر'},totals:{opening:100000,income:3000000,commission:150000,wages:400000,other:0,balance:2550000},commission_pct:5,ceiling:0,pending_incomes:2,pending_expenses:1};
 case 'staff_import_overview':return {groups:[{group_id:'ig1',code:'EN - A1.1 - NOV26',language:'EN',level:'A1.1',age_group:'adult',teacher_id:'t1',teacher:'أ. سمير',start_date:'2026-11-08',held:4,total:24,end_date:'2027-01-24',level_hours:'',session_hours:'',count:9,schedule:[{d:0,t:'18:00'},{d:3,t:'18:00'}],telegram:''}],teachers:[{teacher_id:'t1',name:'أ. سمير'},{teacher_id:'t2',name:'أ. ليلى'}],defaults:{adult:{hours:48,session:2},kids:{hours:36,session:1.5}},languages:['EN','FR'],levels:{adult:['A1.1','A1.2','A2.1','A2.2','B1.1','B1.2','B2.1','B2.2','C1.1','C1.2','C2.1','C2.2'],kids:['K1','K2','K3','K4','K5','K6']}};
 case 'staff_import_search':return {items:[{legacy_id:'31_7',name:'Ahmed Benali',level:'A1.1',season:'2025-2026',language:'EN'},{legacy_id:'31_9',name:'Ahmed Bouzid',level:'',season:'',language:'EN'}]};
 case 'staff_import_group_save':return {group_id:'ig2',code:'EN - A1.2 - NOV26'};
 case 'staff_import_enroll':return {results:(data&&data.legacy_ids||[]).map(function(){return {name:'Ahmed Benali',ok:true}}),count:10};
 case 'staff_wage_grid':return {effort_after:6,teachers:[{teacher_id:'t1',name:'Sara T',languages:'en',courses:8,exp_points:0,min_hourly:0,exp_bonus:20000,base:70000},{teacher_id:'t2',name:'Karim B',languages:'fr',courses:3,exp_points:0,min_hourly:0,exp_bonus:7500,base:57500},{teacher_id:'t3',name:'Lina M',languages:'fr,en',courses:20,exp_points:4,min_hourly:0,exp_bonus:60000,base:110000}]};
 case 'wallet_cashbox':return {balance:2550000,rows:[{date:'2026-12-02',kind:'out',category:'wages',label:'Sara T',amount:400000,balance:2550000},{date:'2026-12-01',kind:'out',category:'commission',label:'عمر',amount:150000,balance:2950000},{date:'2026-12-01',kind:'in',method:'cash',category:'fees_adult',label:'Nour E.',amount:3000000,balance:3100000},{date:'2026-09-01',kind:'opening',label:'رصيد افتتاحي',amount:100000,balance:100000}]};
 case 'wallet_expenses':return {wages:[{wage_id:'w1',teacher:'Sara T',amount:400000,status:'approved',approved_at:'2026-12-02T09:00:00'},{wage_id:'w2',teacher:'Karim',amount:250000,status:'paid',paid_at:'2026-12-01T09:00:00',has_receipt:true}]};
 case 'wallet_wage_pay':case 'teacher_wage_request':case 'teacher_wage_confirm':case 'staff_wage_send':case 'staff_wage_decide':case 'staff_wage_resolve':case 'staff_accrual_add':case 'staff_wage_grid_save':case 'staff_deduction_add':case 'staff_account_terms':return {ok:true};
 case 'wallet_wage_receipt':case 'teacher_wage_receipt':return {mime:'image/png',b64:'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='};
 case 'teacher_wallet':return {name:'Sara T',balance:{accrued:1200000,taken:600000,available:600000},can_request:true,wages:[{wage_id:'w3',amount:250000,status:'paid',paid_at:'2026-12-01T09:00:00',has_receipt:true},{wage_id:'w4',amount:350000,status:'confirmed',paid_at:'2026-11-20T09:00:00'}],min_withdraw:3000000,accruals:[{date:'2026-12-01',kind:'session',students:9,hours:2,rate:77500,amount:155000,note:''},{date:'2026-11-29',kind:'deduction',amount:-38750,note:'تأخر 15 د بلا عذر'}]};
 case 'staff_wages_overview':return {effort_after:6,accounts:[{account_id:'a1',label:'CCP عمر',holder:true}],teachers:[{teacher_id:'t1',name:'Sara T',base:70000,accrued:1200000,taken:600000,available:600000,linked:true}],wages:[{wage_id:'w5',teacher:'Karim',amount:250000,status:'disputed',dispute_note:'لم يصلني',paid_at:'2026-12-01T09:00:00'},{wage_id:'w6',teacher:'Sara T',amount:300000,status:'requested',requested_at:'2026-12-02T08:00:00'}]};
 case 'staff_inbox':return inbox();
 case 'staff_schedule_board':return sched(data);
 case 'staff_avail_missing':return {list:[{name:'Nour Eddine',group_code:'EN - A1.2 - JAN27',phone:'0550112233'},{name:'Rym Haddad',group_code:'EN - A1.2 - JAN27',phone:'0661445566'},{name:'Walid T.',group_code:'EN - B2.1 - DEC26',phone:'0770998877'}]};
 case 'staff_group_times':return times(data);
 case 'staff_cash_search':return {items:[{order_id:'o9',payer:'Lina Keddar',lines:[{name:'Lina Keddar',group_code:'EN - A1.1 - DEC26'}],net:1000000,paid:0,remaining:1000000,expires_at:''}]};
 case 'staff_cash_receive':{var am=(data&&data.amount_cents)||1000000;return {payment_id:'pay_demo',receipt_no:'R-000125',amount:am,remaining:1000000-am,paid_all:am>=1000000,receipt:{no:'R-000125',amount:am,remaining:1000000-am,payer:'Lina Keddar',people:['Lina Keddar'],groups:['EN - A1.1 - DEC26'],date:'2026-12-05',receiver:'إسلام الأطرش'}}}
 case 'staff_cash_receipt_save':return {saved:true};
 case 'staff_pay_follow':return {installments:[{order_id:'o7',payer:'Zakaria Gasmi',lines:[{name:'Zakaria Gasmi',group_code:'EN - A1.1 - DEC26'}],net:1000000,paid:400000,remaining:600000,phone:'+213 550 12 34 56',account:'CCP إسلام',special:false}],waiting:[{order_id:'o8',payer:'Maria Guiza',lines:[{name:'Maria Guiza',group_code:'FR - A2.1 - DEC26'}],net:1000000,paid:0,remaining:1000000,phone:'',account:'CCP عمر',special:false}]};
 case 'staff_special_price':return {net:700000,remaining:300000};
 case 'staff_payment_list':return PAY.map(function(x){return Object.assign({amount_cents:x.amount*100},x)});
 case 'staff_payment_receipt':return RC;
 case 'staff_outreach_list':return [
  {id:'o1',kind:'test_link',urgent:true,since:'2026-11-25T09:00:00',requested_by:'سارة',suggested:'wa',person:{name:'Rym Haddad',phone:'0661445566',telegram:''}},
  {id:'o2',kind:'code_ready',urgent:false,since:'2026-11-27T10:00:00',suggested:'tg',person:{name:'Amine Bouzid',phone:'0555123456',telegram:'123'}},
  {id:'o3',kind:'test_link',urgent:false,since:'2026-11-27T18:00:00',suggested:'wa',person:{name:'Nour Eddine',phone:'0550112233',telegram:'456'}},
  {id:'o4',kind:'code_ready',urgent:false,since:'2026-11-26T12:00:00',suggested:'tg',person:{name:'Lamia B.',phone:'0770334455',telegram:'789'}}];
 case 'staff_stops_list':return {counts:{busy:3,exams:2,price:1},open:[{id:'s1',stop_type:'final',reasons:['price','busy'],resume_when:'',comment:'السعر مرتفع علي حاليا',group_code:'FR - B1.2 - DEC26',created_at:'2026-11-26T10:00:00',person:{name:'Hadjer M.',phone:'0661000111'}},{id:'s2',stop_type:'temp',reasons:['exams'],resume_when:'after_exams',comment:'',group_code:'EN - A1.1 - DEC26',created_at:'2026-11-27T08:00:00',person:{name:'Oussama R.',phone:'0770222333'}}],done:[]};
 case 'staff_src_stats':return {list:[{src:'tg',users:48,paid:21},{src:'fb',users:35,paid:12},{src:'ig',users:22,paid:7},{src:'wa',users:15,paid:9},{src:'-',users:11,paid:3}]};
 case 'staff_accounts_list':return {accounts:[{account_id:'a1',holder_name:'BTL School',label:'الحساب 1',ccp_masked:'•••• 4821',active:true},{account_id:'a2',holder_name:'BTL School 2',label:'الحساب 2',ccp_masked:'•••• 7733',active:true}]};
 case 'staff_settings_get':return SETS;
 case 'staff_notif_list':return {rules:[{event:'pay_ok',label:'تأكيد الدفع',desc:'يصل المشترك عند تأكيد دفعه',aud:'user',aud_label:'للمشتركين',enabled:true,push:true,tg:true,title:'تم تأكيد دفعك',body:'مرحبا {name}، تم تأكيد اشتراكك.',timing:null}],vars:['name','group'],quiet:{from:22,to:7}};
 case 'staff_user_find':return [{id:'u1',name:'Amine Bouzid',phone:'0555123456',telegram:'123'}];
 case 'staff_kpis':return {reg_week:18,reg_target:25,revenue_month:148000,revenue_target:200000,conv:9,conv_target:15};
 case 'staff_team_list':return {link:'https://btlschool.github.io/admin.html',roles:{admin:'مدير',support:'دعم وتواصل',finance:'مالية (صاحب حساب)',teacher:'أستاذ'},staff:[{staff_id:'s1',name:'إسلام',email:'islam@gmail.com',role:'admin',role_label:'مدير',active:true,teacher:null,account:null},{staff_id:'s2',name:'Sara T',email:'sara@gmail.com',role:'teacher',role_label:'أستاذ',active:true,teacher:{teacher_id:'t1',name:'Sara T'},account:null},{staff_id:'s3',name:'عمر',email:'omar@gmail.com',role:'finance',role_label:'مالية (صاحب حساب)',active:true,teacher:null,account:{account_id:'a1',label:'CCP عمر'}}],teachers:[{teacher_id:'t5',name:'Karim'}],accounts:[{account_id:'a1',label:'CCP عمر',holder_staff_id:'s3'},{account_id:'a2',label:'CCP ياسين',holder_staff_id:''}]};
 case 'staff_team_save':return {created:true,staff:{staff_id:'s9',name:data.name||'جديد',email:data.email||'x@x.com',role:'teacher',role_label:'أستاذ',active:true,teacher:null,account:null}};
 case 'staff_reset_data':return {ok:true,backup_url:'#',backup_name:'BTL backup (demo)',counts:{Users:12,Tests:20},groups:false};
 case 'staff_logout':return {};
 default:return {saved:0,sent:0,posted:false,reason:'demo'}}}
window.BTLDEMO={
 on:/[?&]demo=1/.test(location.search),
 role:function(r){if(r)role=r;return ROLES[role]},
 roles:ROLES,
 api:function(action,data){return new Promise(function(res){setTimeout(function(){res(JSON.parse(JSON.stringify(h(action,data||{}))))},180)})}
};
})();
