"""v9 preview copy: hero dashboard demo, 3-step start, objection-led FAQ. Merged into T (copy_v8) for both languages."""
from copy_v8 import T
V9 = {
'he': {
 # header: short, one primary CTA
 'nav': [('#services','תחומי פעילות'),('#how','איך מתחילים'),('#about','אודות'),('#faq','שאלות נפוצות')],
 'sample': 'תצוגת דמו. נתונים לדוגמה בלבד.',
 'dash_aria': 'תצוגת דמו של מערכת ניהול מותאמת: הזמנות, לקוחות, מלאי וחיוב, עם נתונים לדוגמה בלבד.',
 'dash_title': 'מערכת ניהול',
 'dash_demo': 'דמו',
 'dash_nav': ['סקירה','הזמנות','לקוחות','מלאי','חיוב','דוחות'],
 'dash_h': 'הזמנות',
 'dash_new': 'הזמנה חדשה',
 'dash_kpi': [('הזמנות פתוחות','3'),('ממתינות לתשלום','2'),('מלאי נמוך','1')],
 'dash_cols': ['הזמנה','לקוח','סטטוס','חיוב'],
 'dash_rows': [('#1041','לקוח א׳',('בהכנה','prep'),('ממתין לתשלום','wait')),('#1040','לקוח ב׳',('מוכנה למשלוח','ready'),('שולם','paid')),('#1039','לקוח ג׳',('בהכנה','prep'),('ממתין לתשלום','wait')),('#1038','לקוח ד׳',('נמסרה','done'),('שולם','paid'))],
 'dash_stock': 'מלאי',
 'dash_items': [('פריט א׳',78,''),('פריט ב׳',52,''),('פריט ג׳',14,'מלאי נמוך')],
 'dash_feed': 'פעילות אחרונה',
 'dash_feed_items': ['הזמנה #1041 נקלטה','קבלה הופקה להזמנה #1038','התראת מלאי: פריט ג׳'],
 # how we start
 'howk': '05 · איך מתחילים',
 'howh': 'איך מתחילים',
 'how3': [
  ('אתם','מספרים איך העבודה מתנהלת','מה עובד היום, איפה זה נתקע ומי צריך להשתמש בזה. מזה יוצאים אפיון וסקיצה, ואתם מאשרים אותם לפני שנכתבת שורת קוד.'),
  ('אני','בונה ומטמיע','אני בונה את המערכת סביב התהליכים שלכם, מחבר אותה לכלים שכבר בשימוש, ומעביר את הצוות לעבוד איתה בהדרגה, לצד העבודה השוטפת.'),
  ('אתם מקבלים','מערכת שהצוות עובד איתה','הקוד והנתונים בבעלותכם. אחרי ההטמעה אני ממשיך ללוות: תחזוקה, תיקונים ושיפורים לפי הצורך.'),
 ],
 'howl': '',
 # FAQ
 'faqk': '08 · שאלות נפוצות',
 'faqh': 'לפני שמתחילים, <span class="g">כדאי לשאול.</span>',
 'faq': [
  ('למה לא לבנות את זה לבד, עם Claude או כלי בינה מלאכותית אחר?',
   ['אפשר, ובתוך שעות מקבלים אב-טיפוס שנראה טוב. אבל מערכת שהעסק רץ עליה היא עניין אחר. צריך להבין מה לבנות מלכתחילה, להעלות אותה נכון (הרשאות, אבטחת מידע, חיבור לכלים הקיימים), לגרום לעובדים להשתמש בה, ושיהיה מי שאחראי כשמשהו נשבר.',
    'אני לא מוכר קוד. אני לוקח אחריות על מערכת שעובדת בעסק שלכם.']),
  ('כמה זה עולה, ואיך מתמחרים?',
   ['אין מחירון, כי אין שתי מערכות זהות. המחיר נקבע לפי היקף העבודה, אחרי שיחת היכרות ואפיון. מה שמסכמים בהתחלה הוא מה שיש בסוף, ושום דבר לא מתחיל לפני שאמרתם כן.']),
  ('אנחנו עובדים עם אקסל ווואטסאפ. למה לשנות?',
   ['אם זה עובד לכם, אין סיבה למהר. הזמן לחשוב על מערכת הוא כשהמידע מתפזר, כשטעויות חוזרות, או כשרק אדם אחד יודע איפה הכול. בשיחת ההיכרות אגיד לכם בכנות אם זה כבר שווה את זה.']),
  ('ומה אם הצרכים משתנים?',
   ['זה צפוי, ארגונים משתנים. המערכת נבנית כך שאפשר להרחיב אותה: להוסיף מסך, שדה, משתמשים או חיבור. אחרי ההטמעה אני ממשיך ללוות, ושינויים נעשים בתיאום איתכם.']),
  ('של מי המערכת והנתונים?',
   ['שלכם. הקוד והנתונים בבעלותכם, ואין חוזה שנועל אתכם אליי. כל אחד רואה רק את מה שהתפקיד שלו דורש, והנתונים מוצפנים ומגובים.']),
  ('צריך ידע טכני?',
   ['לא. אתם מכירים את העבודה שלכם, ואת הצד הטכני אני לוקח. המערכת נבנית כך שמי שאין לו רקע טכני יכול לעבוד איתה, והצוות מקבל הדרכה בהטמעה.']),
 ],
 'ck': '09 · יצירת קשר',
},
'en': {
 'nav': [('#services','Areas of work'),('#how','How we start'),('#about','About'),('#faq','FAQ')],
 'sample': 'Demo view. Sample data only.',
 'dash_aria': 'Demo view of a custom management system: orders, customers, stock and billing, with sample data only.',
 'dash_title': 'Management system',
 'dash_demo': 'Demo',
 'dash_nav': ['Overview','Orders','Customers','Stock','Billing','Reports'],
 'dash_h': 'Orders',
 'dash_new': 'New order',
 'dash_kpi': [('Open orders','3'),('Awaiting payment','2'),('Low stock','1')],
 'dash_cols': ['Order','Customer','Status','Billing'],
 'dash_rows': [('#1041','Customer A',('In preparation','prep'),('Awaiting payment','wait')),('#1040','Customer B',('Ready to ship','ready'),('Paid','paid')),('#1039','Customer C',('In preparation','prep'),('Awaiting payment','wait')),('#1038','Customer D',('Delivered','done'),('Paid','paid'))],
 'dash_stock': 'Stock',
 'dash_items': [('Item A',78,''),('Item B',52,''),('Item C',14,'Low stock')],
 'dash_feed': 'Recent activity',
 'dash_feed_items': ['Order #1041 received','Receipt issued for order #1038','Stock alert: Item C'],
 'howk': '05 · How we start',
 'howh': 'How we start',
 'how3': [
  ('You','Tell me how the work runs','What works today, where it gets stuck, and who needs to use it. From that comes a specification and a sketch, and you approve both before a line of code is written.'),
  ('Me','Build and roll out','I build the system around your processes, connect it to the tools you already use, and move the team onto it gradually, alongside the day-to-day work.'),
  ('You get','A system the team works with','The code and the data are yours. After rollout I keep supporting it: maintenance, fixes and improvements as needed.'),
 ],
 'howl': '',
 'faqk': '08 · FAQ',
 'faqh': 'Before you start, <span class="g">it is worth asking.</span>',
 'faq': [
  ('Why not build this myself, with Claude or another AI tool?',
   ['You can, and within hours you will have a prototype that looks good. But a system your business runs on is a different matter. Someone has to understand what to build in the first place, deploy it properly (permissions, data security, integrations with your existing tools), get the staff to use it, and be accountable when something breaks.',
    'I do not sell code. I take responsibility for a system that works in your business.']),
  ('How much does it cost, and how is it quoted?',
   ['There is no price list, because no two systems are alike. The price is set by the scope of the work, after an intro call and a specification. What we agree at the start is what you get at the end, and nothing begins before you say yes.']),
  ('We run on Excel and WhatsApp. Why change?',
   ['If it works for you, there is no reason to rush. The time to think about a system is when information gets scattered, mistakes repeat, or only one person knows where everything is. On the intro call I will tell you honestly whether it is worth it yet.']),
  ('What if our needs change?',
   ['They will, organizations change. The system is built to be extended: a new screen, a field, more users or another connection. After rollout I keep supporting it, and changes are made together with you.']),
  ('Who owns the system and the data?',
   ['You do. The code and the data are yours, and there is no contract that locks you to me. Everyone sees only what their role requires, and the data is encrypted and backed up.']),
  ('Do we need technical knowledge?',
   ['No. You know your work, and I take care of the technical side. The system is built so that people without a technical background can use it, and the team is trained during rollout.']),
 ],
 'ck': '09 · Contact',
},
}
for l,d in V9.items(): T[l].update(d)

