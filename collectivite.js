/* Commune ou département : les outils existent en deux versions, sur les mêmes pages.
   La version commune s'ouvre par défaut. « ?departement » dans l'adresse ouvre l'autre :
   …/Essai/?departement, …/Essai/marion/?departement, …/Essai/consignes/?departement#discours.
   Adresse courte, à dire ou à taper : …/Essai/departement (le dossier departement/ y renvoie).
   Ce fichier se charge juste avant le script de chaque page. */
(function () {
  "use strict";
  var DEP = new URLSearchParams(location.search).has("departement");
  function tous(selecteur, f) { Array.prototype.forEach.call(document.querySelectorAll(selecteur), f); }

  // Un lien vers un autre outil reste dans la version ouverte.
  function lien(adresse) {
    if (!DEP) return adresse;
    var i = adresse.indexOf("#"), ancre = i < 0 ? "" : adresse.slice(i), page = i < 0 ? adresse : adresse.slice(0, i);
    return page + (page.indexOf("?") < 0 ? "?" : "&") + "departement" + ancre;
  }

  window.COLLECTIVITE = {
    departement: DEP,
    choix: function (commune, departement) { return DEP ? departement : commune; },
    lien: lien
  };

  if (DEP) {
    tous("[data-departement]", function (el) { el.textContent = el.dataset.departement; });
    tous("[data-commune-seule]", function (el) { el.hidden = true; });
    tous("a[href]", function (a) {
      var h = a.dataset.departementHref || a.getAttribute("href");
      if (!/^([a-z]+:|#)/i.test(h)) a.setAttribute("href", lien(h));
    });
  }

  // Le lien discret vers l'autre version, sans perdre l'endroit où l'on est.
  tous("[data-version]", function (a) {
    function viser() {
      var reste = location.search.slice(1).split("&").filter(function (x) { return x && x.split("=")[0] !== "departement"; });
      if (!DEP) reste.push("departement");
      a.href = location.pathname + (reste.length ? "?" + reste.join("&") : "") + location.hash;
    }
    a.textContent = DEP ? "Passer à la version commune" : "Passer à la version département";
    a.hidden = false;
    viser();
    a.addEventListener("click", viser);
  });
})();
