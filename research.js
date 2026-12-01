/* 연구 분야 — data/research.json */
(function(){
  var D = window.SiteData, esc = D.esc;
  var pad = function(n){ return (n < 10 ? '0' : '') + n; };

  var L = {};
  function panel(a, i){
    var photos = D.list(a.photos).filter(function(p){ return p.image; });
    var contents = D.list(a.contents), refs = D.list(a.refs);
    return '<details class="rpanel" name="research"><summary>'
      + '<span class="num">'+pad(i + 1)+'</span>'
      + '<span class="rhead"><h3>'+esc(a.title)+'</h3>'
      + (a.title_en ? '<span class="en">'+esc(a.title_en)+'</span>' : '')
      + (a.summary ? '<span class="sum">'+D.text(a.summary)+'</span>' : '')+'</span>'
      + '<span class="toggle" aria-hidden="true"></span></summary>'
      + '<div class="rdetail">'
      + (photos.length ? '<div class="rphotos">' + photos.map(function(p){
          var src = esc(D.img(p.image, 'images/research/'));
          return '<figure'+(p.fit ? ' class="fit"' : '')+'><a href="'+src+'" target="_blank"><img src="'+src+'" alt="'+esc(p.caption)+'"></a>'
            + '<figcaption>'+esc(p.caption)+'</figcaption></figure>';
        }).join('') + '</div>' : '')
      + (contents.length ? '<div><h4>'+esc(D.t(L, 'research.contents_title', '주요 연구 내용'))+'</h4><ul>' + contents.map(function(c){ return '<li>'+D.text(c)+'</li>'; }).join('') + '</ul></div>' : '')
      + (refs.length ? '<div><h4>'+esc(D.t(L, 'research.refs_title', '관련 성과'))+'</h4><ul class="refs">' + refs.map(function(r){
          return '<li>'+(r.type ? '<span class="badge">'+esc(r.type)+'</span>' : '')+esc(r.text)+'</li>';
        }).join('') + '</ul></div>' : '')
      + '</div></details>';
  }

  Promise.all([D.load('research'), D.labels]).then(function(res){
    var r = res[0]; L = res[1];
    if (!r) return;
    document.getElementById('research-goal').innerHTML = D.text(r.goal);
    var box = document.getElementById('research-areas');
    box.innerHTML = D.list(r.areas).map(panel).join('');

    // 아직 올리지 않은(경로가 틀린) 사진은 자리째 숨김
    box.querySelectorAll('.rphotos img').forEach(function(img){
      img.addEventListener('error', function(){
        var f = img.closest('figure'), b = f.parentNode; f.remove(); if (!b.querySelector('figure')) b.remove();
      });
    });
    // name 속성을 지원하지 않는 브라우저용: 하나를 열면 나머지는 닫힘
    var all = box.querySelectorAll('.rpanel');
    all.forEach(function(d){
      d.addEventListener('toggle', function(){ if (d.open) all.forEach(function(o){ if (o !== d) o.open = false; }); });
    });
  });
})();