# ====================== v9.1 revisions (user + reviewer feedback) ======================
from copy_v8 import SIT
V91 = {
'he': {
 'title': 'שרוליק שוודרון | מערכות תוכנה מותאמות לעסקים, לעמותות וליזמים',
 'desc': 'מערכות תוכנה מותאמות לעסקים, לעמותות וליזמים: הזמנות, גבייה, משמרות, מלאי, תרומות ודוחות במערכת אחת. אפיון · פיתוח · הטמעה · ליווי.',
 'trust': ['אפיון וסקיצה לפני פיתוח', 'ליווי אחרי ההטמעה'],
 'sample': 'תצוגת דמו. נתוני דוגמה.',
 'dash_rows': [('#1041','גן הילדים',('בהכנה','prep'),('ממתין לתשלום','wait')),('#1040','מרכז קהילתי',('מוכנה למשלוח','ready'),('שולם','paid')),('#1039','מסעדה',('בהכנה','prep'),('ממתין לתשלום','wait')),('#1038','חנות הפינה',('נמסרה','done'),('שולם','paid'))],
 'dash_items': [('קמח',78,''),('שמן',52,''),('אריזות',14,'מלאי נמוך')],
 'dash_feed_items': ['הזמנה #1041 נקלטה','קבלה הופקה להזמנה #1038','התראת מלאי: אריזות'],
 's2h': 'איפה <span class="g">העבודה נתקעת.</span>',
 'ci': {'file':'לקוחות_סופי_2','ext':'xlsx','upd':'עודכן לפני 3 שבועות','ask':'איפה הקובץ המעודכן?','n1':'להתקשר לדוד,<br>מחכה לתשובה','n2':'הזמנה 481<br>שולמה?','grp':'קבוצת העסק','unread':'214 הודעות שלא נקראו','m1':'מי טיפל בלקוח מהבוקר?','m2':'זה לא אצלי, תשאלו את רונית','cap':'כך זה נראה כשהעבודה מפוזרת בין קבצים, פתקים והודעות. איור להמחשה, עם נתוני דוגמה.'},
 's2l': 'אלה המצבים שמנהלים מתארים בשיחה הראשונה, וכך הם נראים אחרי שהמערכת במקום.',
 'golive': '',
 'sample_note': 'המסכים להמחשה בלבד, עם נתוני דוגמה.',
 'nf_t': 'המצב שלכם לא ברשימה?',
 'nf_p': 'ספרו לי איך העבודה מתנהלת היום, ונבדוק יחד מה אפשר לסדר.',
 'whyk': '03 · התאמה אישית',
 'whyh': 'מערכת שנבנית סביב <span class="g">הדרך שבה אתם עובדים.</span>',
 'whyl': 'היא מתחילה מהתהליכים שכבר עובדים אצלכם, ומתרחבת כשהארגון גדל.',
 'howk': '04 · התחלה',
 'techk': '05 · המערכת',
 'techh': 'מה כוללת המערכת',
 'techl': 'אתם עובדים עם מסך אחד פשוט. ההרשאות והחיבורים באחריותי.',
 'ai_t': 'בינה מלאכותית בתוך המערכת',
 'ai_p': 'היא עובדת על הנתונים שבמערכת, וההחלטות נשארות אצלכם.',
 'ai_caps': [('חיפוש בשפה חופשית','שואלים "מי עוד לא שילם החודש?" ומקבלים תשובה מתוך הנתונים.'),('מהודעה לפעולה','פנייה בוואטסאפ או במייל נרשמת כהזמנה, תשלום או משימה, ומועברת למי שמטפל בה.'),('קליטת מסמכים','חשבוניות וקבלות נקראות אוטומטית, והנתונים נכנסים למערכת בלי הקלדה.')],
 'sec_t': 'משתמשים והרשאות',
 'sec_p': 'מגדירים מי מנהל, מי עובד ומי צופה בלבד, וכל תפקיד רואה את המסכים שמתאימים לו.',
 'cl_t': 'זמינה מכל מקום',
 'cl_p': 'המערכת רצה בענן ונפתחת מכל מחשב וטלפון.',
 'abk': '06 · שרוליק שוודרון',
 'abh': 'הגעתי לתוכנה מהשטח.',
 'ab1': 'התחלתי כמנהל עבודה בחברת שליחויות: ניהול עובדים, מחסן ודיווחים, יום אחרי יום. שם ראיתי מקרוב כמה עולים לארגון תהליכים ידניים, בזמן, בטעויות ובכסף.',
 'ab2': 'היום אני מפתח מערכות תוכנה. אני נכנס לעבודה שלכם, מבין איך היא מתנהלת בפועל, ובונה את המערכת שחסרה. אני זמין, מכיר את הקהילה ומדבר בגובה העיניים.',
 'how3': [
  ('אתם','מספרים איך העבודה מתנהלת','מה עובד היום, איפה זה נתקע ומי צריך להשתמש בזה. מזה יוצאים אפיון וסקיצה, ואתם מאשרים אותם לפני שנכתבת שורת קוד.'),
  ('אני','בונה ומטמיע','אני בונה את המערכת סביב התהליכים שלכם, מחבר אותה לכלים שכבר בשימוש, ומעביר את הצוות לעבוד איתה בהדרגה, לצד העבודה השוטפת.'),
  ('אתם מקבלים','מערכת שהצוות עובד איתה','הצוות עובד במערכת ביום-יום. אחרי ההטמעה אני ממשיך ללוות: תחזוקה, תיקונים ושיפורים לפי הצורך.'),
 ],
 'faqk': '07 · שאלות ותשובות',
 'faqh': 'שאלות שכדאי לשאול <span class="g">לפני שמתחילים.</span>',
 'faq': [
  ('למה לא לבנות את זה לבד, עם Claude או כלי בינה מלאכותית אחר?',
   ['אפשר, ובתוך שעות מקבלים אב-טיפוס שנראה טוב. אבל מערכת שהעסק רץ עליה היא עניין אחר. צריך להבין מה לבנות מלכתחילה, להעלות אותה נכון (הרשאות, אבטחת מידע, חיבור לכלים הקיימים), לגרום לעובדים להשתמש בה, ושיהיה מי שאחראי כשמשהו נשבר.',
    'אני לא מוכר קוד. אני לוקח אחריות על מערכת שעובדת בעסק שלכם.']),
  ('כמה זה עולה?',
   ['המחיר תלוי בהיקף. אחרי שיחת היכרות תקבלו הצעת מחיר כתובה ומסודרת, לפני שמתחילים.']),
  ('אנחנו עובדים עם אקסל ווואטסאפ. למה לשנות?',
   ['אם זה עובד לכם, אין סיבה למהר. כדאי לחשוב על מערכת כשהמידע מתפזר, כשטעויות חוזרות, או כשרק אדם אחד יודע איפה הכול. בשיחת ההיכרות אגיד לכם בכנות אם זה כבר שווה את זה.']),
  ('ומה אם הצרכים משתנים?',
   ['זה צפוי. אפשר להוסיף מסכים, שדות, משתמשים וחיבורים, ואחרי ההטמעה אני ממשיך ללוות את המערכת.']),
  ('מה קורה עם הנתונים שלנו?',
   ['הנתונים של הארגון הם שלכם, ואפשר לקבל אותם בייצוא. הגישה אליהם נקבעת לפי תפקיד.']),
  ('צריך ידע טכני?',
   ['לא. אתם מכירים את העבודה שלכם, ואת הצד הטכני אני לוקח עליי. הצוות מקבל הדרכה בהטמעה.']),
 ],
 'ck': '08 · יצירת קשר',
 'ch': 'ספרו לי <span class="g">מה מעכב אתכם.</span>',
 'csub': 'וואטסאפ או טופס, מה שנוח לכם.',
 'ctrust': [('מענה אישי','כשאתם כותבים, אני זה שעונה.'),('הסבר פשוט','אני מסביר מה בונים ולמה, בלי ז׳רגון, כך שאפשר להחליט בביטחון.'),('בלי הפתעות','מה שמוסכם בהתחלה הוא מה שנבנה, ושום דבר לא מתחיל לפני שאישרתם.')],
 'wa_p': 'הדרך הקצרה ביותר: כותבים שורה אחת.',
 'after': 'אחזור אליכם לפי הפרטים שהשארתם.',
 'f_note': '',
 'foot_copy': '© שרוליק שוודרון',
 'foot_preview': 'גרסת תצוגה מקדימה',
 'foot_tag': 'מהשיחה הראשונה ועד מערכת שעובדת.',
},
'en': {
 'title': 'Srulik Shvadron | Custom software systems for businesses, nonprofits and entrepreneurs',
 'desc': 'Custom software systems for businesses, nonprofits and entrepreneurs: orders, collections, shifts, inventory, donations and reports in one system. Specification · Development · Implementation · Support.',
 'trust': ['Specification and a sketch before development', 'Support after rollout'],
 'sample': 'Demo view. Sample data.',
 'dash_rows': [('#1041','Kindergarten',('In preparation','prep'),('Awaiting payment','wait')),('#1040','Community center',('Ready to ship','ready'),('Paid','paid')),('#1039','Restaurant',('In preparation','prep'),('Awaiting payment','wait')),('#1038','Corner shop',('Delivered','done'),('Paid','paid'))],
 'dash_items': [('Flour',78,''),('Oil',52,''),('Packaging',14,'Low stock')],
 'dash_feed_items': ['Order #1041 received','Receipt issued for order #1038','Stock alert: packaging'],
 's2h': 'Where the work <span class="g">gets stuck.</span>',
 'ci': {'file':'clients_final_2.xlsx','upd':'Updated 3 weeks ago','ask':'Where is the updated file?','n1':'Call David,<br>waiting for a reply','n2':'Order 481,<br>paid?','grp':'Business group','unread':'214 unread messages','m1':'Who handled this morning\'s client?','m2':'Not me, ask Ronit','cap':'This is what it looks like when the work is spread across files, notes and messages. Illustration with sample data.'},
 's2l': 'These are the situations managers describe on the first call, and how they look once the system is in place.',
 'golive': '',
 'sample_note': 'The screens are illustrative, with sample data.',
 'nf_t': 'Your situation is not on the list?',
 'nf_p': 'Tell me how the work runs today, and we will work out together what can be put in order.',
 'whyk': '03 · Tailored to you',
 'whyh': 'A system built around <span class="g">the way you work.</span>',
 'whyl': 'It starts from the processes that already work for you, and expands as the organization grows.',
 'howk': '04 · Getting started',
 'techk': '05 · The system',
 'techh': 'What the system includes',
 'techl': 'You work with one simple screen. Permissions and integrations are my responsibility.',
 'ai_t': 'AI inside the system',
 'ai_p': 'It works on the data in the system, and the decisions stay with you.',
 'ai_caps': [('Plain-language search','Ask "who hasn’t paid this month?" and get the answer from your own data.'),('From message to action','A request on WhatsApp or email is recorded as an order, payment or task, and passed to whoever handles it.'),('Document capture','Invoices and receipts are read automatically, and the data enters the system without typing.')],
 'sec_t': 'Users and permissions',
 'sec_p': 'You define who manages, who works and who only views, and each role sees the screens that fit it.',
 'cl_t': 'Available anywhere',
 'cl_p': 'The system runs in the cloud and opens on any computer or phone.',
 'abk': '06 · Srulik Shvadron',
 'abh': 'I came to software from the field.',
 'ab1': 'I started as an operations supervisor at a courier company: managing workers, a warehouse and reporting, day after day. There I saw firsthand what manual processes cost an organization in time, errors and money.',
 'ab2': 'Today I build software systems. I step into your work, understand how it actually runs, and build the system that is missing. I am available, familiar with the community, and straightforward to work with.',
 'how3': [
  ('You','Tell me how the work runs','What works today, where it gets stuck, and who needs to use it. From that come a specification and a sketch, and you approve both before a line of code is written.'),
  ('Me','Build and roll out','I build the system around your processes, connect it to the tools you already use, and move the team onto it gradually, alongside the day-to-day work.'),
  ('You get','A system the team works with','The team uses the system day to day. After rollout I keep supporting it: maintenance, fixes and improvements as needed.'),
 ],
 'faqk': '07 · Q&A',
 'faqh': 'Questions worth asking <span class="g">before you start.</span>',
 'faq': [
  ('Why not build this myself, with Claude or another AI tool?',
   ['You can, and within hours you will have a prototype that looks good. But a system your business runs on is a different matter. Someone has to understand what to build in the first place, deploy it properly (permissions, data security, integrations with your existing tools), get the staff to use it, and be accountable when something breaks.',
    'I do not sell code. I take responsibility for a system that works in your business.']),
  ('How much does it cost?',
   ['The price depends on scope. After an intro call you will receive a clear written quote, before anything starts.']),
  ('We run on Excel and WhatsApp. Why change?',
   ['If it works for you, there is no reason to rush. A system is worth considering when information gets scattered, mistakes repeat, or only one person knows where everything is. On the intro call I will tell you honestly whether it is worth it yet.']),
  ('What if our needs change?',
   ['That is expected. Screens, fields, users and connections can be added, and after rollout I keep supporting the system.']),
  ('What happens to our data?',
   ['The organization’s data is yours, and you can get it as an export. Access is set by role.']),
  ('Do we need technical knowledge?',
   ['No. You know your work, and I take care of the technical side. The team is trained during rollout.']),
 ],
 'ck': '08 · Contact',
 'ch': 'Tell me <span class="g">what holds you back.</span>',
 'csub': 'WhatsApp or the form, whichever suits you.',
 'ctrust': [('A personal answer','When you write, I am the one who answers.'),('A simple explanation','I explain what we are building and why, without jargon, so you can decide with confidence.'),('No surprises','What is agreed at the start is what gets built, and nothing begins before you approve.')],
 'wa_p': 'The shortest way: write a single line.',
 'after': 'I will get back to you using the details you left.',
 'f_note': '',
 'foot_copy': '© Srulik Shvadron',
 'foot_preview': 'Preview version',
 'foot_tag': 'From the first call to a working system.',
},
}
for l,d in V91.items(): T[l].update(d)
CARD = {
 'he': {'orders':'כל הזמנה נרשמת עם לקוח, פריט ותאריך, והצוות עובד מרשימה אחת.',
        'debts':'מסך אחד מראה כמה כל לקוח חייב, ותזכורת יוצאת בלחיצה.',
        'shifts':'הסידור מתפרסם ממקום אחד. עובדים מאשרים מהטלפון, והחלפות מתעדכנות בסידור.',
        'inventory':'כניסות ויציאות נרשמות, ומגיעה התראה כשפריט מתקרב לסוף. ההזמנה לספק מוכנה לשליחה.',
        'donations':'כל תרומה נרשמת פעם אחת, הקבלה מופקת אוטומטית, וההנהלה רואה כמה גויס ולאיזו מטרה.',
        'gemach':'כל הלוואה, ערב ותשלום מתועדים במקום אחד, והידע נשאר בארגון גם כשמי שניהל אותו עוזב.',
        'dist':'כל מסירה מאושרת במקום, והמשרד עוקב אחרי ההתקדמות משפחה אחרי משפחה.',
        'spec':'מתחילים באפיון קצר ובסקיצה, ומשם בונים גרסה ראשונה שאפשר להציג ולבדוק.'},
 'en': {'orders':'Every order is recorded with customer, item and date, and the team works from one list.',
        'debts':'One screen shows what each customer owes, and a reminder goes out in a click.',
        'shifts':'The schedule is published from one place. Employees confirm from their phones, and swaps update the schedule.',
        'inventory':'Stock in and out is recorded, and an alert arrives when an item runs low. The supplier order is ready to send.',
        'donations':'Each donation is recorded once, the receipt is issued automatically, and management sees how much was raised and for what.',
        'gemach':'Every loan, guarantor and payment is documented in one place, and the knowledge stays in the organization when the person who ran it leaves.',
        'dist':'Each delivery is confirmed on the spot, and the office follows progress family by family.',
        'spec':'It starts with a short specification and a sketch, and from there a first version you can present and test.'},
}
for l in SIT:
    SIT[l]=[(k,v,h,tg,tt,CARD[l][k]) for (k,v,h,tg,tt,ch) in SIT[l]]

