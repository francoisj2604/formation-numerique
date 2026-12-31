/* Activité « À la découverte des messageries instantanées » (intégrée à Communiquer à l'ère du numérique) */
(function () {
  const racine = document.querySelector('[data-activite="messageries"]');
  if (!racine) return;
  const $ = id => document.getElementById('am-' + id);
  const value = id => $(id).value;
  const status = $('status');
  const CLE = 'fn-activite-messageries';

  /* Sauvegarde automatique des réponses sur l'appareil */
  const champs = racine.querySelectorAll('input[type=text], textarea, input[type=checkbox]');
  let memo = {};
  try { memo = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { }
  champs.forEach(el => {
    if (el.id in memo) { if (el.type === 'checkbox') el.checked = !!memo[el.id]; else el.value = memo[el.id]; }
    el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', () => {
      memo[el.id] = el.type === 'checkbox' ? el.checked : el.value;
      try { localStorage.setItem(CLE, JSON.stringify(memo)); } catch (e) { }
    });
  });

  $('effacer').addEventListener('click', () => {
    if (!confirm('Effacer toutes tes réponses de cette activité ? Cette action est définitive.')) return;
    champs.forEach(el => { if (el.type === 'checkbox') el.checked = false; else el.value = ''; });
    memo = {}; try { localStorage.removeItem(CLE); } catch (e) { }
    majListe();
    status.textContent = 'Tes réponses ont été effacées.';
  });

  /* Mission 3 : proposer les messageries de la mission 1 */
  function majListe() {
    const list = $('apps'); list.replaceChildren();
    for (let j = 0; j < 5; j++) if (value('app' + j).trim()) { const opt = document.createElement('option'); opt.value = value('app' + j); list.appendChild(opt); }
  }
  for (let i = 0; i < 5; i++) $('app' + i).addEventListener('input', majListe);
  majListe();

  function answers() {
    return 'À LA DÉCOUVERTE DES MESSAGERIES INSTANTANÉES\nNom : ' + value('name') + '\nClasse : ' + value('class') +
      '\n\nMISSION 1\n' + Array.from({ length: 5 }, (_, i) => (i + 1) + '. ' + value('app' + i)).join('\n') +
      '\n\nMISSION 2\n' + Array.from({ length: 5 }, (_, i) => (i + 1) + '. Messagerie instantanée : ' + value('instant' + i) + '\nE-mail : ' + value('email' + i)).join('\n\n') +
      '\n\nMISSION 3\nMessagerie choisie : ' + value('chosen') + '\n' + Array.from({ length: 3 }, (_, i) => 'Fonctionnalité ' + (i + 1) + ' : ' + value('feature' + i)).join('\n') +
      '\nPrincipal avantage : ' + value('advantage');
  }

  $('copy').addEventListener('click', async () => {
    const text = answers();
    try { await navigator.clipboard.writeText(text); status.textContent = 'Réponses copiées. Tu peux les coller dans Goodnotes ou dans ton document.'; }
    catch (e) {
      let box = $('copy-fallback');
      if (!box) { box = document.createElement('textarea'); box.id = 'am-copy-fallback'; box.className = 'act-fallback'; box.setAttribute('aria-label', 'Réponses à copier'); status.after(box); }
      box.value = text; box.focus(); box.select();
      status.textContent = 'Copie le texte sélectionné avec ⌘ C ou Ctrl C.';
    }
  });

  /* jsPDF n'est chargé qu'au moment de l'export */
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
    status.textContent = 'Préparation du PDF…';
    chargerPDF().then(creerPDF).catch(() => { status.textContent = 'Le PDF n’a pas pu être créé. Utilise « Copier mes réponses » pour conserver ton travail.'; });
  });

  function creerPDF() {
    try {
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ unit: 'mm', format: 'a4' });
      const pink = [208, 19, 127], ink = [36, 33, 42], gray = [242, 242, 242];
      const val = id => (value(id).trim() || 'Non renseigné').replace(/[’‘]/g, "'").replace(/[–—]/g, '-').replace(/œ/g, 'oe').replace(/\u00a0/g, ' ');
      let y = 18;
      const newPage = () => { pdf.addPage(); y = 18; };
      const text = (s, size = 11, color = ink, bold = false) => { pdf.setFont('helvetica', bold ? 'bold' : 'normal'); pdf.setFontSize(size); pdf.setTextColor(...color); const lines = pdf.splitTextToSize(s, 174); for (const line of lines) { if (y > 272) newPage(); pdf.text(line, 18, y); y += size * .48; } y += 3; };
      const title = s => { if (y > 240) newPage(); text(s, 19, pink, true); y += 2; };
      const table = (head, body, widths) => {
        pdf.autoTable({ startY: y, margin: { left: 18, right: 18, top: 18, bottom: 19 }, head: [head], body, theme: 'grid', styles: { font: 'helvetica', fontSize: 11, textColor: ink, lineColor: [220, 220, 220], lineWidth: .25, cellPadding: 4, overflow: 'linebreak' }, headStyles: { fillColor: pink, textColor: 255, fontStyle: 'bold' }, bodyStyles: { fillColor: [255, 255, 255] }, alternateRowStyles: { fillColor: gray }, columnStyles: widths || {}, rowPageBreak: 'avoid' });
        y = pdf.lastAutoTable.finalY + 9;
      };
      const answer = (label, v) => table([label], [[v]]);
      pdf.setFillColor(...pink); pdf.roundedRect(14, 13, 182, 34, 4, 4, 'F'); pdf.setTextColor(255); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(21); pdf.text('À la découverte des', 21, 26); pdf.text('messageries instantanées', 21, 36); y = 56;
      text("Cours de formation numérique | Communiquer à l'ère du numérique", 10);
      table(['Nom et prénom', 'Classe'], [[val('name'), val('class')]], { 0: { cellWidth: 120 }, 1: { cellWidth: 54 } });
      text("Les messageries instantanées permettent d'échanger rapidement des messages, des photos, des vidéos et d'autres contenus. Dans cette activité, tu vas les identifier, les comparer à l'e-mail et explorer leurs fonctionnalités.");
      title('Mission 1 - Identifier les messageries');
      text('Recherche cinq applications ou plateformes permettant des échanges instantanés.');
      table(['N°', 'Messagerie instantanée'], Array.from({ length: 5 }, (_, i) => [String(i + 1), val('app' + i)]), { 0: { cellWidth: 14 }, 1: { cellWidth: 160 } });
      newPage(); title("Mission 2 - Comparer avec l'e-mail");
      text("Indique cinq différences : longueur des messages, rapidité des échanges, langage, destinataires ou fonctionnalités.");
      table(['N°', 'Messagerie instantanée', 'E-mail'], Array.from({ length: 5 }, (_, i) => [String(i + 1), val('instant' + i), val('email' + i)]), { 0: { cellWidth: 12 }, 1: { cellWidth: 81 }, 2: { cellWidth: 81 } });
      newPage(); title('Mission 3 - Explorer une messagerie');
      text('Choisis une messagerie de la première mission. Présente trois fonctionnalités et explique ce qui est possible avec chacune.');
      answer('Messagerie choisie', val('chosen'));
      for (let i = 0; i < 3; i++) answer('Fonctionnalité ' + (i + 1) + ' : nom et explication', val('feature' + i));
      answer('Selon toi, quel est son principal avantage ?', val('advantage'));
      title('Avant de terminer');
      const checks = Array.from(racine.querySelectorAll('input[type=checkbox]'));
      table(['Vérification', 'État'], ["J'ai identifié cinq messageries instantanées.", "J'ai indiqué cinq différences entre messagerie et e-mail.", "J'ai présenté une messagerie et trois fonctionnalités."].map((s, i) => [s, checks[i] && checks[i].checked ? 'Coché' : 'Non coché']), { 0: { cellWidth: 140 }, 1: { cellWidth: 34 } });
      title('À retenir'); text('Les messageries instantanées et les e-mails sont complémentaires. Le choix dépend du destinataire, du contenu du message et de la situation.');
      const total = pdf.getNumberOfPages();
      for (let i = 1; i <= total; i++) { pdf.setPage(i); pdf.setDrawColor(...pink); pdf.line(18, 282, 192, 282); pdf.setFont('helvetica', 'normal'); pdf.setFontSize(9); pdf.setTextColor(100); pdf.text('Formation numérique - Messageries instantanées', 18, 288); pdf.text(i + ' / ' + total, 192, 288, { align: 'right' }); }
      const blob = pdf.output('blob'); const url = URL.createObjectURL(blob);
      const link = document.createElement('a'); link.href = url; link.download = 'mes-reponses-messageries.pdf'; link.textContent = 'Télécharger à nouveau le PDF';
      status.replaceChildren(document.createTextNode('PDF prêt. '), link); link.click();
      setTimeout(() => URL.revokeObjectURL(url), 600000);
    } catch (error) {
      status.textContent = 'Le PDF n’a pas pu être créé. Utilise « Copier mes réponses » pour conserver ton travail.'; console.error(error);
    }
  }
})();
