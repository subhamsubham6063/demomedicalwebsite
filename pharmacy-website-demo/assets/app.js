(function () {
    function boot() {
        var S = window.SITE, D = document, Q = function (s) { return D.querySelector(s) }, A = function (s) { return [].slice.call(D.querySelectorAll(s)) };
        var tel = S.phone.replace(/[^\d+]/g, ''), T = new Date(), wl = 'https://wa.me/' + S.wa + '?text=' + encodeURIComponent('Hello ' + S.name + ', I would like to enquire about medicines.');
        T.setHours(0, 0, 0, 0);
        function p2(n) { return ('0' + n).slice(-2) }
        function fd(s) { var d = new Date(s); return p2(d.getUTCDate()) + '/' + p2(d.getUTCMonth() + 1) + '/' + d.getUTCFullYear() }
        function m(n) { return Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }
        function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
        var ST = window.STOCK || { rows: [], updated: S.updated };
        var R = ST.rows.map(function (r) { var b = r[8] + r[9] - r[10]; return { d: r[0], n: r[1], e: r[2], u: r[3], b: r[4], g: r[5], p: r[6], s: r[7], o: r[8], c: r[9], i: r[10], l: r[11] || 'unit', bal: b, v: r[6] * b, x: new Date(r[2]) < T } });
        var L = R.filter(function (r) { return !(S.hideExpired && r.x) });
        var ti = D.body.dataset.t; D.title = ti ? ti + ' | ' + S.name : S.name + ' – ' + S.tagline;
        A('[data-c]').forEach(function (e) { e.textContent = S[e.dataset.c] });
        A('[data-tel]').forEach(function (e) { e.href = 'tel:' + tel });
        A('[data-mail]').forEach(function (e) { e.href = 'mailto:' + S.email });
        A('[data-wa]').forEach(function (e) { e.href = wl });
        A('[data-n]').forEach(function (e) { e.textContent = L.length });
        var yr = Q('#yr'); if (yr) yr.textContent = new Date().getFullYear();
        var mp = Q('iframe[data-map]'); if (mp) { if (S.map) mp.src = S.map; else mp.outerHTML = '<a class="btn s" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(S.address) + '">Open in Google Maps</a>' }
        var ld = D.createElement('script'); ld.type = 'application/ld+json'; ld.text = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Pharmacy', name: S.name, telephone: S.phone, email: S.email, address: S.address }); D.head.appendChild(ld);
        Q('#mb').onclick = function () { D.body.classList.toggle('nv') };
        function lc(t, k, sc) { var o = S[k], ok = new Date(o.to) >= T; return '<div class="card"><h3>' + t + ' <span class="b ' + (ok ? 'ok' : 'ex') + '">' + (ok ? 'Active' : 'Expired') + '</span></h3><p class="m">' + sc + '</p><p><b>' + esc(o.no) + '</b></p><p class="m">Issued: ' + fd(o.from) + ' · Valid upto: ' + fd(o.to) + '</p></div>' }
        var cr = Q('#cred');
        if (cr) cr.innerHTML = '<div class="g2"><div class="card"><img class="ph" src="assets/img/proprietor.jpg" alt="Proprietor" onerror="this.remove()"><h3>' + esc(S.owner) + '</h3><p class="m">Proprietor &amp; Registered Pharmacist</p><p><span class="b">Registered Pharmacist</span> <span class="b">' + esc(S.qual) + '</span></p><p>Pharmacist Member ID: <b>' + esc(S.pharmId) + '</b><br>Qualification: ' + esc(S.qual) + '<br>Firm constitution: ' + esc(S.firm) + '</p></div><div>' + lc('Form 20', 'f20', 'Retail sale of all drugs other than Schedules C, C(1) and X') + lc('Form 21', 'f21', 'Retail sale of Schedule C and C(1) drugs (excluding Schedule X)') + '</div></div><div class="card">GSTIN: <b>' + esc(S.gstin) + '</b><br>Licensing authority: ' + esc(S.auth) + '<br>Licensed premises: ' + esc(S.premises) + '</div>';
        var pc = Q('#pop');
        if (pc) pc.innerHTML = L.filter(function (r) { return r.bal > 0 }).sort(function () { return Math.random() - .5 }).slice(0, 8).map(function (r) { var d = Math.round((1 - r.s / r.p) * 100), o = d >= 5; return '<div class="card"><span class="b">' + esc(r.d) + '</span><h3>' + esc(r.n) + '</h3><p class="pr">₹' + m(o ? r.s : r.p) + ' <small>per ' + esc(r.l) + '</small>' + (o ? ' <s>₹' + m(r.p) + '</s> <span class="b">' + d + '% OFF</span>' : '') + '</p><p class="m">' + (r.bal <= S.lowStock ? '<span class="lo">Low · ' + r.bal + '</span>' : 'In stock: ' + r.bal) + '</p><a href="products.html?q=' + encodeURIComponent(r.n) + '">Details →</a></div>' }).join('');
        var pt = Q('#tbl');
        if (pt) {
            var P = new URLSearchParams(location.search), qs = P.get('q') || '', q = qs.toLowerCase(), c = P.get('cat') || '', pn = Math.max(1, +P.get('page') || 1), I = S.showInternal, cats = [];
            L.forEach(function (r) { if (cats.indexOf(r.d) < 0) cats.push(r.d) }); cats.sort();
            var F = L.filter(function (r) { return (!c || r.d === c) && (!q || (r.n + ' ' + r.b).toLowerCase().indexOf(q) >= 0) }).sort(function (x, z) { return x.d.localeCompare(z.d) || x.n.localeCompare(z.n) || new Date(x.e) - new Date(z.e) });
            var N = F.length, tp = Math.max(1, Math.ceil(N / 25)); pn = Math.min(pn, tp); var s0 = (pn - 1) * 25, rows = F.slice(s0, s0 + 25);
            var u = function (o) { var p = new URLSearchParams(); p.set('q', qs); p.set('cat', c); p.set('page', 1); for (var k in o) p.set(k, o[k]);['q', 'cat'].forEach(function (k) { if (!p.get(k)) p.delete(k) }); if (p.get('page') == '1') p.delete('page'); var s = p.toString(); return s ? '?' + s : 'products.html' };
            var H = ['#', 'Dept.', 'Product Name', 'Exp.', 'Unit/P', 'Batch No.', 'GST (%)', 'MRP/Un', 'S. Rate'].concat(I ? ['Opening', 'Receive', 'Issue'] : [], ['Balance'], I ? ['MRP Val.'] : []);
            pt.innerHTML = '<p class="m"><b>' + N + '</b> products found · Stock list last updated: ' + fd(ST.updated) + (N ? ' · Showing ' + (s0 + 1) + '–' + (s0 + rows.length) + ' of ' + N + ' items' : '') + '</p><form class="sf"><input name="q" type="search" placeholder="Search by product or batch no." value="' + esc(qs) + '" aria-label="Search products">' + (c ? '<input type="hidden" name="cat" value="' + esc(c) + '">' : '') + '<button class="btn">Search</button></form><div class="pills">' + [''].concat(cats).map(function (x) { return '<a href="' + u({ cat: x, page: 1 }) + '"' + (x === c ? ' class="on"' : '') + '>' + (esc(x) || 'All') + '</a>' }).join('') + '</div><div class="tw"><table><thead><tr>' + H.map(function (h) { return '<th>' + h + '</th>' }).join('') + '</tr></thead><tbody>' + rows.map(function (r, i) { var v = [s0 + i + 1, esc(r.d), esc(r.n) + (r.x ? ' <span class="b ex">Expired</span>' : ''), fd(r.e), r.u, esc(r.b), r.g, m(r.p) + ' <small>/' + esc(r.l) + '</small>', m(r.s)].concat(I ? [r.o, r.c, r.i] : [], ['<b>' + r.bal + '</b>'], I ? [m(r.v)] : []); return '<tr' + (r.x ? ' class="xr"' : '') + '>' + v.map(function (t) { return '<td>' + t + '</td>' }).join('') + '</tr>' }).join('') + '</tbody></table></div>' + (N ? '' : '<p>No products found. Call or WhatsApp us – we’ll check availability for you.</p>') + (tp > 1 ? '<nav class="pg" aria-label="Pages">' + (pn > 1 ? '<a href="' + u({ page: pn - 1 }) + '">‹ Prev</a>' : '') + Array.apply(null, Array(tp)).map(function (_, k) { k++; return k == pn ? '<b>' + k + '</b>' : '<a href="' + u({ page: k }) + '">' + k + '</a>' }).join('') + (pn < tp ? '<a href="' + u({ page: pn + 1 }) + '">Next ›</a>' : '') + '</nav>' : '');
        }
        var lb = Q('#lb');
        A('.tile').forEach(function (t) { t.onclick = function () { if (t.querySelector('img')) { lb.querySelector('img').src = t.dataset.src; lb.hidden = false } } });
        if (lb) { lb.onclick = function () { lb.hidden = true }; D.onkeydown = function (e) { if (e.key === 'Escape') lb.hidden = true } }
        var cf = Q('#cf');
        if (cf) { var a = 1 + Math.floor(Math.random() * 9), b = 1 + Math.floor(Math.random() * 9), E = cf.elements; E.a.value = a; E.b.value = b; Q('#cq').textContent = a + ' + ' + b; Q('#ok').hidden = !/sent=1/.test(location.search); Q('#er').hidden = !/err=1/.test(location.search); cf.onsubmit = function () { if (+E.ans.value !== a + b) { Q('#er').hidden = false; Q('#er').textContent = 'Please check the answer to the security question.'; return false } } }
    }
    var S = window.SITE;
    if (!S.sheet) { boot(); return }
    function p2(n) { return ('0' + n).slice(-2) }
    function num(v) { return +String(v || '').replace(/[^\d.]/g, '') || 0 }
    function dt(x) { x = (x || '').trim(); var m = x.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/); if (m) return m[1] + '-' + p2(m[2]) + '-' + p2(m[3]); m = x.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})$/); if (!m) return ''; var d = m[1], o = m[2]; if (+o > 12) { d = m[2]; o = m[1] } return (m[3].length < 3 ? '20' + m[3] : m[3]) + '-' + p2(o) + '-' + p2(d) }
    function P(t) { var R = [], r = [], c = '', q = 0, i, h; for (i = 0; i < t.length; i++) { h = t[i]; if (q) { if (h == '"' && t[i + 1] == '"') { c += h; i++ } else if (h == '"') q = 0; else c += h } else if (h == '"') q = 1; else if (h == ',') { r.push(c); c = '' } else if (h == '\n' || h == '\r') { if (h == '\r' && t[i + 1] == '\n') i++; r.push(c); c = ''; R.push(r); r = [] } else c += h } if (c || r.length) { r.push(c); R.push(r) } return R }
    fetch(S.sheet.trim()).then(function (r) { if (!r.ok) throw 0; return r.text() }).then(function (t) {
        var u = P(t), rows = [], up = u[1] ? dt(u[1][10]) : '';
        u.slice(1).forEach(function (r) { var n = r.map(function (v) { return v.trim() }), e = dt(n[2]); if (n.length > 8 && e && num(n[7]) > 0) rows.push([n[0], n[1], e, num(n[3]) || 1, (n[4] || '').replace(/\s+/g, ' '), num(n[5]), num(n[6]), num(n[7]), num(n[8]), 0, 0, n[9] || 'unit']) });
        if (rows.length) { window.STOCK = { updated: up || new Date().toISOString().slice(0, 10), rows: rows }; S.showInternal = false }
    }).catch(function () { }).then(boot);
})();
