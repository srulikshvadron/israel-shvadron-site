<script>
/* v114c2: floating WhatsApp visibility mirrors the accessibility button via CSS; no show/hide logic needed. */
</script>
<script>
/* v114e: the fake system inside each hero demo — tapping a category in the system's
   nav row switches that system to the category's view. Views are stacked in the same
   grid cell as the original screen, so the demo frame never changes size.
   Any interaction stops the demo auto-rotation. */
(()=>{
  const dash=document.getElementById('dash');
  if(!dash) return;
  const en=document.documentElement.lang==='en';
  const y0=()=>scrollY;
  const keepScroll=y=>{ if(Math.abs(scrollY-y)>0) scrollTo(0,y); };

  const T={
    he:{
      0:{home:1, v:{
        0:{t:'\u05e1\u05e7\u05d9\u05e8\u05d4', k:[['3','\u05d4\u05d6\u05de\u05e0\u05d5\u05ea \u05e4\u05ea\u05d5\u05d7\u05d5\u05ea'],['₪12,480','\u05d4\u05db\u05e0\u05e1\u05d5\u05ea \u05d4\u05d7\u05d5\u05d3\u05e9'],['1','\u05de\u05dc\u05d0\u05d9 \u05e0\u05de\u05d5\u05da']], h:['\u05ea\u05d7\u05d5\u05dd','\u05de\u05e6\u05d1','\u05de\u05d2\u05de\u05d4',''], r:[['\u05d4\u05d6\u05de\u05e0\u05d5\u05ea','3 \u05e4\u05ea\u05d5\u05d7\u05d5\u05ea','+2 \u05d4\u05e9\u05d1\u05d5\u05e2',''],['\u05dc\u05e7\u05d5\u05d7\u05d5\u05ea','18 \u05e4\u05e2\u05d9\u05dc\u05d9\u05dd','+1 \u05d4\u05d7\u05d5\u05d3\u05e9',''],['\u05de\u05dc\u05d0\u05d9','1 \u05d4\u05ea\u05e8\u05d0\u05d4','\u05d0\u05e8\u05d9\u05d6\u05d5\u05ea',''],['\u05d7\u05d9\u05d5\u05d1','2 \u05de\u05de\u05ea\u05d9\u05e0\u05d9\u05dd','₪1,340','']]},
        2:{t:'\u05dc\u05e7\u05d5\u05d7\u05d5\u05ea', k:[['18','\u05dc\u05e7\u05d5\u05d7\u05d5\u05ea \u05e4\u05e2\u05d9\u05dc\u05d9\u05dd'],['4','\u05e7\u05d1\u05d5\u05e2\u05d9\u05dd'],['1','\u05d7\u05d3\u05e9 \u05d4\u05d7\u05d5\u05d3\u05e9']], h:['\u05dc\u05e7\u05d5\u05d7','\u05e1\u05d5\u05d2','\u05d4\u05d6\u05de\u05e0\u05d5\u05ea','\u05e1\u05d8\u05d8\u05d5\u05e1'], r:[['\u05d2\u05df \u05d4\u05d9\u05dc\u05d3\u05d9\u05dd','\u05de\u05d5\u05e1\u05d3','6','pill:\u05e4\u05e2\u05d9\u05dc:paid'],['\u05de\u05e8\u05db\u05d6 \u05e7\u05d4\u05d9\u05dc\u05ea\u05d9','\u05e2\u05de\u05d5\u05ea\u05d4','4','pill:\u05e4\u05e2\u05d9\u05dc:paid'],['\u05de\u05e1\u05e2\u05d3\u05d4','\u05e2\u05e1\u05e7','3','pill:\u05e4\u05e2\u05d9\u05dc:paid'],['\u05d7\u05e0\u05d5\u05ea \u05d4\u05e4\u05d9\u05e0\u05d4','\u05e2\u05e1\u05e7','2','pill:\u05dc\u05d0 \u05e4\u05e2\u05d9\u05dc:wait']]},
        3:{t:'\u05de\u05dc\u05d0\u05d9', k:[['24','\u05e4\u05e8\u05d9\u05d8\u05d9\u05dd'],['1','\u05de\u05dc\u05d0\u05d9 \u05e0\u05de\u05d5\u05da'],['3','\u05d4\u05d5\u05d6\u05de\u05e0\u05d5 \u05de\u05e1\u05e4\u05e7']], h:['\u05e4\u05e8\u05d9\u05d8','\u05d1\u05de\u05dc\u05d0\u05d9','\u05de\u05d9\u05e0\u05d9\u05de\u05d5\u05dd','\u05de\u05e6\u05d1'], r:[['\u05e7\u05de\u05d7','78%','20%','pill:\u05ea\u05e7\u05d9\u05df:paid'],['\u05e9\u05de\u05df','52%','20%','pill:\u05ea\u05e7\u05d9\u05df:paid'],['\u05e1\u05d5\u05db\u05e8','44%','15%','pill:\u05ea\u05e7\u05d9\u05df:paid'],['\u05d0\u05e8\u05d9\u05d6\u05d5\u05ea','14%','25%','pill:\u05de\u05dc\u05d0\u05d9 \u05e0\u05de\u05d5\u05da:wait']]},
        4:{t:'\u05d7\u05d9\u05d5\u05d1', k:[['₪9,860','\u05e9\u05d5\u05dc\u05dd \u05d4\u05d7\u05d5\u05d3\u05e9'],['₪1,340','\u05de\u05de\u05ea\u05d9\u05df \u05dc\u05ea\u05e9\u05dc\u05d5\u05dd'],['2','\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05d5\u05ea \u05e4\u05ea\u05d5\u05d7\u05d5\u05ea']], h:['\u05d7\u05e9\u05d1\u05d5\u05e0\u05d9\u05ea','\u05dc\u05e7\u05d5\u05d7','\u05e1\u05db\u05d5\u05dd','\u05e1\u05d8\u05d8\u05d5\u05e1'], r:[['#1041','\u05d2\u05df \u05d4\u05d9\u05dc\u05d3\u05d9\u05dd','₪620','pill:\u05de\u05de\u05ea\u05d9\u05df \u05dc\u05ea\u05e9\u05dc\u05d5\u05dd:wait'],['#1040','\u05de\u05e8\u05db\u05d6 \u05e7\u05d4\u05d9\u05dc\u05ea\u05d9','₪480','pill:\u05e9\u05d5\u05dc\u05dd:paid'],['#1039','\u05de\u05e1\u05e2\u05d3\u05d4','₪350','pill:\u05de\u05de\u05ea\u05d9\u05df \u05dc\u05ea\u05e9\u05dc\u05d5\u05dd:wait'],['#1038','\u05d7\u05e0\u05d5\u05ea \u05d4\u05e4\u05d9\u05e0\u05d4','₪290','pill:\u05e9\u05d5\u05dc\u05dd:paid']]},
        5:{t:'\u05d3\u05d5\u05d7\u05d5\u05ea', k:[['₪12,480','\u05d4\u05d7\u05d5\u05d3\u05e9'],['₪10,920','\u05d7\u05d5\u05d3\u05e9 \u05e7\u05d5\u05d3\u05dd'],['+14%','\u05e9\u05d9\u05e0\u05d5\u05d9']], h:['\u05d7\u05d5\u05d3\u05e9','\u05d4\u05d6\u05de\u05e0\u05d5\u05ea','\u05d4\u05db\u05e0\u05e1\u05d5\u05ea','\u05e9\u05d9\u05e0\u05d5\u05d9'], r:[['\u05db\u05e1\u05dc\u05d5','46','₪12,480','+14%'],['\u05d7\u05e9\u05d5\u05d5\u05df','41','₪10,920','+6%'],['\u05ea\u05e9\u05e8\u05d9','38','₪10,300','-3%'],['\u05d0\u05dc\u05d5\u05dc','39','₪10,610','+2%']]}
      }},
      1:{home:1, v:{
        0:{t:'\u05e1\u05e7\u05d9\u05e8\u05d4', k:[['₪31,200','\u05d2\u05d5\u05d9\u05e1\u05d5 \u05d4\u05d7\u05d5\u05d3\u05e9'],['42','\u05ea\u05e8\u05d5\u05de\u05d5\u05ea'],['2','\u05e7\u05d1\u05dc\u05d5\u05ea \u05de\u05de\u05ea\u05d9\u05e0\u05d5\u05ea']], h:['\u05ea\u05d7\u05d5\u05dd','\u05de\u05e6\u05d1','\u05e4\u05e8\u05d8\u05d9\u05dd',''], r:[['\u05ea\u05e8\u05d5\u05de\u05d5\u05ea','42 \u05d4\u05d7\u05d5\u05d3\u05e9','₪31,200',''],['\u05ea\u05d5\u05e8\u05de\u05d9\u05dd','67 \u05e8\u05e9\u05d5\u05de\u05d9\u05dd','3 \u05d7\u05d3\u05e9\u05d9\u05dd',''],['\u05e7\u05d1\u05dc\u05d5\u05ea','2 \u05de\u05de\u05ea\u05d9\u05e0\u05d5\u05ea','\u05e0\u05e9\u05dc\u05d7\u05d5\u05ea \u05d1\u05d5\u05d5\u05d0\u05d8\u05e1\u05d0\u05e4',''],['\u05e7\u05de\u05e4\u05d9\u05d9\u05e0\u05d9\u05dd','3 \u05e4\u05e2\u05d9\u05dc\u05d9\u05dd','\u05d7\u05dc\u05d5\u05e7\u05ea \u05e1\u05dc\u05d9\u05dd \u05de\u05d5\u05d1\u05d9\u05dc','']]},
        2:{t:'\u05ea\u05d5\u05e8\u05de\u05d9\u05dd', k:[['67','\u05ea\u05d5\u05e8\u05de\u05d9\u05dd'],['3','\u05d7\u05d3\u05e9\u05d9\u05dd \u05d4\u05d7\u05d5\u05d3\u05e9'],['12','\u05d4\u05d5\u05e8\u05d0\u05ea \u05e7\u05d1\u05e2']], h:['\u05ea\u05d5\u05e8\u05dd','\u05ea\u05e8\u05d5\u05de\u05d5\u05ea','\u05e1\u05d4\u05f4\u05db','\u05e1\u05d5\u05d2'], r:[['\u05de\u05e9\u05d4 \u05dc.','6','₪2,400','pill:\u05d4\u05d5\u05e8\u05d0\u05ea \u05e7\u05d1\u05e2:paid'],['\u05d0\u05d1\u05e8\u05d4\u05dd \u05d2.','3','₪540','pill:\u05d7\u05d3\u05be\u05e4\u05e2\u05de\u05d9:prep'],['\u05d3\u05d5\u05d3 \u05e4.','4','₪1,000','pill:\u05d4\u05d5\u05e8\u05d0\u05ea \u05e7\u05d1\u05e2:paid'],['\u05e9\u05e8\u05d4 \u05db.','1','₪180','pill:\u05d7\u05d3\u05be\u05e4\u05e2\u05de\u05d9:prep']]},
        3:{t:'\u05e7\u05d1\u05dc\u05d5\u05ea', k:[['40','\u05e0\u05e9\u05dc\u05d7\u05d5'],['2','\u05de\u05de\u05ea\u05d9\u05e0\u05d5\u05ea'],['1','\u05d7\u05e1\u05e8\u05d9\u05dd \u05e4\u05e8\u05d8\u05d9\u05dd']], h:['\u05e7\u05d1\u05dc\u05d4','\u05ea\u05d5\u05e8\u05dd','\u05e1\u05db\u05d5\u05dd','\u05e1\u05d8\u05d8\u05d5\u05e1'], r:[['#2041','\u05de\u05e9\u05d4 \u05dc.','₪500','pill:\u05e0\u05e9\u05dc\u05d7\u05d4:paid'],['#2040','\u05d0\u05d1\u05e8\u05d4\u05dd \u05d2.','₪180','pill:\u05e0\u05e9\u05dc\u05d7\u05d4:paid'],['#2039','\u05d0\u05e0\u05d5\u05e0\u05d9\u05de\u05d9','₪360','pill:\u05d7\u05e1\u05e8\u05d9\u05dd \u05e4\u05e8\u05d8\u05d9\u05dd:wait'],['#2038','\u05d3\u05d5\u05d3 \u05e4.','₪250','pill:\u05de\u05de\u05ea\u05d9\u05e0\u05d4:prep']]},
        4:{t:'\u05e7\u05de\u05e4\u05d9\u05d9\u05e0\u05d9\u05dd', k:[['3','\u05e7\u05de\u05e4\u05d9\u05d9\u05e0\u05d9\u05dd \u05e4\u05e2\u05d9\u05dc\u05d9\u05dd'],['62%','\u05d7\u05dc\u05d5\u05e7\u05ea \u05e1\u05dc\u05d9\u05dd'],['₪31,200','\u05d2\u05d5\u05d9\u05e1\u05d5 \u05d4\u05d7\u05d5\u05d3\u05e9']], h:['\u05e7\u05de\u05e4\u05d9\u05d9\u05df','\u05d9\u05e2\u05d3','\u05d2\u05d5\u05d9\u05e1','\u05d4\u05ea\u05e7\u05d3\u05de\u05d5\u05ea'], r:[['\u05d7\u05dc\u05d5\u05e7\u05ea \u05e1\u05dc\u05d9\u05dd','₪30,000','₪18,600','62%'],['\u05d2\u05de\u05f4\u05d7','₪20,000','₪8,200','41%'],['\u05db\u05dc\u05dc\u05d9','₪15,000','₪3,600','24%'],['\u05d1\u05d2\u05d3\u05d9 \u05d7\u05d5\u05e8\u05e3','₪8,000','₪1,200','15%']]},
        5:{t:'\u05d3\u05d5\u05d7\u05d5\u05ea', k:[['₪31,200','\u05d4\u05d7\u05d5\u05d3\u05e9'],['₪27,400','\u05d7\u05d5\u05d3\u05e9 \u05e7\u05d5\u05d3\u05dd'],['+14%','\u05e9\u05d9\u05e0\u05d5\u05d9']], h:['\u05d7\u05d5\u05d3\u05e9','\u05ea\u05e8\u05d5\u05de\u05d5\u05ea','\u05e1\u05db\u05d5\u05dd','\u05e9\u05d9\u05e0\u05d5\u05d9'], r:[['\u05db\u05e1\u05dc\u05d5','42','₪31,200','+14%'],['\u05d7\u05e9\u05d5\u05d5\u05df','39','₪27,400','+5%'],['\u05ea\u05e9\u05e8\u05d9','51','₪26,100','+21%'],['\u05d0\u05dc\u05d5\u05dc','33','₪21,500','-4%']]}
      }},
      2:{home:1, v:{
        0:{t:'\u05e1\u05e7\u05d9\u05e8\u05d4', k:[['12','\u05de\u05e9\u05de\u05e8\u05d5\u05ea \u05d4\u05e9\u05d1\u05d5\u05e2'],['2','\u05d4\u05d7\u05dc\u05e4\u05d5\u05ea \u05de\u05de\u05ea\u05d9\u05e0\u05d5\u05ea'],['1','\u05de\u05e9\u05de\u05e8\u05d5\u05ea \u05e4\u05e0\u05d5\u05d9\u05d5\u05ea']], h:['\u05ea\u05d7\u05d5\u05dd','\u05de\u05e6\u05d1','\u05e4\u05e8\u05d8\u05d9\u05dd',''], r:[['\u05e1\u05d9\u05d3\u05d5\u05e8','12 \u05de\u05e9\u05de\u05e8\u05d5\u05ea','\u05d4\u05e9\u05d1\u05d5\u05e2',''],['\u05e2\u05d5\u05d1\u05d3\u05d9\u05dd','8 \u05d1\u05e6\u05d5\u05d5\u05ea','6 \u05e9\u05d5\u05d1\u05e6\u05d5',''],['\u05d4\u05d7\u05dc\u05e4\u05d5\u05ea','2 \u05de\u05de\u05ea\u05d9\u05e0\u05d5\u05ea','\u05de\u05e9\u05d4, \u05e8\u05d5\u05ea',''],['\u05e0\u05d5\u05db\u05d7\u05d5\u05ea','94%','\u05d4\u05e9\u05d1\u05d5\u05e2','']]},
        2:{t:'\u05e2\u05d5\u05d1\u05d3\u05d9\u05dd', k:[['8','\u05d1\u05e6\u05d5\u05d5\u05ea'],['6','\u05e9\u05d5\u05d1\u05e6\u05d5 \u05d4\u05e9\u05d1\u05d5\u05e2'],['1','\u05d1\u05d7\u05d5\u05e4\u05e9\u05d4']], h:['\u05e2\u05d5\u05d1\u05d3','\u05ea\u05e4\u05e7\u05d9\u05d3','\u05de\u05e9\u05de\u05e8\u05d5\u05ea','\u05e1\u05d8\u05d8\u05d5\u05e1'], r:[['\u05d3\u05e0\u05d9','\u05de\u05d7\u05e1\u05e0\u05d0\u05d9','3','pill:\u05e4\u05e2\u05d9\u05dc:paid'],['\u05de\u05e9\u05d4','\u05e0\u05d4\u05d2','2','pill:\u05e4\u05e2\u05d9\u05dc:paid'],['\u05d9\u05d5\u05e1\u05d9','\u05de\u05d7\u05e1\u05e0\u05d0\u05d9','3','pill:\u05e4\u05e2\u05d9\u05dc:paid'],['\u05e8\u05d5\u05ea','\u05de\u05e9\u05e8\u05d3','1','pill:\u05d1\u05d7\u05d5\u05e4\u05e9\u05d4:wait']]},
        3:{t:'\u05d4\u05d7\u05dc\u05e4\u05d5\u05ea', k:[['2','\u05de\u05de\u05ea\u05d9\u05e0\u05d5\u05ea'],['3','\u05d0\u05d5\u05e9\u05e8\u05d5 \u05d4\u05d7\u05d5\u05d3\u05e9'],['1','\u05e0\u05d3\u05d7\u05ea\u05d4']], h:['\u05d9\u05d5\u05dd','\u05de\u05d1\u05e7\u05e9','\u05de\u05d7\u05dc\u05d9\u05e3','\u05e1\u05d8\u05d8\u05d5\u05e1'], r:[['\u05d2\u05f3','\u05de\u05e9\u05d4','\u05d9\u05d5\u05e1\u05d9','pill:\u05de\u05de\u05ea\u05d9\u05e0\u05d4:wait'],['\u05d4\u05f3','\u05e8\u05d5\u05ea','\u05d3\u05e0\u05d9','pill:\u05de\u05de\u05ea\u05d9\u05e0\u05d4:wait'],['\u05d1\u05f3','\u05d3\u05e0\u05d9','\u05de\u05e9\u05d4','pill:\u05d0\u05d5\u05e9\u05e8\u05d4:paid'],['\u05d0\u05f3','\u05d9\u05d5\u05e1\u05d9','\u05e8\u05d5\u05ea','pill:\u05e0\u05d3\u05d7\u05ea\u05d4:prep']]},
        4:{t:'\u05e0\u05d5\u05db\u05d7\u05d5\u05ea', k:[['94%','\u05e0\u05d5\u05db\u05d7\u05d5\u05ea \u05d4\u05e9\u05d1\u05d5\u05e2'],['1','\u05d0\u05d9\u05d7\u05d5\u05e8'],['0','\u05d4\u05d9\u05e2\u05d3\u05e8\u05d5\u05d9\u05d5\u05ea']], h:['\u05e2\u05d5\u05d1\u05d3','\u05d9\u05d5\u05dd','\u05db\u05e0\u05d9\u05e1\u05d4','\u05e1\u05d8\u05d8\u05d5\u05e1'], r:[['\u05d3\u05e0\u05d9','\u05d1\u05f3','07:58','pill:\u05d1\u05d6\u05de\u05df:paid'],['\u05de\u05e9\u05d4','\u05d1\u05f3','08:12','pill:\u05d0\u05d9\u05d7\u05d5\u05e8:wait'],['\u05d9\u05d5\u05e1\u05d9','\u05d2\u05f3','07:55','pill:\u05d1\u05d6\u05de\u05df:paid'],['\u05e8\u05d5\u05ea','\u05d3\u05f3','08:00','pill:\u05d1\u05d6\u05de\u05df:paid']]},
        5:{t:'\u05d3\u05d5\u05d7\u05d5\u05ea', k:[['48','\u05de\u05e9\u05de\u05e8\u05d5\u05ea \u05d4\u05d7\u05d5\u05d3\u05e9'],['6','\u05d4\u05d7\u05dc\u05e4\u05d5\u05ea'],['94%','\u05e0\u05d5\u05db\u05d7\u05d5\u05ea']], h:['\u05e9\u05d1\u05d5\u05e2','\u05de\u05e9\u05de\u05e8\u05d5\u05ea','\u05d4\u05d7\u05dc\u05e4\u05d5\u05ea','\u05e0\u05d5\u05db\u05d7\u05d5\u05ea'], r:[['\u05e9\u05d1\u05d5\u05e2 1','12','1','96%'],['\u05e9\u05d1\u05d5\u05e2 2','12','2','92%'],['\u05e9\u05d1\u05d5\u05e2 3','12','2','94%'],['\u05e9\u05d1\u05d5\u05e2 4','12','1','95%']]}
      }}
    },
    en:{
      0:{home:1, v:{
        0:{t:'Overview', k:[['3','Open orders'],['₪12,480','Revenue this month'],['1','Low stock']], h:['Area','Status','Trend',''], r:[['Orders','3 open','+2 this week',''],['Customers','18 active','+1 this month',''],['Stock','1 alert','Packaging',''],['Billing','2 pending','₪1,340','']]},
        2:{t:'Customers', k:[['18','Active customers'],['4','Regulars'],['1','New this month']], h:['Customer','Type','Orders','Status'], r:[['Kindergarten','Institution','6','pill:Active:paid'],['Community center','Nonprofit','4','pill:Active:paid'],['Restaurant','Business','3','pill:Active:paid'],['Corner shop','Business','2','pill:Inactive:wait']]},
        3:{t:'Stock', k:[['24','Items'],['1','Low stock'],['3','Ordered from supplier']], h:['Item','In stock','Minimum','Status'], r:[['Flour','78%','20%','pill:OK:paid'],['Oil','52%','20%','pill:OK:paid'],['Sugar','44%','15%','pill:OK:paid'],['Packaging','14%','25%','pill:Low stock:wait']]},
        4:{t:'Billing', k:[['₪9,860','Paid this month'],['₪1,340','Awaiting payment'],['2','Open invoices']], h:['Invoice','Customer','Amount','Status'], r:[['#1041','Kindergarten','₪620','pill:Awaiting payment:wait'],['#1040','Community center','₪480','pill:Paid:paid'],['#1039','Restaurant','₪350','pill:Awaiting payment:wait'],['#1038','Corner shop','₪290','pill:Paid:paid']]},
        5:{t:'Reports', k:[['₪12,480','This month'],['₪10,920','Last month'],['+14%','Change']], h:['Month','Orders','Revenue','Change'], r:[['Kislev','46','₪12,480','+14%'],['Cheshvan','41','₪10,920','+6%'],['Tishrei','38','₪10,300','-3%'],['Elul','39','₪10,610','+2%']]}
      }},
      1:{home:1, v:{
        0:{t:'Overview', k:[['₪31,200','Raised this month'],['42','Donations'],['2','Receipts pending']], h:['Area','Status','Details',''], r:[['Donations','42 this month','₪31,200',''],['Donors','67 registered','3 new',''],['Receipts','2 pending','Sent on WhatsApp',''],['Campaigns','3 active','Food baskets leads','']]},
        2:{t:'Donors', k:[['67','Donors'],['3','New this month'],['12','Standing orders']], h:['Donor','Donations','Total','Type'], r:[['Moshe L.','6','₪2,400','pill:Standing order:paid'],['Avraham G.','3','₪540','pill:One-time:prep'],['David P.','4','₪1,000','pill:Standing order:paid'],['Sarah K.','1','₪180','pill:One-time:prep']]},
        3:{t:'Receipts', k:[['40','Sent'],['2','Pending'],['1','Missing details']], h:['Receipt','Donor','Amount','Status'], r:[['#2041','Moshe L.','₪500','pill:Sent:paid'],['#2040','Avraham G.','₪180','pill:Sent:paid'],['#2039','Anonymous','₪360','pill:Missing details:wait'],['#2038','David P.','₪250','pill:Pending:prep']]},
        4:{t:'Campaigns', k:[['3','Active campaigns'],['62%','Food baskets'],['₪31,200','Raised this month']], h:['Campaign','Goal','Raised','Progress'], r:[['Food baskets','₪30,000','₪18,600','62%'],['Gemach','₪20,000','₪8,200','41%'],['General','₪15,000','₪3,600','24%'],['Winter clothes','₪8,000','₪1,200','15%']]},
        5:{t:'Reports', k:[['₪31,200','This month'],['₪27,400','Last month'],['+14%','Change']], h:['Month','Donations','Amount','Change'], r:[['Kislev','42','₪31,200','+14%'],['Cheshvan','39','₪27,400','+5%'],['Tishrei','51','₪26,100','+21%'],['Elul','33','₪21,500','-4%']]}
      }},
      2:{home:1, v:{
        0:{t:'Overview', k:[['12','Shifts this week'],['2','Swaps pending'],['1','Open shifts']], h:['Area','Status','Details',''], r:[['Schedule','12 shifts','This week',''],['Staff','8 on team','6 scheduled',''],['Swaps','2 pending','Moshe, Ruth',''],['Attendance','94%','This week','']]},
        2:{t:'Staff', k:[['8','On team'],['6','Scheduled this week'],['1','On leave']], h:['Staff member','Role','Shifts','Status'], r:[['Danny','Warehouse','3','pill:Active:paid'],['Moshe','Driver','2','pill:Active:paid'],['Yossi','Warehouse','3','pill:Active:paid'],['Ruth','Office','1','pill:On leave:wait']]},
        3:{t:'Swaps', k:[['2','Pending'],['3','Approved this month'],['1','Declined']], h:['Day','Requested by','Replacement','Status'], r:[['Tue','Moshe','Yossi','pill:Pending:wait'],['Thu','Ruth','Danny','pill:Pending:wait'],['Mon','Danny','Moshe','pill:Approved:paid'],['Sun','Yossi','Ruth','pill:Declined:prep']]},
        4:{t:'Attendance', k:[['94%','Attendance this week'],['1','Late'],['0','Absences']], h:['Staff member','Day','Clock-in','Status'], r:[['Danny','Mon','07:58','pill:On time:paid'],['Moshe','Mon','08:12','pill:Late:wait'],['Yossi','Tue','07:55','pill:On time:paid'],['Ruth','Wed','08:00','pill:On time:paid']]},
        5:{t:'Reports', k:[['48','Shifts this month'],['6','Swaps'],['94%','Attendance']], h:['Week','Shifts','Swaps','Attendance'], r:[['Week 1','12','1','96%'],['Week 2','12','2','92%'],['Week 3','12','2','94%'],['Week 4','12','1','95%']]}
      }}
    }
  };
  const DATA=(en?T.en:T.he);
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const cell=(c,i)=>{
    if(typeof c==='string' && c.startsWith('pill:')){ const [,txt,cls]=c.split(':'); return '<span class="pill '+cls+'">'+esc(txt)+'</span>'; }
    return i===0 ? '<span class="cu">'+esc(c)+'</span>' : '<span>'+esc(c)+'</span>';
  };
  const viewHtml=v=>'<div class="dhead"><div class="dh4">'+esc(v.t)+'</div></div>'
    +'<div class="dkpis">'+v.k.map(k=>'<div class="dk"><b>'+esc(k[0])+'</b><span>'+esc(k[1])+'</span></div>').join('')+'</div>'
    +'<div class="dtable"><div class="dr dth">'+v.h.map(h=>'<span>'+esc(h)+'</span>').join('')+'</div>'
    +v.r.map((r,n)=>'<div class="dr" style="--i:'+n+'">'+r.map(cell).join('')+'</div>').join('')+'</div>';

  const wins=[...dash.querySelectorAll('.dwin')];
  wins.forEach(win=>{
    const di=+win.getAttribute('data-i');
    const side=win.querySelector('.dside');
    const main=win.querySelector('.dmain');
    if(!side||!main||!DATA[di]) return;
    side.querySelectorAll('.dn').forEach((n,k)=>{
      n.setAttribute('role','button');
      n.setAttribute('tabindex','0');
      n.setAttribute('aria-pressed', n.classList.contains('on') ? 'true':'false');
      n.dataset.k=k;
    });
    side.dataset.home=[...side.querySelectorAll('.dn')].findIndex(n=>n.classList.contains('on'));
    // stack: original content + generated views share one grid cell
    const stack=document.createElement('div');
    stack.className='dstack';
    const home=document.createElement('div');
    home.className='dview is-shown';
    home.dataset.k=side.dataset.home;
    while(main.firstChild) home.appendChild(main.firstChild);
    stack.appendChild(home);
    Object.keys(DATA[di].v).forEach(k=>{
      const d=document.createElement('div');
      d.className='dview';
      d.dataset.k=k;
      d.innerHTML=viewHtml(DATA[di].v[k]);
      stack.appendChild(d);
    });
    main.appendChild(stack);
  });

  const stopAuto=()=>{ const c=window.srulikHeroCarousel; if(c && c.stop) c.stop(); };
  const select=(side,k)=>{
    const win=side.closest('.dwin');
    const items=[...side.querySelectorAll('.dn')];
    if(k<0||k>=items.length) return;
    items.forEach((n,i)=>{ n.classList.toggle('on', i===k); n.setAttribute('aria-pressed', i===k?'true':'false'); });
    win.querySelectorAll('.dview').forEach(v=>v.classList.toggle('is-shown', +v.dataset.k===k));
    // keep the tapped category visible inside the horizontally scrollable row (row only, never the page)
    const n=items[k];
    if(side.scrollWidth>side.clientWidth+1){
      const sr=side.getBoundingClientRect(), nr=n.getBoundingClientRect();
      if(nr.left<sr.left || nr.right>sr.right) side.scrollLeft += (nr.left+nr.width/2)-(sr.left+sr.width/2);
    }
  };
  const syncClones=(win,k)=>{
    const di=win.getAttribute('data-i');
    wins.forEach(w=>{ if(w!==win && w.getAttribute('data-i')===di){ const s=w.querySelector('.dside'); if(s) select(s,k); } });
  };
  const onPick=dn=>{
    const side=dn.closest('.dside'); const win=side.closest('.dwin');
    const y=y0();
    stopAuto();
    const k=+dn.dataset.k;
    select(side,k); syncClones(win,k);
    keepScroll(y);
  };
  dash.addEventListener('click',e=>{
    const dn=e.target.closest('.dside .dn');
    if(dn){ e.preventDefault(); onPick(dn); return; }
    if(e.target.closest('.dtab')) stopAuto();
  });
  dash.addEventListener('keydown',e=>{
    const dn=e.target.closest && e.target.closest('.dside .dn');
    if(!dn) return;
    if(e.key==='Enter'||e.key===' '){ e.preventDefault(); onPick(dn); }
  });
  // pause the row's own motion / demo rotation on any touch or pointer interaction with the demo
  dash.addEventListener('pointerdown',()=>stopAuto(),{passive:true});
  // hero tabs: when the demo changes, nothing to reset (each window keeps its own category)
  if(dash.getAttribute('role')==='img'){ dash.setAttribute('role','group'); }
})();
</script>
<script>
/* v114f: in-page nav links (mobile menu + desktop nav + footer) scroll smoothly to the section,
   landing below the fixed header. The mobile menu is closed and its scroll lock released first.
   Instant jump when prefers-reduced-motion. Contact links keep opening the contact modal. */