# ====================== v9.2: review fixes + warm redesign copy ======================
V92 = {
'he': {
 'h1k': 'פתרונות תוכנה מותאמים לעסקים, לעמותות וליזמים',
 'h1m': 'מערכת אחת', 'h1r': 'במקום האקסלים, הפתקים וקבוצות הוואטסאפ.',
 'sub': 'השותף הטכנולוגי של עסקים, עמותות ויזמים שאין להם מחלקת פיתוח. אני לומד איך העבודה אצלכם מתנהלת בפועל, ובונה מערכת שהצוות באמת משתמש בה.',
 'trust': ['אפיון וסקיצה לפני פיתוח', 'ליווי אחרי ההטמעה'],
 'dtabs_label': 'דוגמאות למסכי מערכת',
 'dtabs': ['הזמנות ומלאי', 'תורמים וקבלות', 'משמרות צוות'],
 'dash_aria': 'דוגמאות למסכי מערכת מותאמת: הזמנות ומלאי, תורמים וקבלות, משמרות צוות. נתוני דוגמה בלבד.',
 'dashes': [
  {'title':'מערכת תרומות','h':'תרומות','new':'תרומה חדשה','nav':['סקירה','תרומות','תורמים','קבלות','קמפיינים','דוחות'],
   'kpi':[('גויסו החודש','₪31,200'),('תרומות','42'),('קבלות ממתינות','2')],
   'cols':['קבלה','תורם וסכום','קמפיין','סטטוס'],
   'rows':[('#2041','משה ל. · ₪500',('חלוקת סלים','prep'),('קבלה נשלחה','paid')),('#2040','אברהם ג. · ₪180',('חלוקת סלים','prep'),('קבלה נשלחה','paid')),('#2039','אנונימי · ₪360',('כללי','done'),('חסרים פרטים','wait')),('#2038','דוד פ. · ₪250',('גמ״ח','prep'),('קבלה נשלחה','paid'))],
   'stock':'יעדי קמפיינים','items':[('חלוקת סלים',62,''),('גמ״ח',41,''),('כללי',24,'')],
   'feed':'פעילות אחרונה','feed_items':['תרומה #2041 נקלטה','קבלה #2040 נשלחה בוואטסאפ','תורם אחד ממתין לפרטי קבלה']},
  {'title':'מערכת משמרות','h':'סידור שבועי','new':'משמרת חדשה','nav':['סקירה','סידור','עובדים','החלפות','נוכחות','דוחות'],
   'kpi':[('משמרות השבוע','12'),('החלפות ממתינות','2'),('משמרות פנויות','1')],
   'cols':['יום','עובד','משמרת','סטטוס'],
   'rows':[('ב׳','דני',('בוקר','prep'),('מאושר','paid')),('ג׳','משה',('ערב','prep'),('ביקש החלפה','wait')),('ד׳','יוסי',('בוקר','prep'),('מאושר','paid')),('ה׳','לא שובץ',('ערב','done'),('פנויה','wait'))],
   'stock':'איוש לפי יום','items':[('ב׳',100,''),('ג׳',70,'חסר עובד'),('ד׳',100,'')],
   'feed':'פעילות אחרונה','feed_items':['משה ביקש החלפה ליום ג׳','דני אישר את ההחלפה','הסידור נשלח לעובדים']},
 ],
 'howk': '03 · התחלה', 'howh': 'איך מתחילים',
 'howl': 'המערכת מתחילה ממה שכבר עובד אצלכם, ומתרחבת כשהארגון גדל.',
 'how3': [
  ('אתם','מספרים איך העבודה מתנהלת','מה עובד היום, איפה זה נתקע ומי צריך להשתמש בזה. מזה יוצאים אפיון וסקיצה, ואתם מאשרים אותם לפני שנכתבת שורת קוד.'),
  ('אני','בונה ומטמיע','אני בונה את המערכת סביב התהליכים שלכם, מחבר אותה לכלים שכבר בשימוש, ומעביר את הצוות לעבוד איתה בהדרגה, לצד העבודה השוטפת.'),
  ('אתם מקבלים','מערכת מוכנה לעבודה','הצוות עובד איתה ביום-יום, ואחרי ההטמעה אני ממשיך ללוות: תחזוקה, תיקונים ושיפורים לפי הצורך.'),
 ],
 'techk': '04 · המערכת', 'abk': '05 · שרוליק שוודרון', 'faqk': '06 · שאלות ותשובות', 'ck': '07 · יצירת קשר',
 'ab1': 'התחלתי כמנהל עבודה בחברת שליחויות: ניהול עובדים, מחסן ודיווחים, יום אחרי יום. שם ראיתי מקרוב איך נראית עבודה בלי מערכת. את דוח המשלוחים היומי הרכבנו ידנית, מתוך הודעות של הנהגים.',
 'ab2': 'היום אני מפתח מערכות תוכנה. אני נכנס לעבודה שלכם, מבין איך היא מתנהלת בפועל, ובונה את המערכת שחסרה. את עבודת הארגונים בקהילה אני מכיר מקרוב: גמ״חים, תרומות, חלוקות ומתנדבים.',
 'ctrust': [('מענה אישי','כשאתם כותבים, אני זה שעונה.'),('הסבר פשוט','אני מסביר מה בונים ולמה, בלי ז׳רגון, כך שאפשר להחליט בביטחון.'),('בלי הפתעות','מה שמוסכם בהתחלה הוא מה שנבנה.')],
 'brief': ['אתם מספרים איפה העבודה נתקעת','אני אומר בפשטות איזו מערכת הייתי בונה','מחליטים יחד אם ומתי מתחילים'],
 'nf_b': 'דברו איתי',
 'photo_alt': 'מדפי מחסן עמוסים בארגזים',
 'faq_excel': 'אם זה עובד לכם, אין סיבה למהר. כדאי לחשוב על מערכת כשהמידע מתפזר, כשטעויות חוזרות, או כשרק אדם אחד יודע איפה הכול. בשיחת ההיכרות אגיד לכם אם זה כבר שווה את זה.',
 'faq_price': 'המחיר תלוי בהיקף. אחרי שיחת היכרות תקבלו הצעת מחיר כתובה, לפני שמתחילים.',
},
'en': {
 'h1k': 'Custom software solutions for businesses, nonprofits and entrepreneurs',
 'h1m': 'One system', 'h1r': 'instead of the spreadsheets, the notes and the WhatsApp groups.',
 'sub': 'The technology partner for businesses, nonprofits and entrepreneurs without a development team. I learn how the work really runs, and build a system your team actually uses.',
 'trust': ['Specification and a sketch before development', 'Support after rollout'],
 'dtabs_label': 'Example system screens',
 'dtabs': ['Orders and stock', 'Donors and receipts', 'Staff shifts'],
 'dash_aria': 'Example screens of a custom system: orders and stock, donors and receipts, staff shifts. Sample data only.',
 'dashes': [
  {'title':'Donations system','h':'Donations','new':'New donation','nav':['Overview','Donations','Donors','Receipts','Campaigns','Reports'],
   'kpi':[('Raised this month','₪31,200'),('Donations','42'),('Receipts pending','2')],
   'cols':['Receipt','Donor and amount','Campaign','Status'],
   'rows':[('#2041','Moshe L. · ₪500',('Food baskets','prep'),('Receipt sent','paid')),('#2040','Abraham G. · ₪180',('Food baskets','prep'),('Receipt sent','paid')),('#2039','Anonymous · ₪360',('General','done'),('Details missing','wait')),('#2038','David F. · ₪250',('Loan fund','prep'),('Receipt sent','paid'))],
   'stock':'Campaign goals','items':[('Baskets',62,''),('Loan fund',41,''),('General',24,'')],
   'feed':'Recent activity','feed_items':['Donation #2041 received','Receipt #2040 sent on WhatsApp','One donor is missing receipt details']},
  {'title':'Shifts system','h':'Weekly schedule','new':'New shift','nav':['Overview','Schedule','Staff','Swaps','Attendance','Reports'],
   'kpi':[('Shifts this week','12'),('Swaps pending','2'),('Open shifts','1')],
   'cols':['Day','Employee','Shift','Status'],
   'rows':[('Mon','Danny',('Morning','prep'),('Approved','paid')),('Tue','Moshe',('Evening','prep'),('Swap requested','wait')),('Wed','Yossi',('Morning','prep'),('Approved','paid')),('Thu','Unassigned',('Evening','done'),('Open','wait'))],
   'stock':'Coverage by day','items':[('Mon',100,''),('Tue',70,'Short'),('Wed',100,'')],
   'feed':'Recent activity','feed_items':['Moshe asked to swap Tuesday','Danny approved the swap','The schedule was sent to staff']},
 ],
 'howk': '03 · Getting started', 'howh': 'How we start',
 'howl': 'The system starts from what already works for you, and grows as the organization grows.',
 'how3': [
  ('You','Tell me how the work runs','What works today, where it gets stuck, and who needs to use it. From that come a specification and a sketch, and you approve both before a line of code is written.'),
  ('Me','Build and roll out','I build the system around your processes, connect it to the tools you already use, and move the team onto it gradually, alongside the day-to-day work.'),
  ('You get','A system ready for work','Your team uses it every day, and after rollout I keep supporting it: maintenance, fixes and improvements as needed.'),
 ],
 'techk': '04 · The system', 'abk': '05 · Srulik Shvadron', 'faqk': '06 · Q&A', 'ck': '07 · Contact',
 'ab1': 'I started as an operations supervisor at a courier company: managing workers, a warehouse and reporting, day after day. There I saw up close what work without a system looks like. We compiled the daily delivery report by hand, from the drivers’ messages.',
 'ab2': 'Today I build software systems. I step into your work, understand how it actually runs, and build the system that is missing. I know community organizations up close: loan funds, donations, distributions and volunteers.',
 'ctrust': [('A personal answer','When you write, I am the one who answers.'),('A simple explanation','I explain what we are building and why, without jargon, so you can decide with confidence.'),('No surprises','What is agreed at the start is what gets built.')],
 'brief': ['You tell me where the work gets stuck','I explain plainly which system I would build','We decide together whether and when to start'],
 'nf_b': 'Talk to me',
 'photo_alt': 'Warehouse shelves stacked with boxes',
 'faq_excel': 'If it works for you, there is no reason to rush. A system is worth considering when information gets scattered, mistakes repeat, or only one person knows where everything is. On the intro call I will tell you whether it is worth it yet.',
 'faq_price': 'The price depends on scope. After an intro call you will receive a written quote, before anything starts.',
},
}
for l,d in V92.items():
    T[l].update(d)
    # FAQ: patch the two answers (keep the others exactly as in v9.1)
    faq=[list(x) for x in T[l]['faq']]
    for item in faq:
        if item[0].startswith(('אנחנו עובדים','We run on')): item[1]=[d['faq_excel']]
        if item[0].startswith(('כמה זה עולה','How much')): item[1]=[d['faq_price']]
    T[l]['faq']=[(q,a) for q,a in faq]
