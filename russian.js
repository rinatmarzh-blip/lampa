(function () {
  'use strict';

  if (window.russian_menu_plugin) return;
  window.russian_menu_plugin = true;

  var BASE_TV = 'discover/tv?with_origin_country=RU';
  var BASE_MOVIE = 'discover/movie?with_origin_country=RU';
  var SHOW = '10764|10767';

  function today() {
    var d = new Date();
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }

  function items() {
    var t = today();
    return [
      { title: 'Фильмы — популярные', url: BASE_MOVIE + '&sort_by=popularity.desc' },
      { title: 'Фильмы — новинки', url: BASE_MOVIE + '&sort_by=primary_release_date.desc&primary_release_date.lte=' + t + '&vote_count.gte=5' },
      { title: 'Сериалы — популярные', url: BASE_TV + '&without_genres=' + SHOW.replace('|', ',') + ',16&sort_by=popularity.desc' },
      { title: 'Сериалы — новинки', url: BASE_TV + '&without_genres=' + SHOW.replace('|', ',') + ',16&sort_by=first_air_date.desc&first_air_date.lte=' + t + '&vote_count.gte=3' },
      { title: 'Шоу', url: BASE_TV + '&with_genres=' + SHOW + '&sort_by=popularity.desc' }
    ];
  }

  function open(item) {
    Lampa.Activity.push({
      url: item.url,
      title: 'Российское: ' + item.title,
      component: 'category_full',
      source: 'tmdb',
      card_type: true,
      page: 1
    });
  }

  function choose() {
    Lampa.Select.show({
      title: 'Российское',
      items: items(),
      onSelect: open,
      onBack: function () { Lampa.Controller.toggle('menu'); }
    });
  }

  var ICON = '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="2" y="4" width="20" height="5.3" rx="1" fill="#fff"/>' +
    '<rect x="2" y="9.3" width="20" height="5.4" fill="#1f5fd6"/>' +
    '<rect x="2" y="14.7" width="20" height="5.3" rx="1" fill="#d52b1e"/></svg>';

  function addMenu() {
    if ($('.menu [data-action="russian"]').length) return;
    var li = $('<li class="menu__item selector" data-action="russian">' +
      '<div class="menu__ico">' + ICON + '</div>' +
      '<div class="menu__text">Российское</div></li>');
    li.on('hover:enter', choose);
    var list = $('.menu .menu__list').eq(0);
    var after = list.find('[data-action="tv"]');
    if (after.length) after.after(li); else list.append(li);
  }

  if (window.appready) addMenu();
  else Lampa.Listener.follow('app', function (e) { if (e.type === 'ready') addMenu(); });
})();