(()=>{
  const root=document.documentElement;
  const rm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||root.classList.contains('a11y-st');
  document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    const a=e.target.closest && e.target.closest('a[href^="#"]');
    if(!a || a.closest('#cmodal') || a.classList.contains('skip')) return;
    const id=a.getAttribute('href').slice(1);
    if(!id || id==='contact' || id==='cform' || id==='cmodal' || a.classList.contains('js-open-contact')) return;
    const el=document.getElementById(id);
    if(!el) return;
    e.preventDefault();
    e.stopPropagation();
    const fromMenu=!!a.closest('#mmenu');
    if(fromMenu && window.srulikMenu) window.srulikMenu.close();
    document.querySelectorAll('#services,#how,#tech,#about,#faq,#contact,.photo').forEach(n=>{n.style.contentVisibility='visible'});
    if(location.hash!=='#'+id) history.pushState(null,'','#'+id);
    const go=()=>{
      if(typeof window.srulikSyncSheets==='function') window.srulikSyncSheets();
      const hdr=parseFloat(getComputedStyle(root).getPropertyValue('--hdr'))||0;
      // #top is the fixed header itself: its rect is viewport-relative, so go to the very top
      const tgt=()=> id==='top' ? 0 : Math.max(0, Math.round(el.getBoundingClientRect().top+scrollY-hdr));
      const y=tgt();
      window.scrollTo({top:y, behavior: rm() ? 'auto' : 'smooth'});
      // keep the landing exact if late layout (fonts/images) shifts the section
      if(!rm()) setTimeout(()=>{ const y2=tgt(); if(Math.abs(y2-scrollY)>2 && Math.abs(scrollY-y)<3) window.scrollTo({top:y2,behavior:'auto'}); }, 900);
    };
    if(fromMenu) requestAnimationFrame(()=>requestAnimationFrame(go)); else go();
    if(!el.hasAttribute('tabindex')) el.setAttribute('tabindex','-1');
    try{ el.focus({preventScroll:true}); }catch(_){}
  }, true);
})();
</script>