# shift card: "updates by itself"
for l,(old,new) in {'he':('והחלפות מתעדכנות בסידור','והחלפות מתעדכנות לבד'),'en':('and swaps update the schedule','and swaps update themselves')}.items():
    SIT[l]=[(k,v,h,tg,tt,(ch.replace(old,new))) for (k,v,h,tg,tt,ch) in SIT[l]]

# v9.4: business-first rebalance + Srulik's delivery-report sentence
V94 = {
'he': {
 'sub': 'השותף הטכנולוגי של עסקים שאין להם מחלקת פיתוח, וגם של עמותות ויזמים. אני לומד איך העבודה אצלכם מתנהלת בפועל, ובונה מערכת שהצוות באמת משתמש בה.',
 'desc': 'מערכות תוכנה מותאמות לעסקים, לעמותות וליזמים: הזמנות, גבייה, משמרות, מלאי ודוחות במערכת אחת. אפיון · פיתוח · הטמעה · ליווי.',
 'ab1': 'התחלתי כמנהל עבודה בחברת שליחויות: ניהול עובדים, מחסן ודיווחים, יום אחרי יום. את הדוח עצמו הוצאנו בלחיצה, אבל את העלות והיעילות של כל נהג וכל קו חישבנו ידנית.',
 'ab2': 'היום אני מפתח מערכות תוכנה. אני נכנס לעבודה שלכם, מבין איך היא מתנהלת בפועל, ובונה את המערכת שחסרה. גם עבודת גמ״חים מוכרת לי מקרוב.',
},
'en': {
 'sub': 'The technology partner for businesses without a development team, and for nonprofits and entrepreneurs too. I learn how the work really runs, and build a system your team actually uses.',
 'desc': 'Custom software systems for businesses, nonprofits and entrepreneurs: orders, collections, shifts, inventory and reports in one system. Specification · Development · Implementation · Support.',
 'ab1': 'I started as an operations supervisor at a courier company: managing workers, a warehouse and reporting, day after day. We could pull the report itself with a click, but we calculated each driver’s and each route’s cost and efficiency by hand.',
 'ab2': 'Today I build software systems. I step into your work, understand how it actually runs, and build the system that is missing. Gemachs are familiar ground for me too.',
},
}
for l,d in V94.items():
    T[l].update(d)
