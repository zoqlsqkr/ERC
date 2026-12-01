/* 홈 화면 — data/home.json (첫 화면 문구, 키워드, 연구실 소개, 모집 안내) + data/site.json (연락처) */
(function(){
  var D = window.SiteData, esc = D.esc;
  var $ = function(id){ return document.getElementById(id); };
  var lis = function(a){ return D.list(a).map(function(x){ return '<li>'+D.text(x)+'</li>'; }).join(''); };

  D.load('home').then(function(h){
    if (!h) return;
    var hero = h.hero || {};
    $('hero-eyebrow').textContent = hero.eyebrow || '';
    $('hero-title').innerHTML = D.text(hero.title);
    $('hero-lead').innerHTML = D.text(hero.lead);
    $('hero-keywords').innerHTML = D.list(h.keywords).map(function(k){ return '<span class="tag">'+esc(k)+'</span>'; }).join('');
    $('hero-stats').innerHTML = D.list(h.stats).map(function(s){ return '<div><b>'+esc(s.value)+'</b><span>'+esc(s.label)+'</span></div>'; }).join('');
    $('hero-stats').style.display = D.list(h.stats).length ? '' : 'none';

    var about = h.about || {};
    $('about-goal').innerHTML = D.text(about.goal);
    $('about-areas').innerHTML = lis(about.areas);

    var r = h.recruit || {};
    $('recruit-lead').innerHTML = D.text(r.lead);
    $('recruit-grad').innerHTML = lis(r.grad);
    $('recruit-undergrad').innerHTML = lis(r.undergrad);

    Promise.all([D.site, D.labels]).then(function(res){
      var s = res[0] || {}, L = res[1];
      var t = function(k, f){ return esc(D.t(L, 'home.' + k, f)); };
      var subject = '?subject=%5B%EC%A7%80%EC%9B%90%20%EB%AC%B8%EC%9D%98%5D';   // [지원 문의]
      $('recruit-contact').insertAdjacentHTML('beforeend',
        (r.apply ? '<p>'+D.text(r.apply)+'</p>' : '')
        + (s.email ? '<p class="rc-line"><span>'+t('email_label', 'E-mail')+'</span><a href="mailto:'+esc(s.email)+'">'+esc(s.email)+'</a></p>' : '')
        + (s.lab_tel ? '<p class="rc-line"><span>'+t('lab_label', '실험실')+'</span><a href="'+esc(D.tel(s.lab_tel))+'">'+esc(s.lab_tel)+'</a></p>' : '')
        + (s.prof_room ? '<p class="rc-line"><span>'+t('prof_label', '교수연구실')+'</span>'+esc(s.prof_room)+'</p>' : '')
        + (s.email ? '<a class="btn primary sm" href="mailto:'+esc(s.email)+subject+'">'+t('email_btn', '이메일 보내기')+'</a>' : ''));
    });
  });
})();