<script>
/* v114g2: drawer labels - small nav label above the links and a bottom contact block title. */
(()=>{
  const m=document.getElementById('mmenu');
  if(!m || m.querySelector('.mm-bottom')) return;
  const en=document.documentElement.lang==='en';
  const nav=m.querySelector('nav');
  const act=m.querySelector('.mm-act');
  if(act){
    const box=document.createElement('div');
    box.className='mm-bottom';
    const t=document.createElement('div');
    t.className='mm-bottom-title';
    t.textContent=en?'Talk to me':'\u05d3\u05d1\u05e8\u05d5 \u05d0\u05d9\u05ea\u05d9';
    m.insertBefore(box, act);
    box.appendChild(t);
    box.appendChild(act);
    /* v114k: quiet drawer footer (logo, existing footer tagline, accessibility + privacy links) */
    if(!m.querySelector('.mm-foot')){
      const foot=document.createElement('div');
      foot.className='mm-foot';
      const logo=document.getElementById('flogo')||document.getElementById('hlogo');
      if(logo){
        const img=document.createElement('img');
        img.className='mm-foot-logo'; img.src=logo.getAttribute('src');
        img.alt=en?'Srulik Shvadron':'\u05e9\u05e8\u05d5\u05dc\u05d9\u05e7 \u05e9\u05d5\u05d5\u05d3\u05e8\u05d5\u05df';
        img.width=769; img.height=443; img.decoding='async';
        foot.appendChild(img);
      }
      const tag=document.createElement('p');
      tag.className='mm-foot-tag';
      const ft=document.querySelector('footer .ftag');
      tag.textContent=ft?ft.textContent.trim():'';
      foot.appendChild(tag);
      const ln=document.createElement('nav');
      ln.className='mm-foot-links';
      ln.setAttribute('aria-label', en?'Information':'\u05de\u05d9\u05d3\u05e2');
      const items=en?[['/en/accessibility','Accessibility statement'],['/en/privacy','Privacy policy']]
                     :[['/accessibility','\u05d4\u05e6\u05d4\u05e8\u05ea \u05e0\u05d2\u05d9\u05e9\u05d5\u05ea'],['/privacy','\u05de\u05d3\u05d9\u05e0\u05d9\u05d5\u05ea \u05e4\u05e8\u05d8\u05d9\u05d5\u05ea']];
      items.forEach(([h,t])=>{ const a=document.createElement('a'); a.href=h; a.textContent=t; ln.appendChild(a); });
      foot.appendChild(ln);
      m.appendChild(foot);
    }
    const lang=m.querySelector('.mm-lang');
    const tel=act.querySelector('.btn-tel');
    if(lang||tel){
      const row=document.createElement('div');
      row.className='mm-row2';
      box.appendChild(row);
      if(tel) row.appendChild(tel);
      if(lang) row.appendChild(lang);
    }
  }
})();
</script>
<script>
/* v114 android: ONE controller for the floating buttons (mobile WhatsApp + accessibility).
   Hide after ~30px accumulated scroll DOWN, show after ~30px accumulated scroll UP, anywhere on the page
   (including over the footer). Accumulator resets on direction change. Always shown near the top (120px).
   Hidden while the mobile menu is open. Kept visible while the accessibility panel is open or a float has
   keyboard focus; any Tab press brings them back. Hidden floats are inert.
   Scroll events within 150ms after a resize / visualViewport resize (URL bar) are ignored; resize itself
   never changes visibility. Show/hide is one transform+opacity transition on the wrapper; visibility:hidden
   is applied only after the hide transition ends (class floats-gone) and removed before showing. */