# field-delivery card: useful for a business as well, without "family by family"
for l,(old,new) in {
    'he':('והמשרד עוקב אחרי ההתקדמות משפחה אחרי משפחה.','והמשרד רואה בזמן אמת מה כבר יצא ומה עוד פתוח.'),
    'en':('and the office follows progress family by family.','and the office sees in real time what has gone out and what is still open.'),
}.items():
    SIT[l]=[(k,v,h,tg,tt,(ch.replace(old,new))) for (k,v,h,tg,tt,ch) in SIT[l]]

# v9.5: Claude review + Srulik decisions (business-first tightening, no over-promise)
V95 = {
'he': {
 'sub': 'אני לומד איך העבודה אצלכם מתנהלת בפועל, ובונה מערכת שהצוות משתמש בה.',
 'techh': 'מה אפשר לכלול',
 'techl': 'אפשר לכלול את היכולות האלה, לפי מה שהעבודה אצלכם דורשת. אתם עובדים עם מסך אחד פשוט, וההרשאות והחיבורים באחריותי.',
 'ab1': 'התחלתי כמנהל עבודה בחברת שליחויות: ניהול עובדים, מחסן ודיווחים, יום אחרי יום. את הדוח עצמו הוצאנו בלחיצה, אבל את העלות והיעילות של כל נהג וכל קו חישבנו ידנית. מאז אני מחפש את המקום שבו עושים ידנית מה שמערכת יכולה לעשות.',
 'faq_price': 'המחיר תלוי בהיקף: מספר המסכים, החיבורים והמשתמשים. אחרי שיחת היכרות תקבלו הצעת מחיר כתובה, לפני שמתחילים.',
},
'en': {
 'sub': 'I learn how the work really runs, and build a system your team uses.',
 'techh': 'What can be included',
 'techl': 'These capabilities can be included, according to what the work requires. You work with one simple screen, and permissions and integrations are my responsibility.',
 'ab1': 'I started as an operations supervisor at a courier company: managing workers, a warehouse and reporting, day after day. We could pull the report itself with a click, but we calculated each driver’s and each route’s cost and efficiency by hand. Since then I have been looking for the place where people do by hand what a system could do.',
 'faq_price': 'The price depends on scope: the number of screens, integrations and users. After an intro call you will receive a written quote, before anything starts.',
},
}
for l,d in V95.items():
    T[l].update(d)
    faq=T[l].get('faq') or []
    T[l]['faq']=[(q, [d['faq_price']] if q.startswith(('כמה זה עולה','How much')) else a) for q,a in faq]
