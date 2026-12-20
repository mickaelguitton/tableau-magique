/* Lien entre un outil et le portail « Le tableau magique ».
   Chargé par le portail ET par chaque outil (<script src="../portail.js">).
   - affiche le numéro de version (venu de version.js) dans la signature ;
   - affiche les boutons « Accueil » (cachés quand l'outil est ouvert seul, hors du portail) ;
   - gère la page d'accueil du site : « Installer l'application » ou « Découvrir en ligne » ;
   - envoie des statistiques anonymes d'utilisation (aucun affichage) ;
   - active le fonctionnement hors ligne et la mise à jour automatique ;
   - empêche le zoom par double tape sur téléphone et tablette.
   M. Guitton — fichier mis au point avec l'aide de Claude AI. */
(function () {
  const racine = new URL('./', document.currentScript.src);          // adresse du portail
  const enLigne = /^https?:$/.test(location.protocol);

  /* 0. Couleurs des natures de mots, les mêmes dans tous les outils de grammaire
     (La gym des mots, Homophix, Accords parfaits).
     c : couleur de l'étiquette ; tx : couleur du mot écrit dessus (blanc sur les couleurs foncées,
     foncé sur les claires, pour rester lisible du fond de la classe) ; l : fond pâle (Accords parfaits).
     pp : participe passé employé avec un auxiliaire (rouge foncé, de la famille du verbe).
     Utilisables en JavaScript (self.NATURES_COULEURS) et en CSS (var(--nat-ver), var(--nat-ver-tx), var(--nat-ver-l)…). */
  self.NATURES_COULEURS = {
    ver:  { c: '#E23C4A', tx: '#ffffff', l: '#FDE1E3' },
    det:  { c: '#FFD93D', tx: '#26215c', l: '#FFF6D3' },
    nom:  { c: '#1E6FD9', tx: '#ffffff', l: '#DCEAFF' },
    adj:  { c: '#2A9D4B', tx: '#ffffff', l: '#DBF3E2' },
    pro:  { c: '#22C3D6', tx: '#26215c', l: '#D6F4F8' },
    adv:  { c: '#F59E0B', tx: '#26215c', l: '#FDEFD3' },
    conj: { c: '#E45BD8', tx: '#26215c', l: '#FADFF7' },
    prep: { c: '#7B3FB0', tx: '#ffffff', l: '#ECE0F5' },
    pp:   { c: '#9E1B32', tx: '#ffffff', l: '#F3D6D9' }
  };
  /* 0 bis. La police commune des boutons, menus et fenêtres : Nunito (enregistrée avec le portail, donc la même
     sur tous les ordinateurs, même sans connexion). Les textes lus par les élèves gardent la police choisie par chaque outil.
     Hauteur de ligne ramenée à celle de Segoe UI (police d'avant sur Windows) : les boutons gardent leur taille. */
  (function policeNunito() {
    const fichier = n => new URL('fonts/' + n, racine).href;
    const pre = document.createElement('link');                      // chargée tout de suite : pas de saut d'affichage
    pre.rel = 'preload'; pre.as = 'font'; pre.type = 'font/woff2'; pre.crossOrigin = 'anonymous'; pre.href = fichier('nunito-latin.woff2');
    document.head.prepend(pre);
    const st = document.createElement('style');
    st.textContent =
      `@font-face{font-family:"Nunito";font-style:normal;font-weight:200 1000;font-display:block;ascent-override:98.6%;descent-override:34.4%;line-gap-override:0%;src:url(${fichier('nunito-latin.woff2')}) format("woff2");` +
      `unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}` +
      `@font-face{font-family:"Nunito";font-style:normal;font-weight:200 1000;font-display:block;ascent-override:98.6%;descent-override:34.4%;line-gap-override:0%;src:url(${fichier('nunito-latin-ext.woff2')}) format("woff2");` +
      `unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}` +
      // Retours communs : juste (vert) et faux (rouge), avec leurs effets (secousse courte, petit « pop »)
      `:root{--juste:#1F9D55;--juste-f:#157A41;--juste-l:#E3F5EA;--faux:#D7263D;--faux-f:#A81C2F;--faux-l:#FDE4E7}` +
      `@keyframes tm-faux{0%,100%{transform:translateX(0)}20%{transform:translateX(-9px)}40%{transform:translateX(9px)}60%{transform:translateX(-6px)}80%{transform:translateX(6px)}}` +
      `@keyframes tm-juste{0%{transform:scale(1)}45%{transform:scale(1.12)}100%{transform:scale(1)}}` +
      `:root{--police-outil:"Nunito","Segoe UI",Arial,sans-serif}` +
      // Arial et Georgia ne sont pas sur tous les appareils (tablettes, téléphones, Linux) : on fournit des polices
      // aux mêmes mesures (Arimo pour Arial, Gelasio pour Georgia), pour un affichage identique partout.
      ['Arial', 'Helvetica', 'Helvetica Neue'].map(n =>
        `@font-face{font-family:"${n}";font-style:normal;font-weight:400 700;font-display:swap;src:url(${fichier('arimo.woff2')}) format("woff2")}` +
        `@font-face{font-family:"${n}";font-style:italic;font-weight:400 700;font-display:swap;src:url(${fichier('arimo-italique.woff2')}) format("woff2")}`).join('') +
      `@font-face{font-family:"Georgia";font-style:normal;font-weight:400 700;font-display:swap;src:url(${fichier('gelasio.woff2')}) format("woff2")}` +
      `@font-face{font-family:"Georgia";font-style:italic;font-weight:400 700;font-display:swap;src:url(${fichier('gelasio-italique.woff2')}) format("woff2")}`;
    document.head.prepend(st);
  })();
  (function variablesNatures() {
    const st = document.createElement('style');
    st.textContent = ':root{' + Object.entries(self.NATURES_COULEURS)
      .map(([k, v]) => `--nat-${k}:${v.c};--nat-${k}-tx:${v.tx};--nat-${k}-l:${v.l};`).join('') + '}';
    document.head.prepend(st);   // en premier : les outils peuvent s'en servir dans leurs propres variables
  })();

  /* 1. On est dans le portail : les boutons « Accueil » deviennent visibles */
  document.documentElement.classList.add('dans-portail');

  /* 1 ter. Téléphone et tablette : taper vite deux fois sur un bouton ne zoome plus l'écran (double tape).
     Le zoom en écartant deux doigts reste possible ; les zones qui gèrent leurs propres gestes (carte, figures) ne changent pas. */
  (function sansZoomDoubleTape() {
    const st = document.createElement('style');
    st.textContent = 'html{touch-action:manipulation}';
    document.head.appendChild(st);
  })();

  /* 1 bis. Téléphone tenu à l'horizontale : l'outil s'affiche comme sur un petit écran d'ordinateur
     (environ 600 px de haut, la largeur suit la forme de l'écran), réduit pour tenir dans le téléphone.
     On retrouve ainsi exactement la disposition du PC, dès l'ouverture, sans rien qui dépasse.
     En portrait, l'affichage normal revient (et le message « Tourne ton téléphone » reste affiché).
     Seulement dans les outils : la page d'accueil du portail garde son affichage pour téléphone. */
  (function affichagePC() {
    if (new URL('./', location.href).href === racine.href) return;                     // page d'accueil
    const meta = document.querySelector('meta[name="viewport"]');
    if (!meta) return;
    const telephone = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) <= 500;
    if (!telephone) return;
    const NORMAL = 'width=device-width, initial-scale=1';
    function regler() {
      const portrait = innerHeight > innerWidth;
      // innerWidth / innerHeight garde la forme de l'écran, quelle que soit la largeur déjà choisie
      const largeur = Math.max(1024, Math.min(1600, Math.round(600 * innerWidth / innerHeight)));
      const voulu = portrait ? NORMAL : 'width=' + largeur;
      if (meta.getAttribute('content') !== voulu) meta.setAttribute('content', voulu);
    }
    regler();
    matchMedia('(orientation: portrait)').addEventListener('change', () => {
      meta.setAttribute('content', NORMAL);               // on repart de la vraie taille de l'écran…
      requestAnimationFrame(() => requestAnimationFrame(regler));   // …puis on règle pour la nouvelle orientation
    });
  })();

  /* 2. Trois façons d'arriver :
     - dans l'APPLI INSTALLÉE : les tuiles s'affichent directement ;
     - sur le SITE, dans un onglet : la page d'accueil (titre, « Installer l'application », « Découvrir en ligne »,
       aperçus des outils) s'affiche à chaque nouvelle visite (classe « bienvenue », voir index.html) ;
     - après « Découvrir en ligne » : les tuiles et les outils s'utilisent dans l'onglet, jusqu'à sa fermeture
       (marque gardée en mémoire de session ; classe « en-ligne »).
     Un outil ouvert directement (lien partagé, moteur de recherche) s'utilise tout de suite, comme après
     « Découvrir en ligne » : son bouton « Accueil » mène aux tuiles et au bouton « Installer l'application ».
     Le fichier ouvert depuis le disque (file://) n'est pas concerné. */
  const dansAppli = ['fullscreen', 'standalone', 'minimal-ui', 'window-controls-overlay']
    .some(m => matchMedia('(display-mode: ' + m + ')').matches) || navigator.standalone === true;
  const surAccueil = new URL('./', location.href).href === racine.href;
  // Titre de la page : long pour les moteurs de recherche, court (data-court) dans l'appli et les statistiques
  const titreCourt = (document.querySelector('title') || {}).dataset?.court || document.title;
  if (dansAppli) document.title = titreCourt;
  let modeEnLigne = false;
  try { modeEnLigne = sessionStorage.getItem('tableau-en-ligne') === '1'; } catch (e) {}
  // Sur l'accueil, les tuiles ne restent affichées que si l'on revient d'un outil (bouton « Accueil »,
  // retour arrière) ou si l'on recharge la page. Adresse tapée, favori, lien venu d'ailleurs :
  // la page d'accueil (« Installer l'application » / « Découvrir en ligne ») s'affiche à nouveau.
  if (modeEnLigne && surAccueil && !dansAppli) {
    const nav = (performance.getEntriesByType('navigation')[0] || {}).type;
    const depuisPortail = document.referrer.startsWith(racine.href);
    if (!depuisPortail && nav !== 'reload' && nav !== 'back_forward') {
      modeEnLigne = false;
      try { sessionStorage.removeItem('tableau-en-ligne'); } catch (e) {}
    }
  }
  // L'appli installée laisse une marque (même site = même mémoire) : l'onglet du navigateur
  // saura ainsi qu'elle est déjà installée sur cet ordinateur.
  if (enLigne && dansAppli) { try { localStorage.setItem('tableau-installe', '1'); } catch (e) {} }
  if (enLigne && !dansAppli) {
    if (!surAccueil && !modeEnLigne) {
      try { sessionStorage.setItem('tableau-en-ligne', '1'); } catch (e) {}
      modeEnLigne = true;
    }
    document.documentElement.classList.add(modeEnLigne ? 'en-ligne' : 'bienvenue');
    // Chrome / Edge / Brave proposent l'installation par cet événement, parfois très tôt :
    // on le garde de côté pour le bouton « Installer l'application ».
    addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      window.propositionInstall = e;
      document.dispatchEvent(new Event('installation-possible'));
    });
  }
  /* Utilisé par la page d'accueil : passer en mode « Découvrir en ligne », ou revenir à l'accueil */
  window.TableauMagique = {
    decouvrirEnLigne() {
      try { sessionStorage.setItem('tableau-en-ligne', '1'); } catch (e) {}
      document.documentElement.classList.replace('bienvenue', 'en-ligne');
      modeEnLigne = true;
      compterPage();
    },
    revenirAccueil() {
      try { sessionStorage.removeItem('tableau-en-ligne'); } catch (e) {}
      document.documentElement.classList.replace('en-ligne', 'bienvenue');
      modeEnLigne = false;
      compterPage();
    }
  };

  /* 2 bis. Téléphone tenu en portrait (appli installée, ou outils utilisés en ligne) : message « Tourne ton téléphone ».
     Les outils sont pensés pour l'écran projeté, donc pour le paysage. Seuls les petits écrans tactiles
     sont concernés (téléphones) : les tablettes et les ordinateurs ne voient jamais ce message.
     La page d'accueil (avant le choix) n'est pas concernée : on peut installer en portrait. */
  if (enLigne) {
    const style = document.createElement('style');
    style.textContent = `
      #tourne-telephone{display:none}
      @media (orientation:portrait) and (max-width:599px) and (pointer:coarse){
        html:not(.bienvenue) #tourne-telephone{
          display:flex;position:fixed;inset:0;z-index:2147483647;flex-direction:column;align-items:center;justify-content:center;
          gap:24px;padding:32px;text-align:center;color:#26215c;font:600 24px 'Fredoka',system-ui,sans-serif;
          background:linear-gradient(120deg,#DDEFFF 0%,#E9E3FF 50%,#FFE6F1 100%);
        }
        #tourne-telephone svg{width:120px;height:120px;animation:tourne-tel 2.4s ease-in-out infinite}
        #tourne-telephone small{display:block;margin-top:8px;font-size:17px;line-height:1.35;font-weight:500;color:#5B6785}
      }
      @keyframes tourne-tel{0%,25%{transform:rotate(0)}55%,85%{transform:rotate(-90deg)}100%{transform:rotate(0)}}
      @media (prefers-reduced-motion:reduce){#tourne-telephone svg{animation:none;transform:rotate(-90deg)}}`;
    document.head.appendChild(style);
    const poser = () => {
      const d = document.createElement('div');
      d.id = 'tourne-telephone';
      d.setAttribute('role', 'alert');
      d.setAttribute('data-nosnippet', '');   // Google ne reprend pas ce message dans ses résultats
      d.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="18" y="6" width="28" height="52" rx="6" fill="#fff" stroke="#8E6CEF" stroke-width="4"/>'
        + '<rect x="23" y="13" width="18" height="34" rx="2" fill="#E9E3FF"/><circle cx="32" cy="52" r="2.5" fill="#8E6CEF"/></svg>'
        + '<div>Tourne ton téléphone<br><small>Le tableau magique s’utilise en mode paysage.</small></div>';
      document.body.appendChild(d);
    };
    if (document.body) poser(); else document.addEventListener('DOMContentLoaded', poser);
  }

  /* 3. Numéro de version dans la signature : celui de l'outil (outils.js), ou celui du portail sur l'accueil */
  function afficherVersion() {
    const dossier = location.pathname.replace(racine.pathname, '').split('/')[0];
    const outil = (self.OUTILS || []).find(o => o.dossier === dossier);
    const version = outil ? outil.version : (typeof APP_VERSION !== 'undefined' ? APP_VERSION : null);
    if (!version) return;
    document.querySelectorAll('.app-version').forEach(e => {
      e.textContent = ' – v' + version;
      e.parentElement.setAttribute('data-nosnippet', '');           // signature : pas reprise dans les résultats Google
    });
    const vnum = document.getElementById('vnum');                    // ligne existante du calcul mental
    if (vnum) vnum.textContent = ' – v' + version;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', afficherVersion);
  else afficherVersion();

  /* 3 ter. Outil en cours de test (etat: 'beta' dans outils.js) : une pastille « Version bêta / en test » est ajoutée dans la signature
     (en bas à droite, présente dans tous les outils), donc toujours visible et sans jamais recouvrir un bouton.
     On l'enlève en retirant « etat » de outils.js. */
  function afficherBeta() {
    const dossier = location.pathname.replace(racine.pathname, '').split('/')[0];
    const outil = (self.OUTILS || []).find(o => o.dossier === dossier);
    if (!outil || outil.etat !== 'beta') return;
    const signature = document.querySelector('.app-version, #vnum');   // le calcul mental a sa propre signature (#vnum)
    const parent = signature && signature.parentElement;
    if (!parent) return;
    const st = document.createElement('style');
    st.textContent = `.etiquette-beta{display:inline-block;margin-right:.5em;padding:0 8px;border-radius:999px;background:#FFE08A;color:#5b3a00;
      border:2px solid #5b3a00;font-weight:700;font-size:1em;line-height:1.35;user-select:none}`;
    const e = document.createElement('span');
    e.className = 'etiquette-beta'; e.textContent = 'Version bêta / en test';
    document.head.appendChild(st); parent.prepend(e);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', afficherBeta);
  else afficherBeta();

  /* 3 bis. « À propos de l'outil » : chaque outil a, en fin de page, une présentation pour les collègues
     (<dialog id="aPropos">, lisible aussi par les moteurs de recherche) et un lien dans sa signature
     (bouton data-a-propos). Ici : la mise en forme commune, aux couleurs de l'outil, et l'ouverture / fermeture. */
  function brancherAPropos() {
    const fenetre = document.getElementById('aPropos');
    if (!fenetre) return;
    const dossier = location.pathname.replace(racine.pathname, '').split('/')[0];
    const outil = (self.OUTILS || []).find(o => o.dossier === dossier) || {};
    const c = outil.couleur || '#6A4BD1';
    const style = document.createElement('style');
    style.textContent = `
      .signature-bas{position:fixed;right:16px;bottom:5px;z-index:20;font:11px/1.3 "Segoe UI",Arial,sans-serif;text-align:right}
      #aPropos{position:fixed!important;inset:0!important;margin:auto!important;height:fit-content;border:none!important;border-radius:22px;padding:0!important;width:min(840px,94vw)!important;max-width:none!important;max-height:88vh;color:#222!important;background:#fff!important;
        box-shadow:0 10px 40px rgba(0,0,0,.25);font:16px/1.5 var(--police-outil);text-align:left}
      #aPropos article:focus,#aPropos:focus{outline:none}
      #aPropos[open]{display:flex!important;flex-direction:column!important}   /* en colonne : le bas reste toujours visible */
      #aPropos[open]>article{flex:1 1 auto!important;min-height:0!important;max-height:none!important}
      #aPropos[open]>.bas,#aPropos[open]>.pied{flex:none!important}
      #aPropos::backdrop{background:rgba(0,0,0,.4)}
      #aPropos article{margin:0;border:none;background:none;box-shadow:none;padding:24px 30px 8px;overflow-y:auto;max-height:calc(88vh - 70px);box-sizing:border-box}
      #aPropos h2{margin:0 0 4px;color:var(--apropos-titre,var(--barre-acc,${c}));font-weight:700;font-size:27px;line-height:1.25;font-family:inherit;text-shadow:none;letter-spacing:0}
      #aPropos .chapeau{margin:0 0 10px;font-weight:600;color:#444;font-size:17.5px;line-height:1.4}
      #aPropos h3{margin:18px 0 4px;color:var(--apropos-titre,var(--barre-acc,${c}));font-weight:700;font-size:19.5px;line-height:1.3;font-family:inherit;text-shadow:none;letter-spacing:0}
      #aPropos p,#aPropos li{font-size:17.5px;line-height:1.45;color:#222;margin:4px 0}
      #aPropos ul{margin:4px 0;padding-left:1.3em;list-style:disc}
      #aPropos b{color:#111}
      #aPropos .licence{margin-top:16px;font-size:15px;color:#666}
      #aPropos>.bas,#aPropos>.pied{position:static!important;inset:auto!important;z-index:auto!important;transform:none!important;opacity:1!important;pointer-events:auto!important;
        display:flex!important;flex-direction:row!important;justify-content:flex-end!important;align-items:center!important;gap:12px!important;width:auto!important;
        margin:0!important;padding:10px 22px 16px!important;border:none!important;border-top:2px solid #eee!important;background:#fff!important;box-shadow:none!important}
      #aPropos .lien-portail{margin-right:auto;display:flex;align-items:center;gap:8px;color:#2B3A67;font-weight:600;font-size:16px;text-decoration:none}
      #aPropos .lien-portail img{width:26px;height:26px;border-radius:22%}
      #aPropos .lien-portail b{color:#7048E8}
      #aPropos .lien-portail:hover span,#aPropos .lien-portail:focus-visible span{text-decoration:underline}
      #aPropos .bas .lien-ecrire,#aPropos .pied .lien-ecrire{all:unset;cursor:pointer;padding:0;background:none;font-weight:700;font-size:16px;color:var(--apropos-titre,var(--barre-acc,${c}));margin-right:auto}
      #aPropos .bas .lien-ecrire:hover,#aPropos .bas .lien-ecrire:focus-visible{text-decoration:underline}
      #aPropos .lien-portail{margin-right:18px!important}
      #aPropos .bas{flex-wrap:wrap}
      #aPropos .bas button,#aPropos .pied button{all:unset;cursor:pointer;border-radius:999px;padding:10px 24px;font-size:17px;background:var(--barre-acc,${c});color:var(--barre-acc-tx,#fff);font-weight:700}`;
    document.head.appendChild(style);
    // En bas de la fenêtre : lien vers le portail, pour les collègues arrivés directement sur un outil
    const pied = fenetre.querySelector('.bas, .pied');
    if (pied) {
      const lien = document.createElement('a');
      lien.className = 'lien-portail';
      lien.href = racine.href;
      lien.innerHTML = '<img src="' + new URL('images/icone-tableau.svg', racine).href + '" alt="">'
        + '<span>Le tableau <b>magique</b> · voir tous les outils</span>';
      pied.prepend(lien);
      // « Une erreur ? Une idée ? » : ouvre la fenêtre pour écrire à l'auteur, avec l'outil et sa version déjà remplis
      const ecrire = document.createElement('button');
      ecrire.type = 'button'; ecrire.className = 'lien-ecrire'; ecrire.textContent = 'Une erreur ? Une idée ?';
      ecrire.addEventListener('click', () => { fenetre.close(); self.ecrireAuteur({ outil: dossier }); });
      lien.after(ecrire);
    }
    // Le bouton rond « ? » en haut à droite, le même dans tous les outils : le lien de la signature est trop discret.
    // Il pulse doucement à la première visite de l'outil, puis plus jamais (marque gardée dans le navigateur).
    const aide = document.createElement('button');
    aide.type = 'button'; aide.className = 'bouton-aide'; aide.setAttribute('data-a-propos', '');
    aide.setAttribute('aria-label', 'À propos de l\'outil : explications'); aide.title = 'À propos de l\'outil';
    aide.textContent = '?';
    let dejaVu = false; try { dejaVu = localStorage.getItem('aideVue:' + dossier) === '1'; localStorage.setItem('aideVue:' + dossier, '1'); } catch (e) {}
    if (!dejaVu) aide.classList.add('pulse');
    document.body.appendChild(aide);
    style.textContent += `
      .bouton-aide{all:unset;box-sizing:border-box;position:fixed;bottom:46px;right:12px;z-index:25;width:46px;height:46px;border-radius:50%;cursor:pointer;
        display:flex;align-items:center;justify-content:center;background:var(--barre-acc,${c});color:var(--barre-acc-tx,#fff);font:700 26px/1 "Fredoka","Segoe UI",Arial,sans-serif;
        border:3px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,.28)}
      .bouton-aide:hover{filter:brightness(1.1)}
      .bouton-aide:focus-visible{outline:3px solid ${c};outline-offset:3px}
      .bouton-aide.pulse{animation:pulse-aide 1.4s ease-in-out 3}
      @keyframes pulse-aide{0%,100%{transform:scale(1);box-shadow:0 3px 10px rgba(0,0,0,.28)}50%{transform:scale(1.22);box-shadow:0 0 0 10px rgba(255,255,255,.55),0 3px 10px rgba(0,0,0,.28)}}
      @media (max-width:1100px){.bouton-aide{width:38px;height:38px;right:6px;bottom:42px;font-size:22px}}
      @media print{.bouton-aide{display:none}}`;
    document.querySelectorAll('[data-a-propos]').forEach(b => b.addEventListener('click', e => {
      e.stopPropagation();
      fenetre.showModal();
    }));
    fenetre.querySelector('[data-fermer-a-propos]').addEventListener('click', () => fenetre.close());
    fenetre.addEventListener('click', e => { if (e.target === fenetre) fenetre.close(); });   // clic à côté
    // Les touches tapées dans la fenêtre ne pilotent pas l'outil (Espace, flèches…) ; Échap la ferme
    fenetre.addEventListener('keydown', e => e.stopPropagation());
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', brancherAPropos);
  else brancherAPropos();

  /* 3 ter. Fenêtre « Imprimer » commune : <dialog class="impr">, aux couleurs d'Accueil.
     Dans l'outil :
       <dialog class="impr" id="…"><article>
         <h2>Imprimer</h2><p class="chapeau">Ce qu'on obtient.</p>
         <div class="impr-ligne"><span class="impr-lab">Réglage</span>
           <div class="impr-choix"><label><input type="radio" name="…" value="…">Choix</label>…</div></div>
         <p class="impr-res">Résumé de la fiche.</p>
       </article><div class="bas"><button type="button" data-fermer-impr>Annuler</button><button type="button" class="impr-go">Créer la fiche Word</button></div></dialog>
     Les cases à cocher et boutons radio deviennent des pastilles (la pastille choisie est remplie).
     Une case <input type="checkbox" data-oui-non> devient deux pastilles « Oui » « Non ».
     L'outil garde sa propre logique (ids, name, événements « change ») : rien d'autre à changer. */
  function brancherImprimer(liste) {
    const fenetres = (liste && liste.length !== undefined) ? liste : document.querySelectorAll('dialog.impr');
    if (!fenetres.length) return;
    if (!document.getElementById('style-impr')) {   // la mise en forme n'est ajoutée qu'une fois
    const dossier = location.pathname.replace(racine.pathname, '').split('/')[0];
    const outil = (self.OUTILS || []).find(o => o.dossier === dossier) || {};
    const c = outil.couleur || '#6A4BD1';
    const acc = `var(--barre-acc,${c})`, tx = 'var(--barre-acc-tx,#fff)', titre = `var(--apropos-titre,${acc})`;
    const style = document.createElement('style');
    style.id = 'style-impr';
    style.textContent = `
      dialog.impr{position:fixed!important;inset:0!important;margin:auto!important;height:fit-content;border:none!important;border-radius:22px!important;padding:0!important;
        width:min(720px,94vw)!important;max-width:none!important;max-height:90vh;color:#222!important;background:#fff!important;box-shadow:0 10px 40px rgba(0,0,0,.25)!important;
        font:16px/1.4 var(--police-outil)!important;text-align:left;overflow:hidden}
      dialog.impr::backdrop{background:rgba(0,0,0,.4)}
      dialog.impr[open]{display:flex!important;flex-direction:column!important;grid-template-columns:none!important;gap:0!important}   /* en colonne : le bas reste toujours visible */
      dialog.impr[open]>article{flex:1 1 auto!important;min-height:0!important;max-height:none!important}
      dialog.impr[open]>.bas{flex:none!important}
      dialog.impr:not([open]){display:none!important}
      dialog.impr:focus,dialog.impr article:focus{outline:none}
      dialog.impr article{margin:0;padding:24px 30px 10px;overflow-y:auto;max-height:calc(90vh - 76px);box-sizing:border-box;background:none;border:none;box-shadow:none}
      dialog.impr h2{margin:0 0 4px;color:${titre};font-weight:700;font-size:27px;line-height:1.25;font-family:inherit;text-shadow:none;letter-spacing:0;text-align:left}
      dialog.impr .chapeau{margin:0 0 14px;font-weight:600;color:#444;font-size:17px}
      dialog.impr .impr-ligne{display:grid;grid-template-columns:190px 1fr;align-items:start;gap:6px 14px;padding:9px 0;border-top:1px solid #eee}
      dialog.impr .impr-lab{font-size:17px;font-weight:700;color:#222;padding-top:7px}
      dialog.impr .impr-choix{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
      dialog.impr .impr-choix label,dialog.impr .impr-p{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:16px;font-weight:600;line-height:1.2;
        padding:7px 16px;border-radius:999px;border:2px solid ${titre};color:${titre};background:#fff;user-select:none}
      dialog.impr .impr-choix label:has(input:checked),dialog.impr .impr-p[aria-pressed="true"]{background:${acc};border-color:${acc};color:${tx}}
      dialog.impr .impr-choix label:has(input:disabled){opacity:.35;cursor:not-allowed}
      dialog.impr .impr-choix label:has(input:focus-visible),dialog.impr .impr-p:focus-visible{outline:3px solid ${acc};outline-offset:2px}
      dialog.impr .impr-choix button{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;font-size:16px;font-weight:600;line-height:1.2;
        padding:7px 16px;min-width:44px;border-radius:999px;border:2px solid ${titre};color:${titre};background:#fff;user-select:none}
      dialog.impr .impr-choix button.on,dialog.impr .impr-choix button.actif,dialog.impr .impr-choix button[aria-pressed="true"]{background:${acc};border-color:${acc};color:${tx}}
      dialog.impr .impr-choix button:disabled{opacity:.35;cursor:not-allowed}
      dialog.impr .impr-choix button:focus-visible{outline:3px solid ${acc};outline-offset:2px}
      dialog.impr .impr-choix button.off{opacity:.35;cursor:not-allowed}
      dialog.impr .impr-info{margin:4px 0 0;font-size:14.5px;color:#666}
      dialog.impr .impr-erreur{margin:10px 0 0;padding:8px 12px;border-radius:12px;background:#fdecec;color:#a12222;font-weight:700}
      dialog.impr .impr-erreur[hidden]{display:none}
      dialog.impr .impr-choix button.impr-rond{width:36px;height:36px;min-width:0;padding:0;font-size:20px;font-weight:700}
      dialog.impr .impr-choix .impr-val{font-size:20px;font-weight:700;min-width:1.6em;text-align:center;color:#222}
      dialog.impr .impr-choix .impr-sous{font-size:15px;color:#666;font-weight:600}
      dialog.impr .impr-choix button.impr-lien{border:none;padding:4px 0;background:none;color:${titre}}
      dialog.impr .impr-choix button.impr-lien:hover{text-decoration:underline}
      dialog.impr .impr-choix input{position:absolute;opacity:0;width:1px;height:1px;margin:0;pointer-events:none}
      dialog.impr .impr-choix .cache-oui-non{display:none!important}
      dialog.impr .impr-note{grid-column:2;font-size:14.5px;color:#666;white-space:pre-line}
      dialog.impr .impr-res{margin:10px 0 0;padding-top:10px;border-top:1px solid #eee;font-size:16px;color:#555}
      dialog.impr>.bas{position:static!important;inset:auto!important;z-index:auto!important;transform:none!important;opacity:1!important;pointer-events:auto!important;
        display:flex!important;flex-direction:row!important;justify-content:flex-end!important;align-items:center!important;gap:12px!important;width:auto!important;
        margin:0!important;padding:12px 22px 18px!important;border:none!important;border-top:2px solid #eee!important;background:#fff!important;box-shadow:none!important}
      dialog.impr .bas button{all:unset;box-sizing:border-box;cursor:pointer;border-radius:999px;padding:10px 24px;font-size:17px;font-weight:700;border:2.5px solid ${titre};color:${titre};background:#fff}
      dialog.impr .bas button.impr-go{background:${acc};border-color:${acc};color:${tx}}
      dialog.impr .bas button:disabled{opacity:.4;cursor:not-allowed}
      dialog.impr .bas button:focus-visible{outline:3px solid ${acc};outline-offset:2px}
      dialog.impr textarea,dialog.impr select,dialog.impr input.impr-champ{box-sizing:border-box;width:100%;font:17px/1.4 var(--police-outil);color:#222;
        border:2px solid #cfcae6;border-radius:12px;padding:9px 12px;background:#fff}
      dialog.impr textarea{min-height:150px;resize:vertical}
      dialog.impr textarea:focus,dialog.impr select:focus,dialog.impr input.impr-champ:focus{outline:3px solid ${acc};outline-offset:1px;border-color:transparent}
      dialog.impr .impr-res.ok{color:var(--juste-f,#157A41);font-weight:700}
      dialog.impr .impr-res.ko{color:var(--faux-f,#A81C2F);font-weight:700}
      @media (max-width:640px){dialog.impr .impr-ligne{grid-template-columns:1fr}dialog.impr .impr-note{grid-column:1}}`;
    document.head.appendChild(style);
    }
    fenetres.forEach(fen => {
      // Cases « Oui / Non »
      const synchros = [];
      fen.querySelectorAll('input[type="checkbox"][data-oui-non]').forEach(cb => {
        const lab = cb.closest('label') || cb;
        const oui = document.createElement('button'), non = document.createElement('button');
        oui.type = non.type = 'button'; oui.className = non.className = 'impr-p';
        oui.textContent = 'Oui'; non.textContent = 'Non';
        const maj = () => { oui.setAttribute('aria-pressed', cb.checked); non.setAttribute('aria-pressed', !cb.checked); oui.disabled = non.disabled = cb.disabled; };
        const choisir = v => { if (cb.checked !== v) { cb.checked = v; cb.dispatchEvent(new Event('change', { bubbles: true })); cb.dispatchEvent(new Event('input', { bubbles: true })); } maj(); };
        oui.onclick = () => choisir(true); non.onclick = () => choisir(false);
        cb.addEventListener('change', maj);
        lab.classList.add('cache-oui-non');
        lab.after(oui, non); maj(); synchros.push(maj);
      });
      // À chaque ouverture, les pastilles « Oui / Non » suivent les cases (l'outil peut les avoir changées)
      // À l'ouverture : le focus va sur la fenêtre elle-même (pas d'anneau sur la première pastille)
      if (!fen.hasAttribute('tabindex')) fen.setAttribute('tabindex', '-1');
      new MutationObserver(() => { if (fen.open) { synchros.forEach(f => f()); requestAnimationFrame(() => fen.focus({ preventScroll: true })); } }).observe(fen, { attributes: true, attributeFilter: ['open'] });
      fen.querySelectorAll('[data-fermer-impr]').forEach(b => b.addEventListener('click', () => fen.close()));
      fen.addEventListener('click', e => { if (e.target === fen) fen.close(); });   // clic à côté
      fen.addEventListener('keydown', e => { if (e.key !== 'Escape') e.stopPropagation(); });   // les touches ne pilotent pas l'outil
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => brancherImprimer());   // sans argument : toutes les fenêtres
  else brancherImprimer();

  /* 3 quater. « Une erreur ? Une idée ? » : fenêtre commune pour écrire à l'auteur, sans afficher son adresse.
     Le message part par le service Web3Forms, qui le transmet par e-mail (la clé ci-dessous est publique :
     elle permet seulement d'envoyer un message à l'auteur, elle ne révèle pas son adresse).
     Ouverture : self.ecrireAuteur({ outil: 'dossier', type: 'erreur' | 'idee', texte: '…', apresEnvoi: fonction }). */
  const CLE_WEB3FORMS = 'c067c9a0-a39d-4b08-bd42-2bf97fed75a0';
  let fenEcrire = null, apresEnvoi = null;
  function creerFenetreEcrire() {
    const outils = (self.OUTILS || []).map(o => `<option value="${o.dossier}">${o.nom}</option>`).join('');
    fenEcrire = document.createElement('dialog');
    fenEcrire.className = 'impr'; fenEcrire.id = 'ecrireAuteur'; fenEcrire.setAttribute('aria-labelledby', 'ecrireTitre');
    fenEcrire.innerHTML = `<article>
        <h2 id="ecrireTitre">Une erreur ? Une idée ?</h2>
        <p class="chapeau">Votre message arrive directement à M. Guitton, l’auteur du tableau magique.</p>
        <div class="impr-ligne"><span class="impr-lab">C’est</span>
          <div class="impr-choix"><label><input type="radio" name="ecrireType" value="Une erreur" checked>Une erreur</label><label><input type="radio" name="ecrireType" value="Une idée">Une idée</label><label><input type="radio" name="ecrireType" value="Autre chose">Autre chose</label></div></div>
        <div class="impr-ligne"><span class="impr-lab">Outil</span><div><select id="ecrireOutil"><option value="">Le portail, ou tous les outils</option>${outils}</select></div></div>
        <div class="impr-ligne"><span class="impr-lab">Message</span><div><textarea id="ecrireMessage" maxlength="5000" placeholder="Ce qui ne va pas, ou votre idée…"></textarea></div></div>
        <div class="impr-ligne"><span class="impr-lab">Votre e-mail</span><div><input type="email" class="impr-champ" id="ecrireEmail" placeholder="Facultatif : pour recevoir une réponse"></div></div>
        <input type="checkbox" name="botcheck" id="ecrireRobot" tabindex="-1" autocomplete="off" style="display:none">
        <p class="impr-res" id="ecrireEtat" aria-live="polite"></p>
      </article><div class="bas"><button type="button" data-fermer-impr>Annuler</button><button type="button" class="impr-go" id="ecrireEnvoyer">Envoyer</button></div>`;
    document.body.appendChild(fenEcrire);
    brancherImprimer([fenEcrire]);
    const $e = id => fenEcrire.querySelector('#' + id);
    const etat = (txt, cls) => { const p = $e('ecrireEtat'); p.textContent = txt; p.className = 'impr-res' + (cls ? ' ' + cls : ''); };
    const majBouton = () => { $e('ecrireEnvoyer').disabled = !$e('ecrireMessage').value.trim(); };
    $e('ecrireMessage').addEventListener('input', majBouton);
    $e('ecrireEnvoyer').addEventListener('click', async () => {
      const message = $e('ecrireMessage').value.trim();
      if (!message) return;
      if (!navigator.onLine) { etat('Pas de connexion internet : votre message est gardé, réessayez plus tard.', 'ko'); return; }
      const type = fenEcrire.querySelector('input[name="ecrireType"]:checked').value;
      const outil = (self.OUTILS || []).find(o => o.dossier === $e('ecrireOutil').value);
      const nomOutil = outil ? outil.nom + ' v' + outil.version : 'Le portail';
      const donnees = {
        access_key: CLE_WEB3FORMS,
        subject: 'Le tableau magique : ' + type.toLowerCase() + ' · ' + nomOutil,
        from_name: 'Le tableau magique',
        'Type': type, 'Outil': nomOutil, 'Message': message,
        'Portail': 'v' + (self.APP_VERSION || '?'), 'Page': location.href,
        botcheck: $e('ecrireRobot').checked
      };
      const email = $e('ecrireEmail').value.trim();
      if (email) donnees.email = email;
      $e('ecrireEnvoyer').disabled = true; etat('Envoi en cours…');
      try {
        const r = await fetch('https://api.web3forms.com/submit', {
          method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(donnees)
        });
        if (!r.ok) throw new Error(r.status);
        etat('Merci ! Votre message est bien parti.', 'ok');
        $e('ecrireMessage').value = '';
        const suite = apresEnvoi; apresEnvoi = null;
        setTimeout(() => { fenEcrire.close(); if (suite) suite(); }, 1600);
      } catch (err) {
        etat('L’envoi n’a pas marché : votre message est gardé, réessayez dans un moment.', 'ko');
        majBouton();
      }
    });
  }
  self.ecrireAuteur = function (o = {}) {
    if (!fenEcrire) creerFenetreEcrire();
    const $e = id => fenEcrire.querySelector('#' + id);
    const dossier = o.outil !== undefined ? o.outil : location.pathname.replace(racine.pathname, '').split('/')[0];
    $e('ecrireOutil').value = (self.OUTILS || []).some(x => x.dossier === dossier) ? dossier : '';
    const t = fenEcrire.querySelector(`input[name="ecrireType"][value="${o.type === 'idee' ? 'Une idée' : 'Une erreur'}"]`); if (t) t.checked = true;
    if (o.texte) $e('ecrireMessage').value = o.texte;
    apresEnvoi = o.apresEnvoi || null;
    $e('ecrireEtat').textContent = ''; $e('ecrireEtat').className = 'impr-res';
    $e('ecrireEnvoyer').disabled = !$e('ecrireMessage').value.trim();
    fenEcrire.showModal();
  };

  /* 4. Statistiques anonymes (GoatCounter, tableau de bord : https://cartable-magique.goatcounter.com)
     Rien n'est affiché dans l'appli. Aucune donnée personnelle, aucun cookie, aucun identifiant :
     - « Installation »        : quelqu'un vient d'installer l'appli ;
     - « Nouvel ordinateur »   : première ouverture de l'appli sur un ordinateur (envoyé une seule fois par ordinateur) ;
     - pages « /accueil », « /calcul-mental »… : chaque ouverture du portail ou d'un outil dans l'appli ;
     - pages « /bienvenue » : la page d'accueil du site (avant le choix « Installer » / « Découvrir en ligne ») ;
     - pages « /en-ligne/accueil », « /en-ligne/calcul-mental »… : le même usage, sans installation.
     Le nombre de « Nouvel ordinateur » = nombre d'ordinateurs différents qui utilisent l'appli.
     Sans internet, rien n'est envoyé (l'appli fonctionne normalement). */
  const STATS = 'https://cartable-magique.goatcounter.com/count';
  function compter(chemin, titre, evenement, quandEnvoye) {
    if (!enLigne || !navigator.onLine) return;
    const img = new Image();
    if (quandEnvoye) img.onload = quandEnvoye;
    img.src = STATS + '?p=' + encodeURIComponent(chemin) + '&t=' + encodeURIComponent(titre)
            + (evenement ? '&e=true' : '') + '&rnd=' + Math.random().toString(36).slice(2);
  }
  addEventListener('appinstalled', () => compter('installation', 'Installation de l’appli', true));
  /* Ouverture de la page en cours (accueil ou outil), selon la façon d'utiliser le tableau magique */
  function compterPage() {
    if (!enLigne) return;
    const page = surAccueil ? 'accueil' : location.pathname.replace(racine.pathname, '').replace(/\/(index\.html)?$/, '');
    if (dansAppli) compter('/' + page, titreCourt || page, false);
    else if (modeEnLigne) compter('/en-ligne/' + page, 'En ligne : ' + (titreCourt || page), false);
    else compter('/bienvenue', 'Page d’accueil (avant installation)', false);
  }
  compterPage();
  if (enLigne && dansAppli) {
    // Une seule fois par ordinateur : la marque n'est posée qu'une fois l'envoi réussi
    let dejaCompte = false;
    // (clé héritée de l'ancien nom « Le cartable magique » : un appareil déjà compté ne l'est pas une 2e fois)
    try { dejaCompte = localStorage.getItem('cartable-compte') === '1'; } catch (e) {}
    if (!dejaCompte) compter('nouvel-ordinateur', 'Nouvel ordinateur', true,
      () => { try { localStorage.setItem('cartable-compte', '1'); } catch (e) {} });
  }

  /* 5. Hors ligne et mise à jour automatique (seulement sur le site hébergé) */
  if (!enLigne || !('serviceWorker' in navigator)) return;
  const avaitVersion = !!navigator.serviceWorker.controller;          // faux à la toute première visite
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    // Nouvelle version installée : l'accueil se recharge tout de suite ;
    // dans un outil, on ne coupe pas l'activité : la nouvelle version servira au prochain retour à l'accueil.
    if (avaitVersion && surAccueil) location.reload();
  });
  navigator.serviceWorker.register(new URL('sw.js', racine), { scope: racine.pathname, updateViaCache: 'none' })
    .then(reg => {
      const verifier = () => { if (navigator.onLine) reg.update().catch(() => {}); };
      verifier();
      setInterval(verifier, 30 * 60 * 1000);
      document.addEventListener('visibilitychange', () => { if (!document.hidden) verifier(); });
    })
    .catch(() => {});
})();
