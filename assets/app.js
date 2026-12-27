(function () {
  var root = document.documentElement;
  try {
    var saved = localStorage.getItem('sun-theme');
    if (saved) root.setAttribute('data-theme', saved);
  } catch (e) {}

  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var cur = root.getAttribute('data-theme');
      if (!cur) cur = window.matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light';
      var next = cur === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('sun-theme', next); } catch (e) {}
    });
  }

  document.addEventListener('click', function (e) {
    document.querySelectorAll('details.drop[open]').forEach(function (d) {
      if (!d.contains(e.target)) d.removeAttribute('open');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('details.drop[open]').forEach(function (d) { d.removeAttribute('open'); });
    }
  });

  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var goBtn = document.getElementById('go');
  if (goBtn) {
    goBtn.addEventListener('click', function () {
      var bill = parseFloat(document.getElementById('bill').value);
      var type = document.getElementById('type').value;
      var out = document.getElementById('out');
      if (!bill || bill <= 0) {
        out.innerHTML = '<p class="err">Isi dulu tagihan listrik bulanan Anda ya.</p>';
        return;
      }
      var tariff = 1500;
      var kwh = bill / tariff;
      var offset = type === 'off' ? 1 : 0.7;
      var kwp = Math.max(1, Math.round(kwh * offset / 100 * 2) / 2);
      var panels = Math.ceil(kwp * 1000 / 550);
      var save = Math.round(bill * offset / 1000) * 1000;
      var fmt = function (n) { return n.toLocaleString('id-ID'); };
      var msg = encodeURIComponent('Halo SUN Electronics, hasil hitung saya: tagihan Rp' + fmt(bill) + '/bulan, kapasitas sekitar ' + kwp + ' kWp. Mohon konsultasi.');
      out.innerHTML = '<small>Perkiraan kapasitas</small><b>±' + kwp + ' kWp</b><small>≈ ' + panels + ' panel 550 Wp</small><br><small>Potensi hemat per bulan</small><b>±Rp' + fmt(save) + '</b>' +
        (type === 'off' ? '<small>Tanpa PLN, sistem perlu baterai.</small><br>' : '') +
        '<br><a class="btn p" href="https://wa.me/6281237453230?text=' + msg + '">Kirim ke WhatsApp</a>';
    });
  }
})();