# new-product card title
for l,(old,new) in {
    'he':('רעיון למוצר שמחכה לצאת לדרך','יש רעיון למוצר, ועוד אין מי שיבנה אותו'),
    'en':('A product idea waiting to get off the ground','There is a product idea, and no one yet to build it'),
}.items():
    SIT[l]=[(k,v,h,tg,tt.replace(old,new),ch) for (k,v,h,tg,tt,ch) in SIT[l]]
# keep "לבד." with the preceding word so it is not left alone on a line
SIT['he']=[(k,v,h,tg,tt,ch.replace('והחלפות מתעדכנות לבד.','והחלפות מתעדכנות לבד.')) for (k,v,h,tg,tt,ch) in SIT['he']]

# ====================== v9.7: review nits + float behavior (no gutters) ======================
V97 = {
'he': {
 'h1k': 'מערכות תוכנה מותאמות לעסקים, לעמותות וליזמים',
 's2l': '',
 'techl': 'אלה היכולות שאפשר להוסיף, לפי מה שהעבודה אצלכם דורשת. אתם עובדים עם מסך אחד פשוט, וההרשאות והחיבורים באחריותי.',
 'ab2': 'היום אני מפתח מערכות תוכנה לארגונים שאין להם מחלקת פיתוח. אני נכנס לעבודה שלכם, מבין איך היא מתנהלת בפועל, ובונה את המערכת שחסרה. גם עבודת גמ״חים מוכרת לי מקרוב.',
},
'en': {
 'h1k': 'Custom software systems for businesses, nonprofits and entrepreneurs',
 's2l': '',
 'techl': 'These are the capabilities that can be added, according to what the work requires. You work with one simple screen, and permissions and integrations are my responsibility.',
 'ab2': 'Today I build software systems for organizations that do not have a development team. I step into your work, understand how it actually runs, and build the system that is missing. Gemachs are familiar ground for me too.',
},
}
for l,d in V97.items():
    T[l].update(d)

