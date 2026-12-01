/* data/*.json 을 읽어오는 공통 도구.
   내용 수정은 Pages CMS(https://app.pagescms.org)에서 하면 data 폴더의 JSON 파일이 바뀝니다. */
window.SiteData = {
  load: function(name){
    return fetch('data/' + name + '.json', { cache: 'no-cache' })
      .then(function(r){ if (!r.ok) throw new Error(r.status); return r.json(); })
      .catch(function(e){ console.error('data/' + name + '.json 을 불러오지 못했습니다', e); return null; });
  },
  esc: function(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; });
  },
  // 여러 줄 글: 줄바꿈을 그대로 화면에 반영
  text: function(s){ return window.SiteData.esc(s).replace(/\r?\n/g, '<br>'); },
  // 비어 있는 항목을 뺀 목록
  list: function(a){ return (a || []).filter(function(x){ return x != null && String(typeof x === 'object' ? JSON.stringify(x) : x).trim() !== ''; }); },
  // CMS가 저장한 경로("/images/news/a.jpg", "images/news/a.jpg")나 파일명만("a.jpg") 모두 처리
  img: function(v, dir){
    v = String(v || '').replace(/^\/+/, '');
    return v.indexOf('/') > -1 ? v : (dir || 'images/') + v;
  },
  tel: function(t){ return 'tel:' + String(t || '').replace(/[^0-9+]/g, ''); },
  byDateDesc: function(a, b){ return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; }
};

/* 화면 문구 (data/labels.json) — 메뉴, 소제목, 버튼 등.
   HTML에서 data-t="home.btn_research" 처럼 표시된 곳은 자동으로 바뀌고,
   스크립트에서는 D.t(L, 'research.refs_title', '관련 성과') 로 꺼내 씀 */
window.SiteData.labels = window.SiteData.load('labels').then(function(l){ return l || {}; });
window.SiteData.t = function(L, key, fallback){
  var v = String(key).split('.').reduce(function(o, k){ return o && o[k]; }, L);
  return v == null || v === '' ? (fallback || '') : v;
};
window.SiteData.labels.then(function(L){
  document.querySelectorAll('[data-t]').forEach(function(el){
    var v = window.SiteData.t(L, el.dataset.t);
    if (v) el.textContent = v;
  });
});

/* 모든 페이지 공통: 상단 연구실 이름, 페이지 제목, 하단 연락처 (data/site.json) */
window.SiteData.site = window.SiteData.load('site');
Promise.all([window.SiteData.site, window.SiteData.labels]).then(function(r){
  var s = r[0], L = r[1];
  if (!s) return;
  var D = window.SiteData, esc = D.esc, q = function(sel){ return document.querySelector(sel); };
  var t = function(k, f){ return esc(D.t(L, 'footer.' + k, f)); };
  if (q('.brand-name b')) q('.brand-name b').textContent = s.lab_name;
  if (q('.brand-dept')) q('.brand-dept').textContent = s.dept;

  var head = q('.pagehead[data-page]'), p = head && s.pages && s.pages[head.dataset.page];
  if (p) {
    head.querySelector('.eyebrow').textContent = p.eyebrow || '';
    head.querySelector('h1').textContent = p.title || '';
    head.querySelector('p').innerHTML = D.text(p.lead);
  }
  document.title = (p && p.title ? p.title + ' · ' : '') + s.lab_name;

  var foot = q('footer .wrap');
  if (foot) foot.innerHTML = '<div class="foot-info"><b>'+esc(s.footer_title)+'</b>'
    + '<p>'+esc(s.address)+(s.map_url ? ' <a href="'+esc(s.map_url)+'" target="_blank" rel="noopener">'+t('map', '지도')+'</a>' : '')+'</p>'
    + '<p><span>'+t('lab', '실험실')+' '+esc(s.lab_room)+'</span><span>'+t('tel', 'Tel')+' <a href="'+esc(D.tel(s.lab_tel))+'">'+esc(s.lab_tel)+'</a></span></p>'
    + '<p><span>'+t('prof', '교수연구실')+' '+esc(s.prof_room)+'</span><span>'+t('email', 'E-mail')+' <a href="mailto:'+esc(s.email)+'">'+esc(s.email)+'</a></span><span>'+t('tel', 'Tel')+' <a href="'+esc(D.tel(s.prof_tel))+'">'+esc(s.prof_tel)+'</a></span></p></div>'
    + '<div class="foot-copy">'+esc(s.copyright)+'</div>';
});