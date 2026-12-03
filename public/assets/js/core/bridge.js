
(function(){
  var BASE = 'api.php', csrf = null, authPromise = null, user = null;
  var timers = {};
  var readyResolve = null;
  var readyPromise = new Promise(function(resolve){ readyResolve = resolve; });

  function link(route, query){
    var u = BASE + '?r=' + encodeURIComponent(route);
    if(query) u += '&' + query;
    return u;
  }

  function ensureAuth(){
    if(!authPromise){
      authPromise = fetch(link('auth.me'), {credentials:'same-origin', cache:'no-store'})
        .then(function(r){ return r.json(); })
        .then(function(j){
          if(!j.authenticated){
            location.href = 'login.php?next=' + encodeURIComponent(location.pathname + location.search);
            throw new Error('Belum login.');
          }
          csrf = j.csrf; user = j.user; return j;
        })
        .catch(function(e){ authPromise = null; throw e; });
    }
    return authPromise;
  }

  function api(route, data, opts){
    opts = opts || {};
    return ensureAuth().then(function(){
      var method = opts.method || 'POST';
      var init = {method:method, credentials:'same-origin', headers:{Accept:'application/json'}};
      if(method !== 'GET'){
        init.headers['Content-Type'] = 'application/json';
        init.headers['X-CSRF-Token'] = csrf;
        init.body = JSON.stringify(data || {});
      }
      return fetch(link(route, opts.query), init);
    }).then(function(r){
      if(r.status === 401){
        authPromise = null;
        location.href = 'login.php';
        throw new Error('Sesi berakhir. Silakan login lagi.');
      }
      if(!r.ok){
        return r.json().catch(function(){ return {}; }).then(function(j){
          throw new Error(j.error || ('HTTP ' + r.status));
        });
      }
      return r.json();
    });
  }

  function upload(file, kind, meta){
    return ensureAuth().then(function(){
      var fd = new FormData();
      fd.append('file', file, file.name || ('upload.' + (kind === 'pdf' ? 'pdf' : 'bin')));
      fd.append('kind', kind);
      Object.keys(meta || {}).forEach(function(k){
        if(meta[k] !== undefined && meta[k] !== null && meta[k] !== '') fd.append(k, String(meta[k]));
      });
      return fetch(link('file.upload'), {
        method:'POST', credentials:'same-origin',
        headers:{'X-CSRF-Token':csrf, Accept:'application/json'}, body:fd
      });
    }).then(function(r){
      if(!r.ok){
        return r.json().catch(function(){ return {}; }).then(function(j){
          throw new Error(j.error || ('HTTP ' + r.status));
        });
      }
      return r.json();
    });
  }

  function registerFile(result, kind, meta){
    return api('file.register', Object.assign({
      url: result.url,
      pathname: result.pathname,
      originalName: result.originalName || result.name,
      sizeBytes: result.size,
      mime: result.contentType || (meta && meta.mime) || 'application/octet-stream',
      sha256: result.sha256 || null
    }, meta || {}, {kind: kind})).then(function(r){
      return {
        id: r.id,
        url: r.url,
        path: r.path,
        originalName: r.originalName,
        mime: r.mime,
        size: r.size
      };
    });
  }

  function uploadDirect(file, kind, meta){
    return ensureAuth().then(function(){
      var mime = file.type || 'application/octet-stream';
      var stamp = (new Date().toISOString().slice(0,7).replace('-',''));
      var rand = Math.random().toString(36).slice(2)+Date.now();
      var ext = (file.type.split('/')[1] || 'bin');
      var pathname = 'uploads/' + kind + '/' + stamp + '/' + rand + '.' + ext;
      return api('files.token', {pathname: pathname, contentType: mime, clientPayload: Object.assign({kind: kind}, meta || {})}).then(function(r){
        if(!r || !r.clientToken) throw new Error('Gagal mendapatkan token unggah langsung.');
        var url = 'https://blob.vercel-storage.com/?pathname=' + encodeURIComponent(pathname);
        return fetch(url, {
          method:'PUT',
          headers: {
            'authorization': 'Bearer ' + r.clientToken,
            'content-type': mime,
            'x-content-type': mime
          },
          body: file
        }).then(function(resp){
          if(!resp.ok) return resp.text().then(function(t){ throw new Error('Blob PUT gagal: ' + resp.status + ' ' + t); });
          return resp.json();
        }).then(function(putResult){
          return registerFile(putResult, kind, meta);
        });
      });
    });
  }

  function currentValue(scope, value){
    if(scope === 'po_d' || scope === 'po_s' || scope === 'po_t'){
      try{
        var raw = localStorage.getItem(scope);
        return raw ? JSON.parse(raw) : value;
      }catch(e){ return value; }
    }
    return value;
  }

  function queue(scope, value){
    if(scope === 'history') return;
    clearTimeout(timers[scope]);
    timers[scope] = setTimeout(function(){
      delete timers[scope];
      readyPromise.then(function(){
        return api('state.save', {scope:scope, value:currentValue(scope, value)});
      }).catch(function(e){
        console.warn('Gagal simpan ' + scope + ' ke MySQL', e);
      });
    }, 220);
  }

  window.PrabuCloud = {
    api: api,
    upload: upload,
    uploadDirect: uploadDirect,
    queue: queue,
    bootstrap: function(){ return ensureAuth().then(function(){ return api('bootstrap', {}, {method:'GET'}); }); },
    markReady: function(){ readyResolve(); },
    me: ensureAuth,
    logout: function(){ return api('auth.logout', {}).then(function(){ location.href = 'login.php'; }); },
    get csrf(){ return csrf; },
    get user(){ return user; },
    lastPoFileId: null
  };

  window.addEventListener('pageshow', function(e){
    if(e.persisted && authPromise){ authPromise = null; ensureAuth().catch(function(){}); }
  });
})();