# ====================== v10.1: FAQ on existing systems + footer positioning ======================
V101 = {
'he': {
 'foot_tag': 'השותף הטכנולוגי שלכם. אפיון, פיתוח, הטמעה וליווי.',
 'faq_newsys_q': 'האם תמיד צריך לבנות מערכת חדשה?',
 'faq_newsys_a': 'לא תמיד. לפעמים נכון לחבר את הכלים שכבר בשימוש, לבצע אוטומציה לשלב אחד, או לשפר מערכת קיימת — ואת זה מחליטים יחד בשיחה הראשונה.',
},
'en': {
 'foot_tag': 'Your technology partner. Planning, development, rollout and support.',
 'faq_newsys_q': 'Do you always need to build a new system?',
 'faq_newsys_a': 'Not always. Sometimes the right move is to connect the tools you already use, automate a step, or improve an existing system — and we decide together on the first call what is actually needed.',
},
}
for l,d in V101.items():
    T[l].update(d)
    q,a=d['faq_newsys_q'],d['faq_newsys_a']
    faq=list(T[l].get('faq') or [])
    if not any(item[0]==q for item in faq):
        T[l]['faq']=[(q,[a])]+faq


# ====================== v10.5: contact CTA + tips consent ======================
V105 = {
'he': {
 'cta1': 'לשיחת היכרות',
 'csub': 'וואטסאפ או מייל, מה שנוח לכם.',
 'f_tips': 'אשמח לקבל משרוליק עדכונים וטיפים',
 'f_tips_hint': 'לא חובה. אפשר להפסיק בכל רגע.',
},
'en': {
 'cta1': "Let's talk",
 'csub': 'WhatsApp or email, whichever suits you.',
 'f_tips': "I'd like to get updates and tips from Srulik",
 'f_tips_hint': 'Optional. You can stop anytime.',
},
}
for l,d in V105.items():
    T[l].update(d)

