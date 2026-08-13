/* Service worker do "Modo Difícil".
   Objetivo (RNF05): a apresentação continuar funcionando se o wi-fi da sala cair.

   Estratégia deliberada:
   - páginas e arquivos do próprio site  -> rede primeiro, cache como reserva.
     Evita servir uma versão velha durante o desenvolvimento; o cache só entra
     em cena quando a rede realmente falha.
   - fontes do Google                    -> cache primeiro.
     São imutáveis e versionadas na URL, então não há risco de ficarem obsoletas,
     e é o único recurso externo da página.

   Para forçar a atualização de todos os visitantes, mude o número da versão. */

var VERSAO = "modo-dificil-v1";
var ESSENCIAIS = ["./", "./index.html"];

self.addEventListener("install", function(evento){
  evento.waitUntil(
    caches.open(VERSAO)
      .then(function(cache){ return cache.addAll(ESSENCIAIS); })
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function(evento){
  evento.waitUntil(
    caches.keys().then(function(chaves){
      return Promise.all(chaves.map(function(chave){
        if(chave !== VERSAO) return caches.delete(chave);
      }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function(evento){
  var req = evento.request;
  if(req.method !== "GET") return;

  var url = new URL(req.url);
  var ehFonte = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);

  if(ehFonte){
    evento.respondWith(
      caches.match(req).then(function(guardado){
        if(guardado) return guardado;
        return fetch(req).then(function(resposta){
          var copia = resposta.clone();
          caches.open(VERSAO).then(function(cache){ cache.put(req, copia); });
          return resposta;
        }).catch(function(){ return new Response("", { status: 504 }); });
      })
    );
    return;
  }

  if(url.origin !== self.location.origin) return;

  evento.respondWith(
    fetch(req).then(function(resposta){
      if(resposta && resposta.ok){
        var copia = resposta.clone();
        caches.open(VERSAO).then(function(cache){ cache.put(req, copia); });
      }
      return resposta;
    }).catch(function(){
      return caches.match(req).then(function(guardado){
        return guardado || caches.match("./index.html");
      });
    })
  );
});
