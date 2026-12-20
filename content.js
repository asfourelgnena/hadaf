// محتوى الموقع. لإضافة فيديو جديد: ضيف سطر في videos أو shorts بالشكل ده:
//   {id:'معرف_الفيديو_من_يوتيوب', title:'عنوان الفيديو'}
// ولإضافة خبر أو مقال: {url:'articles/اسم-الصفحة.html', title:'العنوان', summary:'سطرين عن الخبر'}
// الأحدث الأول. لو القوائم فاضية الموقع بيعرض علامة "قريبا".
window.SITE_CONTENT = {
  videos: [],
  shorts: [
    {id:'czaV6fzO_d0', title:'قمة الجولة العاشرة: الزمالك والمصري واحد لواحد، بانزا في الأولى والقرموطي رد بصاروخية'},
    {id:'JY75Xaaau1M', title:'الجولة العاشرة: البنك الأهلي تلاتة نظيفة على الجونة والاتحاد وإنبي اتنين لكل فريق'},
    {id:'i5O5q3a5NJI', title:'الجولة العاشرة بتبدأ الثلاثاء: مواعيد ١٠ ماتشات في ٣ أيام'},
    {id:'K-IPA9xaORU', title:'جدول الدوري بعد ٩ جولات: الترتيب كامل قبل الجولة ١٠'},
    {id:'-unS8bSCmAM', title:'الزمالك ومولودية الجزائر: مين هيتصدر المجموعة الجمعة؟'},
    {id:'AIyURDLdG_w', title:'ليه الزمالك آخر مجموعته في كأس مصر؟'}
  ],
  posts: [    {url:'articles/jadwal-round-12.html', title:'مواعيد الجولة ١٢ من الدوري المصري: ١٠ ماتشات في ٣ أيام', summary:'الجولة تنطلق الثلاثاء ٢٢ ديسمبر وتخلص الخميس ٢٤ ديسمبر. الزمالك مع طلائع الجيش الأربعاء ٨ مساءً، والأهلي مع سيراميكا الخميس ٨ مساءً، وبيراميدز مع سموحة الأربعاء.'},
    {url:'articles/zamalek-3-1-young-africans.html', title:'الزمالك ٣-١ يانج أفريكانز: شريف بجولتين والصدارة ب٩ نقاط', summary:'أحمد شريف هدفين (٦ و٤٢) وشيكو بنزا ٣١، وعزيز كي قلّص للضيوف ٣٨. الزمالك في صدارة المجموعة بـ٩ نقاط بعد الجولة التالتة.'},
    {url:'articles/zamalek-young-africans-preview.html', title:'الزمالك ويانج أفريكانز: بريفيو — الفرصة لتصعيد الصدارة', summary:'السبت ١٩ ديسمبر ٦:٠٠ م على استاد القاهرة الدولي في الجولة التالتة بدوري أبطال أفريقيا. الزمالك متصدر بـ٦ نقاط، ويانج أفريكانز من غير نقطة أو هدف.'},
    {url:'articles/jadwal-round-11-reading.html', title:'قراءة في جدول الجولة ١١: مين بيحلم باللقب ومين في خطر', summary:'بيراميدز ٣٣ نقطة وأقوى هجوم وأقوى دفاع، والأهلي وراه بـ٧ نقاط، ومفيش أي فريق عنده ماتش مؤجل. والأرقام اللي بتشرح منطقة الخطر تحت.'},
    {url:'articles/round-11-final.html', title:'ختام الجولة ١١: النتايج والترتيب الكامل', summary:'المصري ٢-٢ غزل المحلة في الوقت القاتل، وإنبي ١-٠ طلائع الجيش، ومودرن سبورت ٣-١ المقاولون. نتايج الماتشات العشرة والترتيب الكامل بعد الجولة الحادية عشرة.'},
    {url:'articles/ittihad-2-0-qanah.html', title:'الاتحاد السكندري ٢-٠ القناة: نور علاء الدين ومحمد توني يطلعوا بيه للمركز الخامس', summary:'هدفين في إسماعيلية: نور علاء الدين في الدقيقة ١٠ ومحمد توني في الوقت بدل الضائع. ووادي دجلة وسيراميكا والجونة وأبو قير تعادلوا.'},
    {url:'articles/ahly-4-1-petro-asuit.html', title:'الأهلي ٤-١ بترول أسيوط في افتتاح الجولة ١١: بن شرقي وإمام عاشور ومحمد هاني', summary:'رباعية على استاد السلام في افتتاح الجولة ١١: بن شرقي من ركلة جزاء، علي محمود، إمام عاشور، ومحمد هاني. والزمالك خسر من سموحة.'},
    {url:'articles/scorers-round10.html', title:'ترتيب الهدافين بعد ١٠ جولات: ممدوح لوحده في القمة بتمانية أهداف', summary:'محمود ممدوح في القمة ب٨ أهداف، وصلاح محسن وراه بـ٦، وخمسة لاعبين على ٤ أهداف. الترتيب كامل ومتى يتغيّر.'},
{url:'articles/pyramids-10-of-10.html', title:'بيراميدز ١٠ من ١٠: ٢٣ هدف و٤ في شباكه — الأرقام اللي بتشرح الصدارة', summary:'الأرقام الكاملة لبيراميدز بعد ١٠ جولات، ومقارنتها بالأهلي والزمالك، واللي مستنيه في الجولة ١١.'},
 {url:'articles/round-11-fixtures.html', title:'الجولة ١١ بتبدأ الاثنين: ١٠ ماتشات على ٣ أيام — المواعيد والملاعب والقناة', summary:'مواعيد الجولة ١١ كاملة أيام ١٤ و١٥ و١٦ ديسمبر بالملاعب والقناة الناقلة، والترتيب والهدافين بعد الجولة العاشرة.'},
 {url:'articles/dec-2026-fixtures.html', title:'تقويم ماتشات ديسمبر: كل ماتشات الدوري المصري بمواعيدها وملاعبها', summary:'الجولة ١١ من ١٤ لـ١٦ ديسمبر، والجولة ١٢ من ٢٢ لـ٢٤، والجولة ١٣ من ٢٧ لـ٢٩، مع نتايج الجولة العاشرة.'},
    {url:'articles/round-10-final.html', title:'الجولة العاشرة خلصت: الأهلي خطف الوصافة وبيراميدز كمل العلامة الكاملة', summary:'نتايج الخميس ١٠ ديسمبر الأربع، والجدول الكامل والهدافين بعد نهاية الجولة، ومواعيد الجولة ١١.'},
    {url:'articles/round-10-day2.html', title:'الزمالك اتعادل مع المصري وبيراميدز لسه متصدر.. الجولة العاشرة كملت يومها التاني', summary:'نتايج الأربعاء ٩ ديسمبر: الزمالك ١-١ المصري البورسعيدي، ومودرن سبورت ٠-٠ القناة، والجدول كامل بعد ماتشات اليوم وترتيب الهدافين.'},
    {url:'articles/round-10-day1.html', title:'الجولة العاشرة كملت أول يوم: البنك الأهلي تلاتة نظيفة والاتحاد وإنبي اتنين لكل فريق', summary:'نتايج أربع ماتشات وجدول الترتيب والهدافين بعد الثلاثاء ٨ ديسمبر، والشورت مدموج تحت المقدمة.'},
    {url:'articles/zamalek-group-2.html', title:'الزمالك في الصدارة بـ٦ نقاط.. المصري الأربعاء ويانج أفريكانز ١٩ ديسمبر', summary:'ترتيب المجموعة بعد الجولة الثانية، ومواعيد الملفين الجايين في ديسمبر.'}
  ],
  // جدول الدوري والهدافين: أرقام مقال "الجولة العاشرة خلصت" المنشور ١١ ديسمبر ٢٠٢٦
  league: {
    updated:'بعد نهاية الجولة الحادية عشرة (١٦ ديسمبر ٢٠٢٦)',
    sourceUrl:'articles/round-11-final.html',
    table:[
      ['١','بيراميدز','١١','٣٣'],['٢','الأهلي','١١','٢٦'],['٣','الزمالك','١١','٢٣'],
      ['٤','سيراميكا كليوباترا','١١','٢٠'],['٥','الاتحاد السكندري','١١','١٩'],['٦','زد','١١','١٨'],
      ['٧','مودرن سبورت','١١','١٨'],['٨','المقاولون العرب','١١','١٥'],['٩','البنك الأهلي','١١','١٥'],
      ['١٠','سموحة','١١','١٥'],['١١','المصري البورسعيدي','١١','١٤'],['١٢','الشرقية إنبي','١١','١٤'],
      ['١٣','غزل المحلة','١١','١١'],['١٤','وادي دجلة','١١','١٠'],['١٥','طلائع الجيش','١١','١٠'],
      ['١٦','القناة','١١','٩'],['١٧','أبو قير للأسمدة','١١','٩'],['١٨','السويس بتروجت','١١','٩'],
      ['١٩','بترول أسيوط','١١','٦'],['٢٠','الجونة','١١','٤'],
    ],
    scorers:[
      ['١','محمود ممدوح','مودرن سبورت','٨'],
      ['٢','صلاح محسن','المصري البورسعيدي','٦'],
      ['٣','حسام حسن','الاتحاد السكندري','٤'],
      ['٣','ماولي وايو','القناة','٤'],
      ['٣','أحمد ياسر ريان','البنك الأهلي','٤'],
      ['٣','أحمد سيد زيزو','الأهلي','٤'],
 ['٣','إدريسا تيام','المقاولون العرب','٤']
    ]
  }
};