(()=>{
  const root=document.documentElement;
  const a11y=document.getElementById('a11y');
  const fabWrap=document.querySelector('aside.fab-lm');
  const a11yBtn=document.getElementById('a11yBtn');
  const menu=document.getElementById('mmenu');
  if(!a11y && !fabWrap) return;
  const DIST=10, TOP=120, RESIZE_QUIET=150, HIDE_MS=200;
  const floats=[a11y,fabWrap].filter(Boolean);
  const mobileMQ=matchMedia('(max-width:900px)');
  let hidden=false, kb=false, menuWasOpen=false, beforeMenu=false;
  let lastY=Math.max(0,scrollY), acc=0, dir=0, raf=0, quietUntil=0, goneT=0;
  const inFloat=el=>!!(el && el.closest && el.closest('.a11y, .fab-lm, .fab'));
  const a11yOpen=()=>!!(a11yBtn && a11yBtn.getAttribute('aria-expanded')==='true');
  const menuOpen=()=>root.classList.contains('menu-open') || !!(menu && !menu.hidden && menu.classList.contains('is-open'));
  const focusInside=()=>inFloat(document.activeElement) && document.activeElement!==document.body;
  const setGone=on=>{ clearTimeout(goneT); floats.forEach(el=>el.classList.toggle('floats-gone',on)); };
  const apply=h=>{
    if(h===hidden) return;
    hidden=h;
    if(h){
      root.classList.add('floats-hide');
      floats.forEach(el=>el.setAttribute('inert',''));
      clearTimeout(goneT);
      goneT=setTimeout(()=>{ if(hidden) floats.forEach(el=>el.classList.add('floats-gone')); }, HIDE_MS+40);
    }else{
      setGone(false); /* visible again before the show transition starts */
      floats.forEach(el=>el.removeAttribute('inert'));
      void root.offsetWidth;
      root.classList.remove('floats-hide');
    }
  };
  /* decide from non-scroll conditions; dirMove: -1 up, +1 down, 0 none */
  const decide=dirMove=>{
    const y=Math.max(0,scrollY);
    if(!mobileMQ.matches){ apply(false); return; }
    const mo=menuOpen();
    if(mo){ if(!menuWasOpen){ menuWasOpen=true; beforeMenu=hidden; } apply(true); return; }
    if(menuWasOpen){ menuWasOpen=false; apply(beforeMenu); if(y<TOP) apply(false); return; }
    if(a11yOpen() || focusInside() || kb){ apply(false); return; }
    if(y<TOP){ apply(false); return; }
    if(dirMove>0) apply(true);
    else if(dirMove<0) apply(false);
  };
  const onScroll=()=>{
    raf=0;
    const y=Math.max(0,scrollY);
    if(root.classList.contains('menu-locked') || document.body.style.position==='fixed'){ lastY=y; return; }
    if(performance.now()<quietUntil){ lastY=y; acc=0; dir=0; return; } /* URL-bar / viewport resize: ignore */
    const dy=y-lastY; lastY=y;
    if(Math.abs(dy)<1) return;
    const d=dy>0?1:-1;
    if(d!==dir){ dir=d; acc=0; }
    acc+=Math.abs(dy);
    if(acc>=DIST){ decide(d); }
    else decide(0);
  };
  addEventListener('scroll',onScroll,{passive:true});
  const onResize=()=>{ quietUntil=performance.now()+RESIZE_QUIET; lastY=Math.max(0,scrollY); acc=0; dir=0; };
  addEventListener('resize',onResize,{passive:true});
  if(window.visualViewport) visualViewport.addEventListener('resize',onResize,{passive:true});
  addEventListener('keydown',e=>{
    if(e.key!=='Tab' || menuOpen()) return;
    if(kb) return;
    kb=true; decide(0);
  }, true);
  addEventListener('pointerdown',e=>{ if(kb && !inFloat(e.target)){ kb=false; } }, true);
  addEventListener('focusin',e=>{ if(inFloat(e.target)) decide(0); });
  addEventListener('focusout',()=>setTimeout(()=>decide(0),0));
  if(a11yBtn) new MutationObserver(()=>decide(0)).observe(a11yBtn,{attributes:true,attributeFilter:['aria-expanded']});
  new MutationObserver(()=>decide(0)).observe(root,{attributes:true,attributeFilter:['class']});
  if(menu) new MutationObserver(()=>decide(0)).observe(menu,{attributes:true,attributeFilter:['hidden','class']});
  mobileMQ.addEventListener('change',()=>{ lastY=Math.max(0,scrollY); acc=0; dir=0; decide(0); });
  decide(0);
})();
</script>
