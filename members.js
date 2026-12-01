/* 구성원 — data/members.json 을 읽어 과정별로 그림 */
(function(){
  var D = window.SiteData, esc = D.esc;
  var GROUPS = [
    { name: '박사과정',   en: 'Ph.D. Students' },
    { name: '석사과정',   en: "Master's Students" },
    { name: '학부연구생', en: 'Undergraduate Researchers' }
  ];

  // 구성원 논문 — SCI / KCI 로 나눠서 (data/members.json 의 papers)
  function pubs(list){
    var sets = [['SCI', 'SCI(E)'], ['KCI', 'KCI']].map(function(g){
      var ps = list.filter(function(p){ return p && p.title && (p.index || 'SCI') === g[0]; })
        .sort(function(a, b){ return (b.year || 0) - (a.year || 0); });
      if (!ps.length) return '';
      return '<div class="mpubs"><h4>'+g[1]+' <span>'+ps.length+'</span></h4><ol>' + ps.map(function(p){
        var t = p.doi ? '<a href="https://doi.org/'+esc(p.doi)+'" target="_blank" rel="noopener">'+esc(p.title)+'</a>' : esc(p.title);
        return '<li>'+t+'<span class="mpub-meta">'+(p.role ? '<b>'+esc(p.role)+'</b> · ' : '')
          + '<i>'+esc(p.journal || '')+'</i>'+(p.year ? ', '+esc(p.year) : '')+'</span></li>';
      }).join('') + '</ol></div>';
    });
    return sets.join('');
  }

  function member(m){
    var ach = (m.achievements || []).filter(Boolean);
    var papers = pubs(m.papers || []);
    var intro = '<div class="member-intro-col"><h3>'+esc(m.name)+'<small>'+esc(m.name_en)+'</small></h3>'
      + (m.dept ? '<p class="member-affil">'+esc(m.dept)+'</p>' : '')
      + (m.dept_en ? '<p class="member-affil-en">'+esc(m.dept_en)+'</p>' : '')
      + (m.research ? '<p>'+esc(m.research)+'</p>' : '') + '</div>';
    var right = (ach.length || papers)
      ? '<div class="member-divider"></div><div class="member-achieve-col">'
        + ach.map(function(a){ return '<span class="badge">'+esc(a)+'</span>'; }).join(' ') + papers + '</div>'
      : '';
    return '<div class="member">'
      + (m.photo ? '<img class="member-photo" src="'+esc(D.img(m.photo))+'" alt="'+esc(m.name)+'">' : '')
      + '<div class="member-body">'+intro+right+'</div></div>';
  }

  D.load('members').then(function(list){ list = list || [];
    // 정해진 과정 순서대로, 그 외 과정(예: 졸업생)은 뒤에 이어서
    var names = GROUPS.map(function(g){ return g.name; });
    list.forEach(function(m){ if (m.group && names.indexOf(m.group) < 0) { names.push(m.group); GROUPS.push({ name: m.group, en: '' }); } });
    document.getElementById('member-groups').innerHTML = GROUPS.map(function(g){
      var ms = list.filter(function(m){ return m.group === g.name; });
      if (!ms.length) return '';
      return '<div class="member-group"><h3 class="member-group-title">'+esc(g.name)
        + (g.en ? '<span class="member-group-en">'+esc(g.en)+'</span>' : '')+'</h3>'
        + '<div class="members">'+ms.map(member).join('')+'</div></div>';
    }).join('');
  });
})();
