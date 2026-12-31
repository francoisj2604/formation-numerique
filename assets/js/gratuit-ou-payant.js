/* Gratuit ou payant ? : mini-quiz, réflexion et fiche de travail (sauvegarde + PDF) */
(function () {
  const $ = id => document.getElementById('gp-' + id);

  /* ---------- Mini-quiz : phrases à compléter (jeux.js) ---------- */
  const quiz = $('quiz');
  if (quiz) {
    const Q = [
      ['Une appli gratuite avec des options payantes suit le modèle ___.', ['freemium', 'open source', 'illimité'], 'Freemium : la base est gratuite, le reste se paie.'],
      ['Sur une plateforme gratuite remplie de publicités, ce sont les ___ qui paient.', ['annonceurs', 'élèves', 'développeurs'], 'Les annonceurs paient pour montrer leurs publicités.'],
      ['Dans un logiciel open source, tout le monde peut lire et modifier le ___.', ['code', 'prix', 'mot de passe'], '« Open source » parle des droits sur le code, pas du prix.'],
      ['Un logiciel open source peut être gratuit ou ___.', ['payant', 'secret', 'interdit'], 'L’open source concerne le code : le créateur peut quand même demander un paiement.'],
      ['Pour te proposer des vidéos, une plateforme utilise tes ___ : ce que tu regardes et ce que tu aimes.', ['données', 'devoirs', 'écouteurs'], 'Ce que tu fais dans l’appli aide à choisir les vidéos suivantes.'],
      ['Certains logiciels gratuits vivent grâce aux ___ de leurs utilisateurs.', ['dons', 'mots de passe', 'fautes'], 'C’est le cas de LibreOffice. D’autres vivent de la publicité ou des abonnements.']
    ].map(([t, o, e]) => ({ t, o, c: 0, e }));
    const CLE = 'fn-quiz-gop';
    let rep = {}; try { rep = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { }
    const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(rep)); } catch (e) { } };
    Formats.jouer(quiz, {
      id: 'gop-quiz', f: 'banque', items: Q, passeport: true, rep: () => rep,
      choisir(i, j) { rep[i] = j; garder(); },
      noter(i, j) { window.Revoir && Revoir.noter(quiz, 'gop-quiz', i, { x: 'Le mini-quiz', t: Q[i].t.replace('___', '…'), o: Q[i].o, c: 0, e: Q[i].e }, j); },
      refaire() { rep = {}; garder(); Melange.neuf('gop-quiz'); }
    });
  }

  /* ---------- Réfléchissons ensemble ---------- */
  const copier = $('copier');
  if (copier) copier.addEventListener('click', async () => {
    const choix = document.querySelector('input[name="gp-app"]:checked');
    const zone = $('reflexion');
    const statut = $('copie-statut');
    const texte = (choix ? choix.value + '\n\n' : '') + zone.value;
    if (!texte.trim()) { statut.textContent = 'Choisis une application ou écris ton explication.'; return; }
    try { await navigator.clipboard.writeText(texte); statut.textContent = 'Réponse copiée !'; }
    catch (e) { zone.focus(); zone.select(); statut.textContent = 'Copie ton texte sélectionné avec ⌘ C ou Ctrl C.'; }
  });

  /* ---------- Fiche de travail ---------- */
  const fiche = document.querySelector('[data-activite="logiciels"]');
  if (!fiche) return;
  const CLE = 'fn-fiche-logiciels';
  const OUTILS = ['VLC', 'CapCut', 'Signal (messagerie)', 'Instagram', 'Goodnotes', 'ChatGPT'];
  const CATS = ['Gratuit', 'Open source', 'Freemium', 'Payant'];
  const statut = $('statut');
  const champs = fiche.querySelectorAll('input[type=text], input[type=date], textarea, input[type=checkbox]');
  let memo = {};
  try { memo = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { }
  champs.forEach(el => {
    if (el.id in memo) { if (el.type === 'checkbox') el.checked = !!memo[el.id]; else el.value = memo[el.id]; }
    el.addEventListener(el.type === 'checkbox' || el.type === 'date' ? 'change' : 'input', () => {
      memo[el.id] = el.type === 'checkbox' ? el.checked : el.value;
      try { localStorage.setItem(CLE, JSON.stringify(memo)); } catch (e) { }
    });
  });

  $('effacer').addEventListener('click', () => {
    if (!confirm('Effacer toutes les réponses de la fiche de travail ? Cette action est définitive.')) return;
    champs.forEach(el => { if (el.type === 'checkbox') el.checked = false; else el.value = ''; });
    memo = {}; try { localStorage.removeItem(CLE); } catch (e) { }
    statut.textContent = 'Les réponses ont été effacées.';
  });

  let chargement;
  function chargerPDF() {
    if (window.jspdf) return Promise.resolve();
    if (!chargement) chargement = new Promise((ok, ko) => {
      const s = document.createElement('script');
      s.src = (document.body.dataset.root || '') + 'assets/js/vendor/jspdf-autotable.min.js?v=0f79c3f6';
      s.onload = ok; s.onerror = ko; document.head.appendChild(s);
    });
    return chargement;
  }
  $('pdf').addEventListener('click', () => {
    statut.textContent = 'Préparation du PDF…';
    chargerPDF().then(creerPDF).catch(() => { statut.textContent = 'Le PDF n’a pas pu être créé. Réessaie dans un instant.'; });
  });

  const propre = s => (s || '').replace(/[’‘]/g, "'").replace(/[“”«»]/g, '"').replace(/[–—]/g, '-').replace(/œ/g, 'oe').replace(/…/g, '...').replace(/[\u00a0\u202f]/g, ' ');
  const val = id => propre(($(id).value || '').trim()) || 'Non renseigné';
  const dateFr = id => { const v = $(id).value; if (!v) return 'Non renseignée'; const [a, m, j] = v.split('-'); return j + '/' + m + '/' + a; };

  function creerPDF() {
    try {
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ unit: 'mm', format: 'a4' });
      const pink = [208, 19, 127], ink = [36, 33, 42], gray = [242, 242, 242];
      let y = 18;
      const text = (s, size = 11, color = ink, bold = false) => { pdf.setFont('helvetica', bold ? 'bold' : 'normal'); pdf.setFontSize(size); pdf.setTextColor(...color); for (const line of pdf.splitTextToSize(propre(s), 174)) { if (y > 272) { pdf.addPage(); y = 18; } pdf.text(line, 18, y); y += size * .48; } y += 3; };
      const table = (head, body, widths) => {
        pdf.autoTable({ startY: y, margin: { left: 18, right: 18, top: 18, bottom: 19 }, head: [head], body, theme: 'grid', styles: { font: 'helvetica', fontSize: 11, textColor: ink, lineColor: [220, 220, 220], lineWidth: .25, cellPadding: 4, overflow: 'linebreak' }, headStyles: { fillColor: pink, textColor: 255, fontStyle: 'bold' }, alternateRowStyles: { fillColor: gray }, columnStyles: widths || {} });
        y = pdf.lastAutoTable.finalY + 8;
      };
      pdf.setFillColor(...pink); pdf.roundedRect(14, 13, 182, 34, 4, 4, 'F'); pdf.setTextColor(255); pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(21); pdf.text('Fiche de recherche', 21, 26); pdf.setFontSize(15); pdf.text('Logiciels et plateformes numériques', 21, 37); y = 56;
      text('Cours de formation numérique | Gratuit ou payant ?', 10);
      table(['Nom et prénom', 'Classe'], [[val('nom'), val('classe')]], { 0: { cellWidth: 120 }, 1: { cellWidth: 54 } });
      text('Ta mission', 16, pink, true);
      text('Recherche les catégories correspondant à chacun des six outils. Plusieurs catégories peuvent se cumuler : gratuit, open source, freemium et payant. Justifie chaque catégorie cochée avec au moins une preuve (lien précis et court extrait ou observation). Si une information est introuvable, indique "non vérifié".');
      table(['Outil', 'Catégorie(s) retenue(s)'], OUTILS.map((n, i) => [n, CATS.filter((c, j) => $('t' + i + '-c' + j).checked).join(', ') || 'Aucune']), { 0: { cellWidth: 60 }, 1: { cellWidth: 114 } });
      OUTILS.forEach((n, i) => {
        pdf.addPage(); y = 18;
        text((i + 1) + '. ' + n, 19, pink, true);
        table(['Version, offre ou service', 'Date de consultation'], [[val('t' + i + '-version'), dateFr('t' + i + '-date')]], { 0: { cellWidth: 120 }, 1: { cellWidth: 54 } });
        table(CATS, [CATS.map((c, j) => $('t' + i + '-c' + j).checked ? 'Oui' : '-')]);
        table(['Justification de chaque choix'], [[val('t' + i + '-justif')]]);
        table(['Sources et preuves'], [[val('t' + i + '-sources')]]);
      });
      const coches = ['J\'ai complété les six fiches outils.', 'Chaque catégorie cochée est justifiée par au moins une source.', 'J\'ai indiqué "non vérifié" quand je n\'ai pas trouvé une information.'];
      if (y > 220) { pdf.addPage(); y = 18; }
      text('Avant de terminer', 16, pink, true);
      table(['Vérification', 'État'], coches.map((s, i) => [s, $('check' + i).checked ? 'Coché' : 'Non coché']), { 0: { cellWidth: 140 }, 1: { cellWidth: 34 } });
      const total = pdf.getNumberOfPages();
      for (let i = 1; i <= total; i++) { pdf.setPage(i); pdf.setDrawColor(...pink); pdf.line(18, 282, 192, 282); pdf.setFont('helvetica', 'normal'); pdf.setFontSize(9); pdf.setTextColor(100); pdf.text('Formation numérique - Logiciels et plateformes numériques', 18, 288); pdf.text(i + ' / ' + total, 192, 288, { align: 'right' }); }
      const url = URL.createObjectURL(pdf.output('blob'));
      const lien = document.createElement('a'); lien.href = url; lien.download = 'fiche-logiciels-et-plateformes.pdf'; lien.textContent = 'Télécharger à nouveau le PDF';
      statut.replaceChildren(document.createTextNode('PDF prêt. '), lien); lien.click();
      setTimeout(() => URL.revokeObjectURL(url), 600000);
    } catch (err) {
      statut.textContent = 'Le PDF n’a pas pu être créé. Réessaie dans un instant.'; console.error(err);
    }
  }
})();
