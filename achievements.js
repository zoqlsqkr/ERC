/* 연구 성과 — data/papers.json, projects.json, patents.json 을 읽어 그림 */
(function(){
  var D = window.SiteData, esc = D.esc;
  var $ = function(id){ return document.getElementById(id); };
  var ME = /Jong[\s\-‐]?Hwan Park/i;   // 교수님 이름은 굵은 검정으로
  var L = {}, t = function(k, f){ return esc(D.t(L, 'achievements.' + k, f)); };   // 화면 문구 (data/labels.json)
  var withLabels = function(name){ return Promise.all([D.load(name), D.labels]).then(function(r){ L = r[1]; return r[0] || []; }); };

  D.labels.then(function(l){ var a = $('source-link'), u = D.t(l, 'achievements.source_url'); if (a && u) a.href = u; });

  withLabels('papers').then(function(papers){
    $('n-papers').textContent = papers.length;
    var years = {};
    papers.forEach(function(p){ (years[p.year] = years[p.year] || []).push(p); });
    $('paper-list').innerHTML = Object.keys(years).sort(function(a, b){ return b - a; }).map(function(y){
      return '<h3 class="pub-year">'+esc(y)+'</h3><ul class="pubs">' + years[y].map(function(p){
        var title = p.doi
          ? '<a href="https://doi.org/'+esc(p.doi)+'" target="_blank" rel="noopener">'+esc(p.title)+'</a>'
          : esc(p.title);
        // 저자 표기: 이름 뒤 * = 교신저자, † = 공동 1저자 (맨 앞 저자는 자동으로 1저자)
        var authors = String(p.authors || '').split(/\s*,\s*/).filter(Boolean).map(function(a, i){
          var corr = /\*/.test(a), first = i === 0 || /†/.test(a);
          var name = a.replace(/[*†]/g, '').trim();
          name = ME.test(name) ? '<b>'+esc(name)+'</b>' : esc(name);
          return name
            + (first ? '<span class="arole first" title="'+t('first_author', '1저자')+'">1</span>' : '')
            + (corr ? '<span class="arole corr" title="'+t('corr_author', '교신저자')+'">교</span>' : '');
        }).join(', ');
        return '<li><div class="pub-body">'
          + (p.category ? '<div class="meta"><span class="badge">'+esc(p.category)+'</span></div>' : '')
          + '<div class="ptitle">'+title+'</div>'
          + '<div class="meta authors">'+authors+'</div>'
          + '<div class="meta journal"><i>'+esc(p.journal)+'</i></div></div></li>';
      }).join('') + '</ul>';
    }).join('') || '<p class="empty-note">'+t('papers_empty', '등록된 논문이 없습니다.')+'</p>';
  });

  withLabels('projects').then(function(rows){
    $('n-projects').textContent = rows.length;
    rows.sort(function(a, b){ return String(b.start).localeCompare(String(a.start)); });
    $('project-rows').innerHTML = rows.map(function(r){
      return '<tr><td>'+esc(r.start)+'–'+(r.end ? esc(r.end) : t('projects_ongoing', '현재'))+'</td><td>'+esc(r.title)
        + (r.lead ? ' <span class="badge">'+t('projects_lead', '주관')+'</span>' : '')
        + (r.agency ? '<span class="agency">'+esc(r.agency)+'</span>' : '')+'</td></tr>';
    }).join('');
  });

  withLabels('patents').then(function(rows){
    $('n-patents').textContent = rows.length;
    rows.sort(function(a, b){ return b.year - a.year; });
    $('patent-rows').innerHTML = rows.map(function(r){
      return '<tr><td>'+esc(r.year)+'</td><td>'+esc(r.title)+'</td></tr>';
    }).join('');
  });
})();