// رسم جدول الدوري مكان البلوك المؤقت في قسم "أخبار الكورة"
(function(){
  var C = window.SITE_CONTENT;
  if(!C || !C.league) return;
  var panel = document.querySelector('#extra .panel') || document.querySelector('#extra .lt');
  if(!panel) return;
  var L = C.league;
  function rows(list){
    return list.map(function(r,i){
      return '<tr'+(i<3?' class="top"':'')+'><td class="r">'+r[0]+'</td><td class="tm">'+r[1]+'</td><td>'+r[2]+'</td><td class="pts">'+r[3]+'</td></tr>';
    }).join('');
  }
  var html = '<style>'
   + '#extra .lt{background:var(--card);border:2px solid var(--line);border-radius:18px;overflow:hidden;margin-top:18px}'
   + '#extra .lt-h{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 16px;border-bottom:2px solid var(--line);background:var(--bg2)}'
   + '#extra .lt-h b{color:var(--accent);font-size:1.05rem}'
   + '#extra .lt-h span{color:var(--muted);font-size:.82rem;font-weight:700}'
   + '#extra .lt-wrap{display:grid;grid-template-columns:1fr}'
   + '@media(min-width:820px){#extra .lt-wrap{grid-template-columns:1.35fr 1fr}}'
   + '#extra .lt-col{padding:6px 6px 14px;overflow-x:auto}'
   + '#extra .lt-col+.lt-col{border-top:2px solid var(--line)}'
   + '@media(min-width:820px){#extra .lt-col+.lt-col{border-top:0;border-inline-start:2px solid var(--line)}}'
   + '#extra table{width:100%;border-collapse:collapse;font-size:.95rem}'
   + '#extra th{color:var(--accent);font-size:.8rem;text-align:right;padding:8px 10px;border-bottom:2px solid var(--line);white-space:nowrap}'
   + '#extra td{padding:7px 10px;border-bottom:1px solid rgba(29,77,52,.6);white-space:nowrap}'
   + '#extra td.r{color:var(--muted);width:34px;font-weight:700}'
   + '#extra td.tm{font-weight:700}'
   + '#extra td.pts{color:var(--accent);font-weight:800}'
   + '#extra tr.top td{background:rgba(242,199,92,.07)}'
   + '#extra .lt-note{padding:12px 16px;color:var(--muted);font-size:.82rem;border-top:2px solid var(--line);background:var(--bg2)}'
   + '#extra .lt-note a{color:var(--accent);text-decoration:underline}'
   + '</style>'
   + '<div class="lt"><div class="lt-h"><b>جدول الدوري المصري الممتاز</b><span>'+L.updated+'</span></div>'
   + '<div class="lt-wrap">'
   + '<div class="lt-col"><table><thead><tr><th>#</th><th>الفريق</th><th>لعب</th><th>نقاط</th></tr></thead><tbody>'+rows(L.table)+'</tbody></table></div>'
   + '<div class="lt-col"><table><thead><tr><th>#</th><th>الهداف</th><th>الفريق</th><th>أهداف</th></tr></thead><tbody>'+rows(L.scorers)+'</tbody></table></div>'
   + '</div>'
   + '<div class="lt-note">الأرقام دي من تغطيتنا للجولة الحادية عشرة: <a href="'+L.sourceUrl+'">تقرير نهاية الجولة الحادية عشرة</a>. كل الفرق لعبت ١١ ماتش بعد نهاية الجولة، والترتيب عند تساوي النقاط بفارق الأهداف. قائمة الهدافين آخر تحديث ليها بعد الجولة العاشرة، ولسه بنراجع أهداف الجولة ١١. الجدول بيتحدث بعد كل جولة من مصادر معتمدة.</div>'
   + '</div>';
  panel.outerHTML = html;
})();