# ====================== v10.8: tips privacy link, form notice, phone label ======================
V108 = {
'he': {
 'tel_cta': 'שיחת טלפון',
 'tel_aria': 'להתקשר לשרוליק',
 'f_tips': 'אשמח לקבל משרוליק עדכונים וטיפים',
 'f_tips_hint': 'לא חובה. אפשר להפסיק בכל רגע. פרטים ב<a href="/privacy" target="_blank" rel="noopener">מדיניות הפרטיות<span class="nw">(נפתח בחלון חדש)</span></a>.',
 'f_note': 'הפרטים משמשים רק כדי לחזור אליכם. <a href="/privacy" target="_blank" rel="noopener">מדיניות הפרטיות<span class="nw">(נפתח בחלון חדש)</span></a>',
},
'en': {
 'tel_cta': 'Phone call',
 'tel_aria': 'Call Srulik',
 'f_tips': "I'd like to get updates and tips from Srulik",
 'f_tips_hint': 'Optional. You can stop anytime. Details in the <a href="/en/privacy" target="_blank" rel="noopener">privacy policy<span class="nw">(opens in a new window)</span></a>.',
 'f_note': 'The details are only used so I can get back to you. <a href="/en/privacy" target="_blank" rel="noopener">Privacy policy<span class="nw">(opens in a new window)</span></a>',
},
}
for l,d in V108.items():
    T[l].update(d)

# ====================== v10.11: contact card title — three options, not WhatsApp only ======================
V111 = {
'he': {
 'wa_t': 'איך שנוח לכם',
 'wa_p': 'וואטסאפ, שיחת טלפון או השארת פרטים.',
},
'en': {
 'wa_t': 'Whatever suits you',
 'wa_p': 'WhatsApp, a phone call, or leave your details.',
},
}
for l,d in V111.items():
    T[l].update(d)

# ====================== v11.16: FAQ price filter, phone button, response-time line, subheading ======================
V116 = {
'he': {
 'faq_price': 'אני לא בונה אתרי תדמית ולא מוכר מערכת מדף, העבודה היא על מערכות עבודה מותאמות. המחיר תלוי בהיקף: מספר המסכים, החיבורים והמשתמשים. אחרי שיחת היכרות תקבלו הצעת מחיר כתובה, לפני שמתחילים.',
 'tel_cta': '<span dir="ltr" style="unicode-bidi: isolate;">053-527-1942</span>',
 'response_time': 'חוזר לכל פנייה תוך יום עסקים.',
 'csub': 'וואטסאפ, טלפון או טופס, מה שנוח לכם.',
},
'en': {
 'faq_price': "I don't build brochure websites or sell off-the-shelf software; this is custom operational software built for your workflow. The price depends on scope: the number of screens, integrations and users. After an intro call you will receive a written quote, before anything starts.",
 'tel_cta': '<span dir="ltr" style="unicode-bidi: isolate;">053-527-1942</span>',
 'response_time': 'I reply to every inquiry within one business day.',
 'csub': 'WhatsApp, phone, or the form — whatever is easiest for you.',
},
}
for l,d in V116.items():
    T[l].update(d)
    faq=T[l].get('faq') or []
    T[l]['faq']=[(q, [d['faq_price']] if q.startswith(('כמה זה עולה','How much')) else a) for q,a in faq]
