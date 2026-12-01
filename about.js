/* 교수 소개 — data/professor.json */
(function(){
  var D = window.SiteData, esc = D.esc;

  function rows(list, when, cls){
    list = D.list(list);
    if (!list.length) return '';
    return '<ul class="edu'+(cls ? ' '+cls : '')+'">' + list.map(function(r){
      return '<li><b>'+esc(r[when])+'</b><span>'+esc(r.title)
        + (r.note ? '<em class="former">'+esc(r.note)+'</em>' : '')
        + (r.title_en ? '<small>'+D.text(r.title_en)+'</small>' : '')+'</span></li>';
    }).join('') + '</ul>';
  }
  function item(label, html, full){
    return html ? '<div class="item'+(full ? ' full' : '')+'"><div class="label">'+label+'</div>'+html+'</div>' : '';
  }

  Promise.all([D.load('professor'), D.labels]).then(function(res){
    var p = res[0], L = res[1];
    if (!p) return;
    var t = function(k, f){ return esc(D.t(L, 'professor.' + k, f)); };
    document.getElementById('profile').innerHTML =
      '<div class="photo">'+(p.photo ? '<img src="'+esc(D.img(p.photo))+'" alt="'+esc(p.name)+' 교수">' : '')+'</div>'
      + '<div><h3>'+esc(p.name)+'<small>'+esc(p.name_en)+'</small></h3>'
      + '<p class="affil">'+esc(p.affil)+'</p>'
      + '<div class="info">'
      + item(t('major', '전공'), esc(p.major))
      + item(t('position', '직위'), p.position ? esc(p.position) + (p.position_note ? ' <span class="pos-note">· '+esc(p.position_note)+'</span>' : '') : '')
      + item(t('education', '학력'), rows(p.education, 'year'), true)
      + item(t('career', '경력'), rows(p.career, 'period', 'career'), true)
      + item(t('awards', '수상'), rows(p.awards, 'year'), true)
      + '</div></div>';
  });
})();
