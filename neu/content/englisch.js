/* ==========================================================================
   ENGLISCH gA (en39-Wv) · Lektionen, Aufgaben, Probeklausuren, Spickzettel
   Thema (Stand 03.12.2026, Tonda): Hörverstehen „Digital Immortality“ (Michio Kaku) + Mediation (Rau, Boerger)
   + Short Story „Democracy in America“ (Allegra Hyde, 2023) + Short-Story-Merkmale (Handout der Lehrkraft).
   Quellen: Downloads von Tonda (Story-Scan, Lückentext, Guidelines, Mediation-Aufgaben, Hörverstehen-Fragebogen) → Kopien in Faecher/Englisch/01_Material.
   Alle Texte sind EIGEN (Zusammenfassungen/Deutungen), Zeilenangaben (ll.) beziehen sich auf die Zeilenzählung der Story im Buch.
   Aus Urheberrechtsgründen stehen hier keine langen Zitate aus Hyde, Rau oder Boerger (das Portal ist öffentlich).
   UNSICHER (offen): Audio der Kaku-Aufgabe (nicht gehört), Erwartungen der Lehrkraft (Wv),
   Klausurdatum (Lernplan nennt nur 27.11.2026 und 09.04.2027), erlaubte Hilfsmittel (Wörterbuch?).
   Lektion: { id, fach, num, min, title, short, idee, bild, rezept[], beispiel{q,steps[{h,t}]}, fehler[], test[{q,a}] }
   Aufgabe: { id, fach, teil ('A' Verstehen | 'B' Schreiben/Mediation), lesson, title, afb, ops, intro, parts[{id,label,be,text,hints,sol}] }
   ========================================================================== */
(function () {
  const F = 'englisch';
  const list = items => `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
  const tab = (head, rows) => `<div class="ic-tabw"><table class="ic-tab"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const merke = (h, t) => `<div class="mt-call"><div class="mt-call-h">${h}</div>${t}</div>`;
  const achtung = (h, t) => `<div class="mt-call warn"><div class="mt-call-h">${h}</div>${t}</div>`;

  const LESSONS = [
    // ---------------------------------------------------------------- 1 Was ist Mediation
    {
      id: 'EN1', fach: F, num: 1, min: 10,
      title: 'Mediation: Was ist das überhaupt?',
      short: 'Sprachmittlung ist kein Übersetzen: auswählen, umbauen, für eine Person aufschreiben',
      idee: `<p><b>Mediation (Sprachmittlung)</b> heißt: Du liest einen <b>deutschen</b> Text und gibst seinen <b>Inhalt auf Englisch</b> an eine bestimmte Person weiter, passend zu einer bestimmten Situation und Aufgabe. Du bist die Brücke zwischen Text und Leser, der kein Deutsch versteht.</p>
${tab(['', 'Übersetzen', 'Zusammenfassen', 'Mediation'], [
        ['Was kommt raus?', 'jedes Wort in der anderen Sprache', 'der ganze Text, kürzer', '<b>nur das, was die Aufgabe und der Leser brauchen</b>'],
        ['Reihenfolge', 'wie im Text', 'wie im Text', '<b>frei</b>, so wie die Aufgabe fragt'],
        ['Sprache', 'Deutsch → Englisch', 'meist gleiche Sprache', 'Deutsch → Englisch, <b>in eigenen Worten</b>'],
        ['Form', 'egal', 'Fließtext', '<b>Textsorte der Aufgabe</b> (Brief, E-Mail, Erklärung …)']
      ])}
<h3>Die vier Fragen vor dem Lesen</h3>
${list(['<b>Wer</b> liest meine Antwort? (Adressat: Ehemann, Mitschüler, Lehrerin …) → bestimmt Ton und Anrede', '<b>Was</b> will er/sie wissen? (die Aufgabe: „explain why …“, „present the content …“)', '<b>Welche Form?</b> (Brief, E-Mail, Bericht, einfache Erklärung)', '<b>Was aus dem Text</b> gehört dazu, was kann weg?'])}
<h3>Was dein Lehrer vermutlich sieht (allgemeine Mediationsregeln, UNSICHER ob Wv genau so bewertet)</h3>
${list(['<b>Inhalt:</b> die relevanten Punkte vollständig und richtig', '<b>Adressat & Form:</b> passt Ton, Anrede, Textsorte?', '<b>Eigene Worte:</b> nicht Satz für Satz übersetzt', '<b>Sprache:</b> Grammatik, Zeiten, Verknüpfungen', '<b>Keine eigene Meinung</b>, außer die Aufgabe verlangt sie ausdrücklich'])}
${merke('Deine zwei Aufgabentypen (aus deinen Blättern)', `<p><b>Typ 1:</b> „Explain why … according to Boerger.“ → neutrale Erklärung der Aussage des Textes, kein Brief.<br><b>Typ 2:</b> „Imagine you are … Write a letter … presenting the content of Rau’s text … Also explain …“ → <b>Rolle + Brief</b>, dazu eine Zusatzfrage zur Kurzgeschichte.</p>`)}`,
      bild: `<p>Deine Oma spricht kein Deutsch und fragt: „Warum streiten alle über Eigenverantwortung?“ Du holst aus dem deutschen Artikel <b>nur die Antwort</b> auf diese Frage, sagst sie in einfachen englischen Sätzen und lässt die Nebenthemen weg. Genau das ist Mediation.</p>`,
      rezept: [
        `<b>Aufgabe zuerst lesen:</b> Adressat, Textsorte, Frage unterstreichen (z. B. „according to Boerger“ = nur ihre Sicht).`,
        `<b>Text mit der Frage im Kopf lesen</b> und nur Antwort-Stellen markieren (3 bis 6 Punkte).`,
        `<b>Stichpunkte auf Englisch</b> schreiben, nicht den deutschen Satz übersetzen. Ordnen nach der Frage.`,
        `<b>Aufbauen:</b> 1 Satz Einleitung (Autor, Thema), dann die Punkte mit Verbindungen (because, however, therefore), 1 Satz Abschluss.`,
        `<b>Eigene Worte:</b> Fachbegriffe umschreiben (Eigenverantwortung = <i>personal responsibility</i>), Quelle nennen (<i>According to Boerger …</i>).`,
        `<b>Kontrolle:</b> Frage beantwortet? Keine eigene Meinung? Rolle/Anrede? Zeiten? Zahl der Wörter passend?`
      ],
      beispiel: {
        q: `<b>Aufgabe (Typ 1):</b> „Explain why the question of personal responsibility is not an easy one, according to Boerger.“ <span class="dim">(Text A: Angelina Boerger, <i>Normal war nie der Plan</i>, ein deutscher Auszug über Eigenverantwortung und gesellschaftliche Verantwortung)</span>`,
        steps: [
          { h: 'Aufgabe lesen', t: `<p>Operator <i>explain why</i> + <i>according to Boerger</i> → ich erkläre <b>ihre Gründe</b>, ohne eigene Meinung. Kein Brief, kein Adressat genannt → neutraler, sachlicher Ton.</p>` },
          { h: 'Punkte finden (Stichpunkte, Englisch)', t: `${list(['we easily blame others (“you should have tried harder”) → but we ignore invisible barriers and the structures in which decisions are made', 'personal responsibility matters, but never exists detached from social/societal responsibility', 'demanding that people take control of their lives = also demanding that they get the chance to do so; structures often work only for the privileged', 'not every crisis is self-inflicted, not every bad decision is free', 'life feels free, but is shaped by rules, norms and power relations that make it easier for some and harder for others'])}` },
          { h: 'Musterantwort (ca. 130 Wörter)', t: `<p>“According to Boerger, the question of personal responsibility is difficult because it is not only about the individual. It is easy to blame people for their situation, for example by saying that they should have tried harder or made better decisions. However, this ignores the invisible barriers and structures in which decisions are made in the first place. Boerger agrees that personal responsibility is important, but she stresses that it never exists independently of social responsibility. If we demand that people take control of their lives, we must also make sure that they really have the chance to do so, since society often works best for those who start with many privileges. Not every crisis is self-inflicted and not every bad decision is made freely. Although life may feel free and self-determined, it is shaped by rules, norms and power relations that make things easier for some and harder for others.”</p>` },
          { h: 'Warum das gut ist', t: `${list(['Quelle genannt (<i>According to Boerger</i>), keine eigene Meinung', '„because / however / since / although“ verbinden die Punkte', 'Fachwörter umschrieben statt wörtlich übersetzt (<i>Machtverhältnisse</i> → <i>power relations</i>)', 'alle fünf Kernpunkte drin, aber nicht jeder Nebensatz'])}` }
        ]
      },
      fehler: [
        `<b>Wort für Wort übersetzen.</b> Klingt schief und kostet Inhalt. Besser: erst Stichpunkte, dann neu formulieren.`,
        `<b>Eigene Meinung einbauen</b> („I think she is right“). Bei „according to X“ zählt nur X.`,
        `<b>Alles hinschreiben.</b> Mediation heißt auswählen; Nebenpunkte weglassen.`,
        `<b>Deutsche Wörter stehen lassen</b> (z. B. „Eigenverantwortung“). Immer umschreiben oder übersetzen.`,
        `<b>Falsche Form:</b> Brief ohne Anrede/Schluss oder Rolle vergessen („Imagine you are the mum“).`
      ],
      test: [
        { q: `Was unterscheidet Mediation von Übersetzen?`, a: `Mediation wählt nur das aus, was Aufgabe und Adressat brauchen, ordnet frei, nutzt eigene Worte und die geforderte Textsorte. Übersetzen gibt alles Wort für Wort wieder.` },
        { q: `Welche vier Fragen stellst du vor dem Lesen?`, a: `Wer liest (Adressat)? Was will er/sie wissen (Aufgabe)? Welche Form? Welche Informationen aus dem Text gehören dazu?` },
        { q: `Darf man bei „according to Boerger“ seine eigene Meinung schreiben?`, a: `Nein, nur ihre Sichtweise darstellen, in eigenen Worten.` },
        { q: `Wie gehst du mit einem deutschen Fachbegriff um?`, a: `Umschreiben oder passend übersetzen (Eigenverantwortung = personal responsibility), nie das deutsche Wort stehen lassen.` },
        { q: `Aus welchen drei Teilen besteht eine gute Mediation?`, a: `Kurze Einleitung (Quelle, Thema), Hauptteil mit den ausgewählten Punkten und Verbindungswörtern, kurzer Abschluss.` }
      ]
    },

    // ---------------------------------------------------------------- 2 Mediation schreiben: Bausteine & Brief
    {
      id: 'EN2', fach: F, num: 2, min: 12,
      title: 'Mediation schreiben: Satzbausteine, Brief, Rau-Wortschatz',
      short: 'Formulierungen, Briefaufbau, Vokabeln zu „Digital Immortality“',
      idee: `<h3>Bausteine zum Wiedergeben fremder Aussagen</h3>
${tab(['Zweck', 'Englisch'], [
        ['Einstieg', `The text deals with … · In her/his text, X discusses … · The article is about …`],
        ['Quelle', `According to X, … · X argues/points out/stresses/claims that … · X compares … with …`],
        ['Verbinden', `however · moreover · in addition · as a result · therefore · while · although · because`],
        ['Begriff erklären', `…, which means … · …, in other words … · so-called …, that is …`],
        ['Gegenüberstellen', `In contrast to … · Whereas … · While … is …, … is …`],
        ['Zusammenfassen', `In short, … · To sum up, … · All in all, …`]
      ])}
<h3>Wortschatz zu Rau („Digital Immortality?“)</h3>
${tab(['Deutsch', 'Englisch'], [
        ['Sehnsucht', 'longing, yearning'],
        ['über den Tod hinaus leben', 'to live on beyond death'],
        ['Digital Afterlife Industry', 'digital afterlife industry (companies that make money with digital versions of the dead)'],
        ['digitale Untote', 'digital undead / “digital zombies”'],
        ['Hinterbliebene', 'the bereaved, surviving relatives'],
        ['generative KI', 'generative AI'],
        ['digitales Abbild', 'digital replica / likeness'],
        ['Erinnerungsmedien', 'memory media, media of remembrance'],
        ['konservieren / bewahren', 'to preserve'],
        ['in Echtzeit antworten', 'to respond in real time'],
        ['Persönlichkeit simulieren', 'to simulate a personality'],
        ['Beziehungspartner', 'partner in a relationship'],
        ['Geschäftsmodell', 'business model']
      ])}
<h3>Wortschatz zu Boerger</h3>
${tab(['Deutsch', 'Englisch'], [
        ['Eigenverantwortung', 'personal responsibility'],
        ['gesellschaftliche Verantwortung', 'social / societal responsibility'],
        ['unsichtbare Barrieren', 'invisible barriers'],
        ['Strukturen, System', 'structures, the system'],
        ['Privilegien', 'privileges'],
        ['selbst verschuldet', 'self-inflicted, one’s own fault'],
        ['Machtverhältnisse', 'power relations'],
        ['Chance bekommen', 'to be given a chance']
      ])}
<h3>Brief aus einer Rolle (Typ 2)</h3>
${list(['<b>Anrede:</b> <i>Dear [Name],</i> (vertraute Person: warm, z. B. <i>My dear …,</i>)', '<b>Anlass:</b> 1 Satz, warum du schreibst (<i>I have just read an article that I want to share with you …</i>)', '<b>Inhalt des Textes</b> in eigenen Worten (Mediation)', '<b>Eigener Standpunkt der Rolle</b>, aber <b>nur wenn die Aufgabe das verlangt</b>', '<b>Schluss:</b> <i>Please think about it. / I hope you understand. / Love, [Name]</i>', '<b>Ton:</b> persönlich, Kurzformen erlaubt (<i>I don’t</i>), Gefühle zeigen; trotzdem klare Absätze'])}`,
      bild: `<p>Ein Brief aus einer Rolle ist wie ein Telefonat mit Nachrichten: Du bist die Mutter, sprichst deinen Mann an, erzählst, was du gelesen hast, und sagst ehrlich, was <b>du</b> dazu fühlst. Der Text von Rau ist dein „Beweisstück“, nicht der Inhalt des ganzen Briefs.</p>`,
      rezept: [
        `<b>Rolle klären:</b> Wer schreibt an wen? (Mutter an Ehemann)`,
        `<b>Rau in 4 Punkten:</b> Traum von Unsterblichkeit · digitale Nach-Leben-Industrie · KI erzeugt Abbilder aus Daten · Tote wirken wie Gesprächspartner (nicht nur Erinnerung).`,
        `<b>Wenn die Aufgabe es verlangt:</b> eigene Gründe als Rolle, 2 bis 3, mit Beispiel.`,
        `<b>Brief schließen</b> und Namen unterschreiben (Rolle).`
      ],
      beispiel: {
        q: `<b>Aufgabe (Briefteil aus deinem Blatt):</b> „Write a letter … presenting the content of Rau’s text in English.“ (Empfänger und Rolle gibt die Aufgabe vor.)`,
        steps: [
          { h: 'Punkte aus Rau', t: `${list(['Menschen träumen seit Jahrtausenden davon, über den Tod hinaus zu leben', 'die „Digital Afterlife Industry“ macht daraus Technik, Daten und Geschäft', 'Tagesschau-Bericht (25.12.2025): Programme erzeugen aus Text, Bild, Video und Stimme digitale Abbilder Verstorbener', 'die Abbilder sprechen, reagieren und interagieren mit Hinterbliebenen', 'früher bewahrten Fotos, Briefe, Videos nur Spuren der Vergangenheit; KI erzeugt den Eindruck einer fortlaufenden Gegenwart (Antwort in Echtzeit, neue Aussagen, simulierte Persönlichkeit)', 'Verstorbene werden vom Erinnerungsgegenstand zu Beziehungspartnern'])}<p class="dim">Der Auszug ist kurz. Der echte Text hat vermutlich mehr; arbeite mit dem, was auf dem Blatt steht.</p>` },
          { h: 'Muster (nur der Rau-Absatz, ca. 100 Wörter)', t: `<p>“Dear [Name], I have just read an article by Alexandra Rau that made me think a lot. She writes that people have dreamed of living on after death for thousands of years and that a whole ‘digital afterlife industry’ now turns this longing into technology and business. According to a report by the Tagesschau at Christmas 2025, some applications use generative AI to create digital copies of dead people from their texts, pictures, videos and voice recordings. These copies can talk, answer messages and even tell stories with a synthetic voice. In contrast to photos or letters, which only preserved traces of the past, this AI seems to create a continuing present, because the dead answer in real time and say new things. So, Rau says, the dead are no longer just remembered, they become partners in a relationship.”</p>` },
        ]
      },
      fehler: [
        `Den Rau-Text <b>ganz</b> nacherzählen, obwohl die Aufgabe nur das Wichtige für den Mann will.`,
        `Aus der Rolle fallen: „The author thinks …“ ohne persönlichen Ton, oder „I as a student …“.`,
        `Teil b) <b>mit Teil a) vermischen</b>: a) ist Brief, b) ist sachlicher Vergleich ohne Rolle.`,
      ],
      test: [
        { q: `Wie leitest du die Wiedergabe eines Textes ein?`, a: `Z. B. „The text deals with …“ oder „According to X, …“ plus Thema in einem Satz.` },
        { q: `Übersetze: Hinterbliebene, digitales Abbild, Geschäftsmodell.`, a: `the bereaved, digital replica, business model` },
        { q: `Was gehört in einen Brief aus einer Rolle?`, a: `Anrede, Anlass, Inhalt des Textes in eigenen Worten, die verlangte Begründung der Rolle, Schlussformel mit Namen.` },
        { q: `Was ist der Kernunterschied Rau 2026 gegenüber früheren Erinnerungsmedien?`, a: `Früher wurden Spuren bewahrt (Foto, Brief); jetzt erzeugt KI den Eindruck einer fortlaufenden Gegenwart, die Toten antworten und werden zu Beziehungspartnern.` }
      ]
    },

    // ---------------------------------------------------------------- 3 Digital Immortality: roter Faden
    {
      id: 'EN3', fach: F, num: 3, min: 10,
      title: 'Digital Immortality: der rote Faden',
      short: 'Rau, Kaku, Hyde: eine Frage, drei Quellen',
      idee: `<p>Dein Block hat <b>eine Leitfrage</b>: <i>Can and should humans overcome ageing and death with technology?</i> Die drei Quellen beantworten sie aus verschiedenen Richtungen:</p>
${tab(['Quelle', 'Form', 'Idee', 'Gewissheit'], [
        ['<b>Rau</b>, „Digital Immortality?“ (2026)', 'deutscher Sachtext', 'KI erzeugt <b>digitale Abbilder von Toten</b> aus ihren Daten; sie antworten, simulieren Persönlichkeit; Geschäft mit der Sehnsucht', 'gelesen'],
        ['<b>Kaku</b> (Audio, Hörverstehen)', 'Interview / Vortrag', 'Physiker über <b>Langlebigkeit</b>: Alterung in den Zellen, Mitochondrien, Grönlandhai vs. Maus; digitalisierte Person (z. B. Einstein)', 'Fragen gesehen, Audio nicht'],
        ['<b>Hyde</b>, „Democracy in America“ (2023)', 'Kurzgeschichte', '<b>Consignment</b>: Jugend/Schönheit lässt sich <b>kaufen und verkaufen</b>; Arme verkaufen ihr junges Aussehen an reiche Alte', 'gelesen']
      ])}
<h3>Zwei Wege, den Tod zu umgehen (Begriffe sauber trennen)</h3>
${tab(['Weg', 'Was passiert?', 'Quelle'], [
        ['<b>Digitales Abbild nach dem Tod</b>', 'Eine KI imitiert die <b>gestorbene</b> Person aus Daten. Die Person selbst ist tot; die Hinterbliebenen sprechen mit einer Simulation.', 'Rau'],
        ['<b>Körper verjüngen / Alter verlangsamen</b>', 'Biologisch: Zellen, Mitochondrien; oder gekauft wie bei <i>consignment</i>.', 'Kaku, Hyde']
      ])}
<h3>Allgemeine Argumente (eigene Zusammenstellung, gut für Brief und Kommentar)</h3>
<div class="ic-tabw"><table class="ic-tab"><thead><tr><th>dafür</th><th>dagegen</th></tr></thead><tbody>
<tr><td>Trost beim Trauern, man kann „weiter reden“</td><td>Eine Simulation ist <b>nicht</b> die Person (Kopie ≠ Original)</td></tr>
<tr><td>Wissen und Erinnerungen bleiben zugänglich (z. B. Einstein befragen)</td><td>Firmen verdienen an der Trauer (digital afterlife industry); Datenschutz</td></tr>
<tr><td>Medizin kann Krankheit und Leid verringern</td><td>Wer kann es sich leisten? Ungleichheit (Hyde: Reiche kaufen Jugend)</td></tr>
<tr><td>Mehr Zeit für Beziehungen und Projekte</td><td>Der Tod gibt dem Leben Gewicht; Trauer kann sich nicht mehr abschließen</td></tr>
<tr><td></td><td>Einwilligung: Wollten die Toten das? Wer entscheidet?</td></tr></tbody></table></div>`,
      bild: `<p>Stell dir zwei Türen vor: Tür 1 „Ein Hologramm deiner Oma redet mit dir“ (Rau). Tür 2 „Dein Körper wird jünger gehalten“ (Kaku, Hyde). Beide sagen: Wir wollen Alter und Tod nicht akzeptieren. Aber sie unterscheiden sich darin, <b>was</b> weiterlebt.</p>`,
      rezept: [
        `<b>Frage jeder Quelle:</b> Wer lebt weiter, in welcher Form, was ist der Preis?`,
        `<b>Einordnen:</b> Abbild nach dem Tod · biologisch/gekauft.`,
        `<b>Argument bauen:</b> Behauptung + Beispiel aus der Quelle + Folge.`,
        `<b>Rolle bedenken:</b> In einem Brief argumentierst du persönlich (Gefühl, Beziehung), in einem Kommentar sachlich.`
      ],
      beispiel: {
        q: `<b>Übungsaufgabe (nach dem Muster deines Blatts, Quellen angepasst):</b> „Explain the difference between digital immortality in Rau’s text and the way youth is bought in Hyde’s story <i>Democracy in America</i>.“`,
        steps: [
          { h: 'Rau-Seite (sicher)', t: `<p>Digitale Unsterblichkeit bei Rau = <b>KI-Abbild eines bereits Verstorbenen</b>, gebaut aus Daten (Text, Bild, Video, Stimme). Es antwortet, simuliert Persönlichkeit, wirkt wie eine Gegenwart. Verdienst durch Firmen. Das Original bleibt tot.</p>` },
          { h: 'Hyde-Seite (sicher)', t: `<p>Bei Hyde (<i>consignment</i>) wird <b>der Körper eines lebenden jungen Menschen</b> genutzt: Haut und Äußeres werden operativ auf wohlhabende Alte übertragen, bezahlt mit Geld. Die Person lebt weiter, altert aber vorzeitig; die Käufer bleiben dieselben Personen mit neuer Hülle (ll. 188–205, 245–249).</p>` },
          { h: 'Vergleich (Gerüst)', t: `<p>“While Rau describes … , Hyde’s story shows … . In contrast to …, consignment … . A further difference is …”</p>` }
        ]
      },
      fehler: [
        `„Digitale Unsterblichkeit“ (Simulation eines Toten) und gekaufte Jugend (echter Körper) als dasselbe behandeln.`,
        `Bei b) nur eine Seite erklären. <b>Beide</b> Seiten nennen und gegenüberstellen (<i>whereas</i>).`,
        `Eigene Meinung im Vergleich (b ist sachlich, nicht Brief).`
      ],
      test: [
        { q: `Was meint Rau mit „digitalen Untoten“?`, a: `KI-Abbilder Verstorbener, die auf Bildschirmen sprechen, antworten und Geschichten erzählen, als wären sie noch da.` },
        { q: `Was ist der Unterschied zwischen Erinnerungsmedien früher und generativer KI?`, a: `Früher: Spuren bewahren (Foto, Brief). KI: erzeugt den Eindruck einer laufenden Gegenwart, Toten antworten in Echtzeit.` },
        { q: `Nenne zwei Argumente gegen digitale Abbilder Verstorbener.`, a: `Simulation ist nicht die Person; Geschäft mit Trauer; Datenschutz/Einwilligung; verhindert Abschied.` },
        { q: `Wofür steht „consignment“ in Hydes Story im Vergleich zu Kaku?`, a: `Consignment: gekaufte Jugend durch Hauttransfer; Kaku: biologische Langlebigkeit. Beide: den Alterungsprozess überlisten, bei Hyde mit sozialer Ungleichheit.` }
      ]
    },

    // ---------------------------------------------------------------- 4 Hörverstehen
    {
      id: 'EN4', fach: F, num: 4, min: 10,
      title: 'Hörverstehen: Multiple Choice und Kaku',
      short: 'Strategie, Idiom „in the cards“, Vorhersage der 8 Fragen',
      idee: `<h3>So gehst du bei Multiple Choice vor</h3>
${list(['<b>Vor dem Hören:</b> Fragen und alle Optionen lesen. Schlüsselwörter unterstreichen (Zahlen, Namen, Verneinung, „longer / shorter“).', '<b>Beim ersten Hören:</b> nur zur Frage passende Stelle suchen; Kreuz in Bleistift.', '<b>Falle:</b> Optionen enthalten oft <b>Wörter, die gesagt werden</b>, aber im falschen Zusammenhang. Hör den Sinn, nicht das Wort.', '<b>Zweites Hören:</b> prüfen, nicht neu raten. Nie leer lassen.', '<b>Reihenfolge:</b> Die Fragen laufen fast immer in der Reihenfolge des Audios.'])}
<h3>Deine 8 Fragen (Worauf achten + Tendenz)</h3>
<p class="dim">Ich habe das Audio <b>nicht gehört</b>. Die Tendenzen kommen aus Allgemeinwissen und Logik der Aufgabe. <b>Pflicht: am Audio prüfen.</b></p>
${tab(['Frage', 'Worauf achten', 'Tendenz (Sicherheit)'], [
        ['a) Kann digitale Unsterblichkeit bald erreicht werden? (Kaku)', 'Kommt ein Zeitwort („soon“, „decades“, „within“)? Sagt er „Yes“ oder lässt er es offen?', `offen (UNSICHER; die Frage h passt zu „possible“)`],
        ['b) Was muss digitalisiert werden?', 'Wörter wie „everything“, „all your …“ vs. enge Listen (Termine, Finanzen)', 'eher „basically everything …“ (UNSICHER)'],
        ['c) Was macht das „Connectone“-Projekt?', `Auf dem Blatt „Connectone“ – vermutlich <b>Connectome Project</b> (Gehirnverschaltung kartieren). Hörst du „brain“, „neurons“, „map“?`, `eher „find out how your brain works“ (UNSICHER)`],
        ['d) Wie könnte Kaku mit Einstein reden?', '„digitize“, „program“, „letters/papers“ vs. Hologramm', 'eher Programm mit allem Digitalisierten über Einstein (UNSICHER)'],
        ['e) Wo findet Alterung statt?', '„cells“ ist das Fachwort; „brain“ und „microplastics“ sind Ablenker', '<b>cells</b> (ziemlich sicher)'],
        ['f) Mitochondrien = welches Autoteil?', 'Mitochondrien = „Kraftwerk der Zelle“ → Bild: Motor', '<b>the engine</b> (ziemlich sicher)'],
        ['g) Maus vs. Grönlandhai', 'Der Grönlandhai wird extrem alt (Jahrhunderte), die Maus nur wenige Jahre', '<b>3. Option</b>: Hai lebt länger, Gründe erforschen (ziemlich sicher). Option 2 ist logisch falsch herum.'],
        ['h) „being in the cards“', 'Redewendung: es ist <b>wahrscheinlich/möglich</b>, dass es passiert', '<b>It’s possible</b> (ziemlich sicher)']
      ])}
<h3>Wortschatz fürs Hören</h3>
${tab(['Englisch', 'Deutsch'], [
        ['longevity', 'Langlebigkeit'], ['to age / aging', 'altern / Altern'], ['cells', 'Zellen'], ['mitochondria', 'Mitochondrien (Zellkraftwerke)'], ['to digitize', 'digitalisieren'],
        ['Greenland shark', 'Grönlandhai'], ['microplastics', 'Mikroplastik'], ['to be in the cards', 'wahrscheinlich/möglich sein'], ['AI provider', 'KI-Anbieter'], ['to promote', 'fördern']
      ])}`,
      bild: `<p>Wie bei einer Navigations-App: Du kennst das Ziel (Frage) schon, bevor die Stimme spricht, und achtest nur auf die Stelle, wo die Abbiegung kommt. Wer nicht weiß, wohin, hört alles und behält nichts.</p>`,
      rezept: [
        `<b>1 Minute</b> Fragen und Optionen lesen, Schlüsselwörter markieren.`,
        `<b>Vorhersage</b> in Bleistift schreiben (auch bei Unsicherheit).`,
        `<b>Beim Hören</b> nur Stelle der aktuellen Frage suchen, nicht zurückfallen.`,
        `<b>Zweites Hören:</b> Ablenker erkennen (Wort fällt, aber im anderen Zusammenhang).`,
        `<b>Nichts offen lassen.</b>`
      ],
      beispiel: {
        q: `<b>Frage g):</b> „Why does Kaku compare a mouse to a Greenland shark?“`,
        steps: [
          { h: 'Optionen lesen', t: `<p>Zwei Optionen sagen, ein Tier lebt länger. Prüfe die Logik: Mäuse leben ca. 2 bis 3 Jahre, der Grönlandhai Jahrhunderte. Also muss die <b>Hai-Option</b> stimmen.</p>` },
          { h: 'Beim Hören bestätigen', t: `<p>Achte auf „lives much longer“, „centuries“, „study the reason“.</p>` },
          { h: 'Ablenker erkennen', t: `<p>Die Option „mouse lives longer“ ist ein Dreher. Die Option „count the layers of skin“ benutzt Bilder (Alter zählen), passt aber nicht zum Zweck „serve human immortality“.</p>` }
        ]
      },
      fehler: [
        `<b>Beim ersten Hören alles verstehen wollen</b> und die Frage verpassen.`,
        `<b>Nach Wörtern hören statt nach Sinn:</b> „shark“ fällt, ist aber nicht der Grund.`,
        `Eine Frage überspringen und dadurch die nächste verpassen. Lieber raten und weiter.`
      ],
      test: [
        { q: `Was bedeutet „to be in the cards“?`, a: `Wahrscheinlich/möglich sein, dass es passiert.` },
        { q: `Was sind Mitochondrien und welches Bild nutzt Kaku?`, a: `Kraftwerke der Zelle; im Auto der Motor (engine) – laut Fragebogen, Audio noch prüfen.` },
        { q: `Warum liest du die Fragen vor dem Hören?`, a: `Damit du weißt, worauf du achtest, und Schlüsselwörter/Ablenker erkennst.` },
        { q: `Was tust du, wenn du eine Frage verpasst hast?`, a: `Nicht hängen bleiben, raten, bei der nächsten Frage wieder einsteigen; beim zweiten Hören nachholen.` }
      ]
    },

    // ---------------------------------------------------------------- 5 Short story: Merkmale
    {
      id: 'EN5', fach: F, num: 5, min: 10,
      title: 'Short Story: die Merkmale und wie „Democracy in America“ dazu passt',
      short: 'Guidelines der Lehrkraft, Punkt für Punkt auf die Story angewandt',
      idee: `<p>Das Handout <i>Short story guidelines</i> nennt acht Merkmale. Hier jeweils: <b>Merkmal</b> → <b>trifft bei Hyde zu?</b> (eigene Einordnung, mit Zeilen).</p>
${tab(['Merkmal (Handout)', 'Democracy in America', 'passt?'], [
        ['<b>Länge / Fokus:</b> kurz, eine klare Handlungslinie, keine Nebenhandlung', 'Eine Hauptlinie: Alexis und Honey, dann Alexis allein. Dazu die Beaumont-Szenen. Mit rund 780 Zeilen ist sie <b>länger als eine typische Short Story</b>.', 'teils'],
        ['<b>Struktur:</b> geradlinig, oft <i>in medias res</i>, offenes/überraschendes Ende', 'Beginnt sofort bei Honey im Laden (ll. 1–6). Meist chronologisch, mit Rückblicken (Europa, ll. 97–114) und einem Traum (ll. 499–517). <b>Ende offen:</b> ist die Frau an Bord wirklich Honey? (ll. 723–746)', 'ja'],
        ['<b>Figuren:</b> wenige, schnell und lebendig eingeführt, wenig Entwicklung', 'Drei Hauptfiguren: <b>Alexis</b>, <b>Honey</b>, <b>Beaumont</b>; Nebenfiguren (Familie, Misty, Vermieterin) kurz. Alexis entwickelt sich nur leicht (von distanziert zu sehnsüchtig).', 'ja'],
        ['<b>Erzählperspektive:</b> oft Ich-Erzähler, subjektiv', 'Ich-Erzähler <b>Alexis</b>, rückblickend (ll. 771–774). Wir sehen Honey nur durch seine Augen; er rechtfertigt sich oft (ll. 273–279, 410–413).', 'ja'],
        ['<b>Thema & Wirkung:</b> Botschaft angedeutet, Überraschung/Ironie/Tragik', 'Botschaft nie ausgesprochen: Alles ist käuflich, Armut wird zu Profit. Ironie (Titel „Democracy“), Tragik (Honey wird alt, Alexis verliert sie), Überraschung (Uhr der alten Frau, ll. 351–361).', 'ja'],
        ['<b>Sprache & Stil:</b> bildhaft, knapp, Symbolik, lebendige Dialoge', 'Sehr bildhaft und lang in den Beschreibungen (Parkplatz, Disco), Ironie, Satire; Symbole (Uhr, Hände, Hologramme); kurze Dialoge („S’time“, „Worth every penny“).', 'teils'],
        ['<b>Zeit:</b> begrenzter Zeitraum (z. B. ein Tag)', 'Mehrere <b>Monate</b> (ll. 280–620). Dichte Schlüsselszenen: der Morgen der Operation und die letzte Nacht auf dem Schiff.', 'nein'],
        ['<b>Ort:</b> ein oder wenige Orte', 'Viele Orte (Massachusetts, Parkplatz, Memphis, South Dakota, Disco, Kreuzfahrtschiff).', 'nein']
      ])}
${merke('Wozu das gut ist', '<p>In der Klausur reicht oft die Frage: „Show how the story fits typical features of a short story.“ Dann nimmst du <b>3 Merkmale</b> mit je einem Beleg (Zeilenzahl). Wichtig: Auch Ausnahmen sind eine gute Antwort („anders als typisch: langer Zeitraum“).</p>')}`,
      bild: `<p>Die Guidelines sind die Schablone einer „idealen“ Kurzgeschichte. Hyde hält sich bei Perspektive, Figuren und offenem Ende an die Schablone und bricht sie bei Zeit und Ort, weil sie eine ganze <b>Reise durch ein Land</b> erzählt.</p>`,
      rezept: [
        `<b>Merkmal nennen</b> (aus dem Handout, englisch).`,
        `<b>Beleg mit Zeilenzahl</b> aus der Story (ll. …).`,
        `<b>Wirkung:</b> Was bewirkt das beim Leser? (Nähe, Ironie, Spannung)`,
        `<b>Ausnahme erwähnen</b>, wenn sie auffällt (zeigt Verständnis).`
      ],
      beispiel: {
        q: `Show that <i>Democracy in America</i> uses a first-person narrator and an open ending. Explain the effect.`,
        steps: [
          { h: 'Merkmal 1', t: `<p>The story is told by <b>Alexis</b>, a first-person narrator (ll. 1–7 “my breath caught”). We see Honey only through his eyes, so we cannot be sure how much he is justifying himself.</p>` },
          { h: 'Merkmal 2', t: `<p>The ending (ll. 738–746) is <b>open</b>: Alexis cannot know whether the woman on the ship is Honey. She answers to the name, but the story gives only his theories.</p>` },
          { h: 'Wirkung', t: `<p>Both features make the reader <b>think</b> instead of receiving a message. We have to decide for ourselves whether Alexis is loving or only guilty, and whether paradise is real or an illusion.</p>` }
        ]
      },
      fehler: [
        `Merkmale auflisten, aber <b>ohne Beleg</b> (Zeilenangabe).`,
        `Behaupten, die Story erfülle <b>alle</b> Merkmale. Zeit und Ort sind Ausnahmen.`,
        `Das Handout deutsch schreiben statt Fachbegriffe englisch (first-person narrator, open ending, in medias res).`
      ],
      test: [
        { q: `Nenne vier Merkmale einer Short Story.`, a: `Kurz/fokussiert; eine Handlungslinie; wenige Figuren; oft Ich-Erzähler; offenes oder überraschendes Ende; begrenzter Ort und Zeit; Symbolik.` },
        { q: `Was heißt „in medias res“?`, a: `Die Handlung beginnt mitten im Geschehen, ohne lange Einleitung.` },
        { q: `Welche Merkmale erfüllt Hyde nicht?`, a: `Begrenzter Zeitraum und Ort (mehrere Monate, viele Orte); eher lang.` },
        { q: `Was bewirkt ein offenes Ende?`, a: `Der Leser denkt selbst weiter und deutet; die Botschaft bleibt angedeutet.` }
      ]
    },

    // ---------------------------------------------------------------- 6 Plot
    {
      id: 'EN6', fach: F, num: 6, min: 12,
      title: 'Democracy in America: Handlung in 9 Schritten',
      short: 'Wer ist wer, was passiert wann (mit Zeilenzahlen)',
      idee: `<h3>Wer ist wer</h3>
${tab(['Figur', 'Wer?', 'Kurz'], [
        ['<b>Alexis</b>', 'Ich-Erzähler, Europäer', 'Forscher mit staatlichem Stipendium; will ein Buch über Amerika schreiben; distanziert, später schuldbewusst'],
        ['<b>Honey</b>', 'junge Amerikanerin', 'schön, arm, vorbestraft, naiv-stur; verkauft ihre Jugend (consignment), um ihrer Familie zu helfen'],
        ['<b>Beaumont</b>', 'Alexis’ Forschungspartner und ältester Freund', 'laut, gesellig, „more clown than Don Juan“; emotional unbeständig; schlägt Alexis am Ende der Zeit zusammen'],
        ['<b>Honeys Familie</b>', 'Vater, Schwestern, kranke Mutter', 'arm, schweigsam; die Schwestern sehen alt aus, weil sie schon consigned haben'],
        ['<b>Misty</b>, <b>Ms Pancelli</b>', 'Nebenfiguren', 'Misty: Tänzerin in der Disco; Pancelli: Vermieterin, die vom Besuch der alten Frau berichtet']
      ])}
<h3>Der Ablauf</h3>
<ol>
<li><b>Kennenlernen (ll. 1–25):</b> Alexis sieht Honey beim Stehlen von Cashews, folgt ihr, beginnt eine Beziehung. Er weiß: Sie ist schön <b>und pleite</b>, also ideal für consignment (ll. 9–10).</li>
<li><b>Honeys Entscheidung (ll. 27–53):</b> Sie will consignen, wie alle ihre Schwestern, um Schulden, Dach, Pflege der kranken Mutter zu bezahlen. Sie will mit ihm reisen. Er spielt Gelassenheit.</li>
<li><b>Alexis’ Hintergrund (ll. 90–127):</b> Europa gegen Amerika; er studiert amerikanische Abschiebezentren (detention centers) und „wie Amerika an einem unlösbaren Problem verdiente“; Beaumont als Partner; Idee für ein Buch.</li>
<li><b>Der Morgen der Operation (ll. 128–236):</b> Parkplatz, Reisebüro als Fassade, die gealterten Schwestern, Honeys Panik. Alexis möchte „Nicht tun!“ sagen, schweigt aber (ll. 211–216). Er schenkt ihr die goldene Uhr seines Großvaters.</li>
<li><b>Flucht (ll. 237–279):</b> Er geht „Kaffee holen“, sieht amerikanische Gleichförmigkeit, blockiert Honey und bricht den Kontakt ab.</li>
<li><b>Mit Beaumont unterwegs (ll. 280–461):</b> Abschiebezentren, Bestäuben durch Gefangene (ll. 300–309), Anruf der Vermieterin: eine <b>alte Frau mit zu großer Goldarmbanduhr</b> war da (ll. 345–361). Präsidenten-Rhetorik (ll. 378–399). Disco, Drogen, Traum vom Altersheim voller Junger (ll. 499–517).</li>
<li><b>Streit und Bruch (ll. 521–570):</b> Misty im Hotelzimmer; Beaumont wirft Alexis vor, er nehme alles als selbstverständlich; er schlägt zu (ll. 559–560); Freundschaft endet; Fellowship-Geld ist weg.</li>
<li><b>Abstieg (ll. 571–619):</b> Gebrochene Nase, Gelegenheitsjobs, Angst vor Ausweisung (ll. 587–589), er sucht Honey in Fremden. Dann Job auf dem <b>Kreuzfahrtschiff</b> mit hologrammatischen Orten.</li>
<li><b>Wiedersehen (ll. 620–784):</b> Auf dem Schiff trifft er eine Frau, die wie Honey aussieht, aber „not-Honey“ spricht (ll. 668–705). Er hofft, sie sei es doch; trägt sie an Deck; erkennt, dass Amerika ein Hirngespinst ist (ll. 765–770). Sein Buch wird ein Erfolg, bringt ihm aber kein Glück. Schluss: ein kurzer Moment „Paradies“ (ll. 781–784).</li>
</ol>`,
      bild: `<p>Die Story ist wie ein <b>Zug durch die USA</b>: Station 1 Honey und Hoffnung, Station 2 Verrat durch Schweigen, Station 3 Absturz (Freund weg, Geld weg), Station 4 Wiedersehen im Schein. Immer ist Alexis der Beobachter, der <b>nicht eingreift</b>.</p>`,
      rezept: [
        `<b>Wer?</b> (Alexis, Honey, Beaumont) · <b>Wo?</b> (USA, Schiff) · <b>Wann?</b> (nahe Zukunft, rückblickend)`,
        `<b>Wendepunkte merken:</b> Schweigen am Parkplatz · Uhr der alten Frau · Bruch mit Beaumont · Schiff.`,
        `<b>Jede Station</b> mit einem Wort verbinden: Hoffnung · Schweigen · Flucht · Schuld · Absturz · Täuschung.`,
        `<b>Für die Summary:</b> 5 Sätze, Präsens, eigene Worte (siehe Lektion 8).`
      ],
      beispiel: {
        q: `Beschreibe die <b>Wendepunkte</b> der Handlung in drei Sätzen (Englisch).`,
        steps: [
          { h: 'Wendepunkt 1', t: `<p>Alexis stays silent as Honey is about to consign (ll. 211–229), although he knows he cannot bear to lose her.</p>` },
          { h: 'Wendepunkt 2', t: `<p>He learns from his landlady that an old woman with Honey’s watch has been looking for him (ll. 345–361), so he realises what the procedure did to her.</p>` },
          { h: 'Wendepunkt 3', t: `<p>On the cruise ship he meets a woman who looks like Honey and finally takes her hand (ll. 668–715), and in the end, although he expects to be deported (ll. 757–764), he gets his “paradise” for a moment (ll. 779–784).</p>` }
        ]
      },
      fehler: [
        `Alexis „kämpft um Honey“. Falsch: er <b>schweigt</b> und flieht.`,
        `Honey als „alte Frau“ und „die Frau auf dem Schiff“ <b>verwechseln</b>. Ungewiss bleibt, ob die Frau auf dem Schiff Honey ist.`,
        `Ort und Zeit falsch: Das Schiff fährt im <b>Nordpazifik</b>/Alaska (ll. 653–660); es ist eine <b>nahe Zukunft</b> mit US-Präsident, der alles dereguliert.`
      ],
      test: [
        { q: `Warum will Honey consignen?`, a: `Sie ist arm, hat Vorstrafe, ihre Familie hat Schulden, die Mutter ist krank (MS), das Haus braucht ein Dach; alle Schwestern haben es getan.` },
        { q: `Was tut Alexis am Morgen der Operation?`, a: `Er will sie aufhalten, schweigt aber, schenkt ihr die Uhr, geht „Kaffee holen“.` },
        { q: `Was erfährt er von Ms Pancelli?`, a: `Eine alte Frau mit zu großer goldener Uhr kletterte am Fallrohr zum Fenster: Honey, gealtert.` },
        { q: `Wie endet die Story?`, a: `Alexis trifft auf dem Schiff eine Frau, die wie Honey aussieht, trägt sie an Deck; sein Buch wird erfolgreich, aber er würde alles für ein paar Minuten mit Honey aufgeben.` }
      ]
    },

    // ---------------------------------------------------------------- 7 Deutung
    {
      id: 'EN7', fach: F, num: 7, min: 12,
      title: 'Democracy in America: Themen, Symbole, Deutung',
      short: 'Käuflichkeit, Ungleichheit, Eigenverantwortung, Schein; Uhr, Hände, Hologramme, Ironie',
      idee: `<h3>Die Hauptthemen</h3>
${tab(['Thema', 'Beleg (ll.)', 'Deutung'], [
        ['<b>Alles hat einen Preis</b> (commodification)', 'll. 93–98, 197–205', 'Jugend und Schönheit werden Ware; Amerika „kauft zurück“, was Zeit nimmt.'],
        ['<b>Soziale Ungleichheit</b>', 'll. 38–53, 200–205, 245–249', 'Arme Mädchen verkaufen ihr Aussehen an reiche Alte; Honeys Schwestern sind ausgebrannt, Wohlhabende bleiben „perfekt“.'],
        ['<b>Armut wird Profit</b>', 'll. 116–121, 299–309, 622–623', 'Abschiebezentren, hand-pollination, Billigarbeit auf Schiffen: Verzweiflung wird verdient.'],
        ['<b>Freiheit der Wahl / Eigenverantwortung</b>', 'll. 390–397, 410–413', 'Der Präsident predigt „bootstraps“ (sich selbst hochziehen); Alexis sagt „freedom of choice“, dabei ist Honeys Wahl durch Armut geformt. <b>Das ist die Boerger-Frage.</b>'],
        ['<b>Der amerikanische Traum als Illusion</b>', 'll. 499–517, 646–651, 765–770', 'Altersheim voller Junger, Hologramme, Nordlichter aus dem Projektor: alles Schein. Amerika ist ein „figment“ (Hirngespinst).'],
        ['<b>Schuld und Passivität</b>', 'll. 211–229, 273–279, 405–413', 'Alexis beobachtet nur und profitiert (Buch). Seine Schuld kommt spät.']
      ])}
<h3>Symbole und Stilmittel</h3>
${tab(['Mittel', 'Wo', 'Wirkung'], [
        ['<b>Die goldene Uhr</b>', 'll. 232–235, 345–361, 440', 'Zeit, Alter, Liebe. Er verliert seine Zeit, sie bekommt Zeit „abgeschnitten“. Die zu große Uhr am Arm der Alten verrät Honey.'],
        ['<b>Hände</b>', 'll. 22–25, 718–722, 783', 'Kalte kleine Finger → warme Hände: Nähe. Ringe an den Händen der Fremden: Reichtum. Am Schluss wärmt er ihre Hände.'],
        ['<b>Hologramme / Kreuzfahrt</b>', 'll. 640–651, 749–752', 'Verlorene Orte werden verkauft. „What’s gone doesn’t have to be!“: Konsum ersetzt Verlust.'],
        ['<b>Der Name „Honey“</b>', 'l. 8, 744–746', '„or the name she gave me“: Identität bleibt unsicher, ein Kosename. Wer ist sie wirklich?'],
        ['<b>Ironie / Satire</b>', 'Titel; ll. 491–497; 483–489', '<i>Democracy</i> im Titel, aber Käuflichkeit. „A democratic tide“ in der Disco; „One Big Lake“ als nationale Torheit.'],
        ['<b>Sprache</b>', 'ganze Story', 'Sinnliche Beschreibungen (Geruch, Licht) und zynischer Humor (ll. 587–589).']
      ])}
${merke('Titel und Epigraph', '<p>Der Titel und das Zitat vor der Story sind von <b>Alexis de Tocqueville</b> (französischer Autor, schrieb im 19. Jahrhundert über die USA). Der Erzähler heißt auch <b>Alexis</b> und reist als Forscher nach Amerika, um die Gefängnis-/Abschiebesysteme zu studieren. Das ist <b>bewusste Anspielung</b> (Deutung, aus allgemeinem Wissen, UNSICHER ob im Unterricht genannt).</p>')}
<h3>Das Ende deuten</h3>
${list(['<b>Offen:</b> Ist die Frau Honey? Alexis hat Theorien (ll. 723–735), die Story gibt keine Antwort.', '<b>Ironisch:</b> Das „Paradies“ am Schluss ist ein Hologramm, ein Nordlicht aus Projektoren, und „America the Beautiful“ spielt (ll. 779–784).', '<b>Tragisch:</b> Erfolg ohne Glück (ll. 771–777).', '<b>Aussage (angedeutet):</b> Wer alles kaufen kann, verliert, was nicht käuflich ist (Liebe, Zeit).'])}`,
      bild: `<p>Hyde zeigt ein Land als <b>Schaufenster</b>: Alles ist hübsch, beleuchtet und zu verkaufen, auch Menschen. Alexis steht davor mit Notizbuch und merkt zu spät, dass er selbst einen Preis bezahlt hat.</p>`,
      rezept: [
        `<b>These:</b> „The story criticises a society in which everything can be bought.“`,
        `<b>Beleg mit Zeilen</b> (consignment, Detention, Schiff).`,
        `<b>Stilmittel nennen und deuten</b> (Ironie im Titel, Symbol Uhr, offenes Ende).`,
        `<b>Bezug zum Thema:</b> Ungleichheit, Freiheit der Wahl, Illusion.`
      ],
      beispiel: {
        q: `Explain how the <b>gold watch</b> works as a symbol.`,
        steps: [
          { h: 'Beschreibung', t: `<p>Alexis gives Honey his grandfather’s heavy gold watch (ll. 232–235). Later the landlady sees an old woman with a gold watch “too large for her wrist” (ll. 359–361).</p>` },
          { h: 'Deutung', t: `<p>The watch stands for <b>time</b> and for Alexis’ love. By giving it away he gives her a “gift of time”, but in the end it proves that Honey lost her time: she has become old. It also shows that time can be bought and sold in this society.</p>` },
          { h: 'Rückbezug', t: `<p>Alexis notices later that he no longer has his watch (l. 440); he is physically and morally “out of time”.</p>` }
        ]
      },
      fehler: [
        `Nur beschreiben (<i>The watch is gold.</i>) ohne zu <b>deuten</b>. In Englisch-Klausuren zählt: Was bedeutet es?`,
        `Alle Themen nennen, keins belegen. Besser: 2 Themen mit je 2 Zeilenangaben.`,
        `Das Ende als „Happy End“ lesen. Es ist <b>ironisch</b> und offen.`
      ],
      test: [
        { q: `Was ist die Hauptkritik der Story?`, a: `Eine Gesellschaft, in der alles käuflich ist (auch Jugend und Menschen), verschärft die Ungleichheit und macht Armut zum Geschäft.` },
        { q: `Wie hängen Hyde und Boerger zusammen?`, a: `Beide fragen, wie frei Entscheidungen sind: Honey „wählt“ Consignment, aber Armut formt die Wahl; Boerger sagt, Eigenverantwortung steht nie losgelöst von Strukturen.` },
        { q: `Was bedeutet der Titel?`, a: `Anspielung auf Tocqueville; Ironie: Demokratie als Freiheit und Gleichheit, aber im Text Käuflichkeit und Ungleichheit.` },
        { q: `Warum ist das Ende offen und ironisch?`, a: `Unklar, ob die Frau Honey ist; das „Paradies“ ist ein Projektor-Nordlicht und eine Hymne, Alexis’ Erfolg macht ihn nicht glücklich.` }
      ]
    },

    // ---------------------------------------------------------------- 8 Summary + Lückentext
    {
      id: 'EN8', fach: F, num: 8, min: 8,
      title: 'Summary schreiben und der Lückentext',
      short: 'Präsens, eigene Worte, keine Meinung; Lückentext mit allen 14 Lösungen',
      idee: `<h3>Regeln für eine Summary</h3>
${list(['<b>Präsens</b> (<i>Alexis meets Honey …</i>)', '<b>Eigene Worte</b>, keine Zitate', '<b>Nur Handlung</b>, keine Deutung und keine Meinung', '<b>Einleitungssatz:</b> Titel, Autorin, Jahr, Ort/Zeit, Thema', '<b>Länge:</b> grob ein Viertel bis ein Drittel Seite; hier 6 bis 8 Sätze', '<b>Reihenfolge:</b> wichtigste Wendepunkte, kein Detailkram'])}
<h3>Das Lückenwort-Raster (Lösung zum Blatt „summary gap text“)</h3>
<p>Wörter-Box: accompanies, researcher, cruise ship, detention centres, near-future, cuts off, expires, wealthy, legal procedure, forced, struggling, financial, research partner, social inequality.</p>
<ol>
<li>… is set in a <b>near-future</b> United States …</li>
<li>… a <b>legal procedure</b> called consignment …</li>
<li>… young people in <b>financial</b> hardship …</li>
<li>… sell their youthful appearance to <b>wealthy</b> older buyers …</li>
<li>… closely linked to money and <b>social inequality</b>.</li>
<li>Alexis is a European <b>researcher</b> in the US …</li>
<li>… to support her <b>struggling</b> family.</li>
<li>Instead, he <b>accompanies</b> her to the facility …</li>
<li>After the procedure, Alexis abruptly <b>cuts off</b> contact …</li>
<li>… with his <b>research partner</b> Beaumont …</li>
<li>… other American systems, such as immigrant <b>detention centres</b> …</li>
<li>When his own visa <b>expires</b> …</li>
<li>… works on a luxury <b>cruise ship</b> …</li>
<li>… being <b>forced</b> to leave the US finally allows him to write …</li>
</ol>
${merke('Warum ist das praktisch?', '<p>Der Lückentext <b>ist selbst eine Summary</b> mit den wichtigsten Wörtern. Lern ihn als Gerüst für deine eigene Zusammenfassung.</p>')}`,
      bild: `<p>Eine Summary ist die <b>Inhaltsangabe auf der Rückseite eines Buchs</b>: neutral, kurz, im Präsens, ohne zu sagen, ob man das Buch gut findet.</p>`,
      rezept: [
        `<b>Einleitungssatz</b> mit Titel, Autorin, Jahr, Ort/Zeit.`,
        `<b>Die 4 bis 5 Schritte</b> der Handlung (Lektion 6) im Präsens.`,
        `<b>Verbinde</b> mit „then“, „after that“, “in the end”.`,
        `<b>Kontrolle:</b> keine Deutung, keine Meinung, alle Verben im Präsens.`
      ],
      beispiel: {
        q: `Schreibe eine 6-Satz-Summary von „Democracy in America“.`,
        steps: [
          { h: 'Muster', t: `<p>“<i>Democracy in America</i> (2023) by Allegra Hyde is set in a near-future United States where the poor can sell their youthful looks to wealthy older buyers in a legal procedure called consignment. The first-person narrator Alexis, a European researcher, falls in love with a young woman called Honey, who decides to consign to help her struggling family. Although he feels conflicted, Alexis does not stop her; he accompanies her to the facility, cuts off contact afterwards and continues his research with his partner Beaumont. After a quarrel, he is left without money, work and friends. When his visa nearly runs out, he takes a job on a luxury cruise ship, where he meets a woman who looks like Honey. In the end he is forced to leave the US and writes a successful book, but he would give everything to have Honey back.”</p>` },
          { h: 'Prüfen', t: `${list(['Alle Verben im Präsens', 'Keine Meinung („tragic“, „sad“) und keine Deutung (Symbol, Ironie)', 'Wendepunkte enthalten'])}` }
        ]
      },
      fehler: [
        `In die <b>Vergangenheit</b> rutschen (<i>he met</i>). Summary = Präsens.`,
        `Mit Deutungen mischen („this shows that America is …“).`,
        `Zu lang: jeder Nebenschauplatz (Disco, Präsident) gehört nicht in 6 Sätze.`
      ],
      test: [
        { q: `In welcher Zeit schreibt man eine Summary?`, a: `Im Präsens.` },
        { q: `Darf eine Summary Zitate und Meinungen enthalten?`, a: `Nein, eigene Worte und keine Meinung.` },
        { q: `Fülle: „Honey plans to consign in order to support her ___ family.“`, a: `struggling` },
        { q: `Fülle: „When his own visa ___, Alexis experiences growing insecurity.“`, a: `expires` }
      ]
    }
  ];

  // ======================================================================
  // AUFGABEN
  // ======================================================================
  const TASKS = [
    {
      id: 'ENT1', fach: F, teil: 'B', lesson: 'EN1', title: 'Mediation: Boerger und die Eigenverantwortung', afb: 'II', ops: 'Explain (Sprachmittlung)',
      intro: `<b>Text A</b> steht auf deinem Blatt „task Sprachmittlung“ (Angelina Boerger, <i>Normal war nie der Plan</i>, deutscher Auszug, hier aus Urheberrechtsgründen nicht abgedruckt). Lies ihn zuerst selbst, markiere die Antwortstellen und schreibe dann a) <b>ohne</b> in die Musterlösung zu schauen.`,
      parts: [
        { id: 'ENT1a', label: 'a)', be: 10, text: `Explain why the question of personal responsibility is not an easy one, according to Boerger. (ca. 120 bis 150 Wörter)`,
          hints: [`Drei Teile: Einleitung („According to Boerger …“), 4 bis 5 Punkte mit Verbindungen, 1 Schlusssatz. Keine eigene Meinung.`, `Begriffe: personal responsibility, social responsibility, structures, privileges, self-inflicted, power relations.`],
          sol: `<p><b>Musterlösung (eigene Fassung, nicht amtlich):</b> siehe Lektion 1, Beispiel Schritt 3.</p>${list([
            '<b>Kernpunkte (je 1,5 BE):</b> (1) Wir geben anderen schnell die Schuld, übersehen aber unsichtbare Barrieren/Strukturen. (2) Persönliche Verantwortung ist wichtig, aber nie losgelöst von gesellschaftlicher. (3) Wer Eigenverantwortung fordert, muss Chancen ermöglichen; Strukturen nützen oft nur Privilegierten. (4) Nicht jede Krise ist selbstverschuldet, nicht jede Entscheidung frei. (5) Leben folgt Regeln, Normen, Machtverhältnissen, die es manchen leichter machen.',
            '<b>Sprache/Form (2,5 BE):</b> eigene Worte, verständlich, keine Meinung, logische Verbindungen.'
          ])}` }
      ]
    },
    {
      id: 'ENT2', fach: F, teil: 'B', lesson: 'EN2', title: 'Mediation: Brief über Raus Text', afb: 'II', ops: 'Write a letter, present',
      intro: `<b>Übungsaufgabe (nach dem Muster deines Blatts „Mediation digital immortality“):</b> „Write a letter to a friend who does not speak German, presenting the content of Rau’s text in English.“<br><span class="dim">Rau-Auszug (deutsch): siehe dein Blatt und Lektion 2.</span>`,
      parts: [
        { id: 'ENT2a', label: 'a)', be: 12, text: `Schreibe den Brief: Anrede, ein einleitender Satz, dann die Inhalte von Rau in eigenen englischen Worten, Schlussformel. (ca. 120 bis 150 Wörter)`,
          hints: [`4 Punkte reichen: Sehnsucht nach Leben über den Tod hinaus · Industrie macht daraus Geschäft · KI-Abbilder aus Text, Bild, Video, Stimme · Tote antworten in Echtzeit und werden Beziehungspartner.`, `Ton: Brief an eine vertraute Person: warm, persönlich.`],
          sol: `<p><b>Musterlösung:</b> siehe Lektion 2, Beispiel Schritt 2 (Rau-Absatz).</p>${list(['Anrede, Anlass, Schluss (2 BE)', 'Sehnsucht und digitale Nach-Leben-Industrie (3 BE)', 'KI erzeugt Abbilder aus Daten, sie sprechen/interagieren (3 BE)', 'früher bewahrend, jetzt „Gegenwart“ in Echtzeit, Tote als Beziehungspartner (3 BE)', 'eigene Worte, Sprache (1 BE)'])}` }
      ]
    },
    {
      id: 'ENT3', fach: F, teil: 'B', lesson: 'EN3', title: 'Digital immortality (Rau) vs. gekaufte Jugend (Hyde)', afb: 'II', ops: 'Explain the difference',
      intro: `<b>Übungsaufgabe (nach dem Muster deines Blatts):</b> „Explain the difference between digital immortality in the context of Rau’s text and the way youth is bought in Hyde’s short story <i>Democracy in America</i>.“`,
      parts: [
        { id: 'ENT3a', label: 'a)', be: 8, text: `Erkläre den Unterschied (ca. 80 bis 100 Wörter). Sachlich, keine Rolle, keine Meinung.`,
          hints: [`Beide Seiten nennen. Verbindungen: whereas, in contrast to, while, a further difference.`, `Fragen: Wer lebt weiter? Echter Körper oder Simulation? Wer verdient daran?`],
          sol: `<p><b>Musterlösung (eigene Fassung):</b> “Rau describes digital immortality as AI-generated copies of dead people, made from their texts, images, videos and voice recordings. The copies answer in real time, but the person remains dead. In contrast, consignment in Hyde’s story transfers the youthful skin of a living, poor person onto a wealthy older buyer. While Rau’s dead only live on as a simulation, Hyde’s buyers keep their own identity in a new body. Both show that companies and rich customers profit from the wish to escape ageing and death, but in Hyde’s story the price is paid by the young.”</p>${list(['Rau-Seite korrekt (3 BE)', 'Hyde-Seite korrekt (3 BE)', 'explizite Gegenüberstellung (1 BE)', 'Sprache (1 BE)'])}` }
      ]
    },
    {
      id: 'ENT4', fach: F, teil: 'A', lesson: 'EN4', title: 'Hörverstehen: Kaku, Fragen e) bis h) vorhersagen', afb: 'I', ops: 'Tick the correct answer',
      intro: `Der Fragebogen „Listening comprehension digital immortality“ hat acht Multiple-Choice-Fragen zu einem Interview/Vortrag von Michio Kaku. Die Fragen e) bis h) kannst du mit Allgemeinwissen schon <b>vorhersagen</b>; <b>prüfe sie später am Audio</b>.`,
      parts: [
        { id: 'ENT4a', label: 'e)', be: 1, text: `Where does aging take place in the human body? (cells / brain / microplastics)`, hints: [`Welches Wort passt zur Biologie des Alterns?`], sol: `<p><b>In the cells</b> (ziemlich sicher). Gehirn und Mikroplastik sind Ablenker.</p>` },
        { id: 'ENT4b', label: 'f)', be: 1, text: `Which part of a car does Kaku compare human mitochondria to? (steering wheel / engine / gear shift)`, hints: [`Was liefert in der Zelle die Energie?`], sol: `<p><b>The engine</b> (ziemlich sicher): Mitochondrien = Kraftwerke der Zelle.</p>` },
        { id: 'ENT4c', label: 'g)', be: 1, text: `Why does Kaku compare a mouse to a Greenland shark? (3 Optionen, siehe Lektion 4)`, hints: [`Wer lebt länger?`], sol: `<p><b>Option 3:</b> „The Greenland shark lives much longer than the mouse. The reasons why can be studied in order to serve human immortality.“ (ziemlich sicher)</p>` },
        { id: 'ENT4d', label: 'h)', be: 1, text: `What does “being in the cards” mean? (It’s possible / It’s impossible / It is interesting)`, hints: [`Kartenspiel: Was „liegt in den Karten“?`], sol: `<p><b>It’s possible.</b> (Redewendung: es ist gut möglich, dass es passiert.)</p>` },
        { id: 'ENT4e', label: 'a)–d)', be: 4, text: `Notiere, auf welche Wörter du im Audio bei Frage a) bis d) achten würdest (je Stichwort). Prüfe danach am Audio und trage die richtige Option ein.`, hints: [`Siehe Tabelle in Lektion 4: Zeitwörter, „everything“, „brain“, „digitized“.`], sol: `<p>Ich kann das Audio nicht hören. Erwartung (UNSICHER): a) offen/möglich · b) „basically everything“ · c) wie dein Gehirn funktioniert (Connectome?) · d) Programm mit allem Digitalisierten über Einstein. <b>Mit Audio prüfen!</b></p>` }
      ]
    },
    {
      id: 'ENT5', fach: F, teil: 'A', lesson: 'EN8', title: 'Lückentext: Summary Democracy in America', afb: 'I', ops: 'Fill in',
      intro: `Fülle die 14 Lücken mit Wörtern aus der Box. Danach vergleiche mit Lektion 8.<br><b>Box:</b> accompanies · researcher · cruise ship · detention centres · near-future · cuts off · expires · wealthy · legal procedure · forced · struggling · financial · research partner · social inequality`,
      parts: [
        { id: 'ENT5a', label: 'a)', be: 14, text: `Schreibe die 14 Wörter in der Reihenfolge der Lücken (1 bis 14) auf.`,
          hints: [`Reihenfolge: near-future, legal procedure, financial, wealthy, social inequality, researcher, struggling, accompanies, cuts off, research partner, detention centres, expires, cruise ship, forced.`],
          sol: `<p>1 near-future · 2 legal procedure · 3 financial · 4 wealthy · 5 social inequality · 6 researcher · 7 struggling · 8 accompanies · 9 cuts off · 10 research partner · 11 detention centres · 12 expires · 13 cruise ship · 14 forced.</p><p class="dim">Je 1 BE. Wenn eine Lücke „falsch“ war: Satz noch einmal lesen. Wortart (Verb, Nomen, Adjektiv) hilft.</p>` }
      ]
    },
    {
      id: 'ENT6', fach: F, teil: 'A', lesson: 'EN5', title: 'Merkmale einer Short Story an Hyde belegen', afb: 'II', ops: 'Show, explain',
      intro: `Die Lehrkraft hat Merkmale einer Short Story verteilt (Lektion 5). Prüfe die Story <i>Democracy in America</i> daran.`,
      parts: [
        { id: 'ENT6a', label: 'a)', be: 9, text: `Show that <i>Democracy in America</i> fits <b>three</b> typical features of a short story. Use line references.`,
          hints: [`Wähle: Ich-Erzähler, wenige Figuren, offenes Ende, in medias res.`, `Merkmal + Beleg (ll.) + Wirkung.`],
          sol: `${list(['<b>First-person narrator:</b> Alexis (ll. 1–7, 771–774); subjective, rationalises (ll. 273–279).', '<b>Open ending:</b> ll. 723–746, unklar ob Honey.', '<b>Few characters:</b> Alexis, Honey, Beaumont; Nebenfiguren kurz.', '<b>In medias res:</b> Beginn bei Honeys Diebstahl (ll. 1–6).', 'je Merkmal 3 BE: Merkmal (1), Beleg (1), Wirkung (1)'])}` },
        { id: 'ENT6b', label: 'b)', be: 3, text: `Name one feature that does <b>not</b> fit and say why.`,
          sol: `<p>Limited time and setting: The story covers several months (ll. 280–620) and many places (Massachusetts, Memphis, South Dakota, a cruise ship).</p>${list(['Merkmal (1 BE)', 'Begründung mit Beleg (2 BE)'])}` }
      ]
    },
    {
      id: 'ENT7', fach: F, teil: 'A', lesson: 'EN8', title: 'Summary in 6 Sätzen', afb: 'I', ops: 'Summarise',
      intro: `Fasse die Handlung von <i>Democracy in America</i> zusammen.`,
      parts: [
        { id: 'ENT7a', label: 'a)', be: 10, text: `Summarise the plot in about 6 sentences (present tense, own words, no opinion).`,
          hints: [`Einleitung, Honeys Entscheidung, Alexis’ Schweigen, Absturz, Schiff, Ende.`],
          sol: `<p>Siehe Lektion 8 (Muster).</p>${list(['Einleitung: Titel, Autorin, Jahr, Setting, Thema (2 BE)', 'Honeys Entscheidung (1 BE)', 'Alexis’ Verhalten (2 BE)', 'Beaumont/Absturz (1 BE)', 'Schiff und Ende (2 BE)', 'Präsens und eigene Worte (2 BE)'])}` }
      ]
    },
    {
      id: 'ENT8', fach: F, teil: 'B', lesson: 'EN6', title: 'Characterisation: Alexis', afb: 'II', ops: 'Characterise',
      intro: `Alexis ist der Ich-Erzähler. Wie ist er?`,
      parts: [
        { id: 'ENT8a', label: 'a)', be: 12, text: `Characterise Alexis. Give three character traits and prove each with a line reference. (ca. 150 Wörter)`,
          hints: [`Mögliche Eigenschaften: detached/observing, self-interested, passive/avoids conflict, shallow at first, guilty/longing later.`, `Jeder Eigenschaft: Aussage + Beleg + Erklärung.`],
          sol: `${list(['<b>Detached researcher:</b> sees Honey as material for his book (ll. 165–169), keeps a “researcher’s steady remove” (ll. 84–86).', '<b>Passive/silent:</b> almost speaks, but says nothing at the parking lot (ll. 211–229), later flees (“Coffee … Will return later”, ll. 251–252).', '<b>Self-serving / rationalising:</b> blocks Honey and calls it “honorable” (ll. 272–279), calls her choice “all hers” (ll. 410–413).', '<b>Later guilty and longing:</b> sees Honey in strangers (ll. 596–606), would give his success up for her (ll. 775–777).', 'BE: 3 Eigenschaften je 3 (Eigenschaft, Beleg, Erklärung), Sprache 3'])}` }
      ]
    },
    {
      id: 'ENT9', fach: F, teil: 'B', lesson: 'EN7', title: 'Ending analysieren', afb: 'II/III', ops: 'Analyse, explain',
      intro: `Das Ende der Story (ll. 738–784) ist offen und ironisch.`,
      parts: [
        { id: 'ENT9a', label: 'a)', be: 12, text: `Analyse the ending of the story and explain its effect on the reader. (ca. 150 Wörter)`,
          hints: [`Inhalt kurz, dann Mittel (offenes Ende, Ironie, Symbolik), dann Wirkung.`, `Beleg: ll. 723–746 (Zweifel), 749–752 (artifizielle Aurora), 779–784 (Hymne, Feuerwerk, „paradise“).`],
          sol: `${list(['<b>Inhalt:</b> Alexis trägt die Frau an Deck, wird entlassen werden; am Ende küsst er sie unter Feuerwerk (ll. 748–784).', '<b>Offen:</b> unklar, ob sie Honey ist (ll. 723–746), die Geschichte gibt keine Antwort.', '<b>Ironie:</b> Das „Paradies“ ist ein Projektionsbild (artificial aurora, ll. 749–752); „America the beautiful“ (ll. 779–784) steht für den Schein.', '<b>Tragik:</b> Erfolg ohne Glück (ll. 771–777).', '<b>Wirkung:</b> Der Leser fühlt Mitleid und Zweifel, überlegt, ob Liebe und Glück käuflich sind.'])}` }
      ]
    },
    {
      id: 'ENT10', fach: F, teil: 'B', lesson: 'EN7', title: 'Comment: Honey chose freely?', afb: 'III', ops: 'Comment',
      intro: `Alexis sagt: „Honey was an adult, capable of making her own choices … This choice had been all hers“ (ll. 410–413). Dazu passt Boergers Aussage über Eigenverantwortung.`,
      parts: [
        { id: 'ENT10a', label: 'a)', be: 15, text: `Comment on the statement: “Honey’s choice to consign was completely free.” Use arguments from the story and from Boerger’s text. (ca. 200 Wörter)`,
          hints: [`These, 2 Gründe dafür, 2 dagegen, Fazit.`, `Dagegen: Armut, Familienschulden, Schwestern als Vorbild, Rhetorik des Präsidenten (ll. 390–397), Boerger: Strukturen, Privilegien.`, `Dafür: Honey entscheidet bewusst, sieht Vorteile (ll. 33–50), niemand zwingt sie direkt.`],
          sol: `<p><b>Erwartungshorizont (Kernpunkte, eigene Lösung):</b></p>${list(['<b>Position</b> (2): z. B. „Only partly free.“', '<b>Dafür</b> (3): Honey wägt ab, nennt Vorteile (Schulden, Arbeit, Reisen), kein physischer Zwang.', '<b>Dagegen</b> (5): Armut, kranke Mutter, Schwestern als Vorbild, „bootstraps“-Rhetorik, fehlende Alternativen; mit Boerger: nicht jede Entscheidung ist frei, Strukturen und Privilegien beeinflussen sie.', '<b>Alexis’ Rolle</b> (2): Er sagt „freedom of choice“, entlastet sich damit selbst.', '<b>Fazit</b> (3): begründetes Urteil (z. B. formal frei, tatsächlich eingeschränkt).'])}<p class="dim">Je nach Standpunkt verschiedene Urteile möglich, wenn sie begründet sind.</p>` }
      ]
    }
  ];

  // ======================================================================
  // PROBEKLAUSUREN und SPICKZETTEL
  // ======================================================================
  const PROBES = [
    { id: 'ENP1', fach: F, titel: 'Probe Englisch 1: Hören + Mediation', tasks: ['ENT4', 'ENT1', 'ENT2', 'ENT3'], minuten: 60 },
    { id: 'ENP2', fach: F, titel: 'Probe Englisch 2: Short Story', tasks: ['ENT5', 'ENT6', 'ENT7', 'ENT8', 'ENT9'], minuten: 60 }
  ];

  const SPICK = `<h3>Mediation (Sprachmittlung)</h3>
<ul><li>Auswählen, nicht übersetzen. <b>Wer liest? Was will er wissen? Welche Form?</b></li><li>Eigene Worte, keine Meinung (bei „according to X“), Fachbegriffe umschreiben.</li><li>Aufbau: Einleitung (Quelle + Thema) · Punkte mit Verbindungen · Abschluss.</li><li>Brief: Anrede · Anlass · Inhalt · verlangte Begründung der Rolle · Gruß + Name.</li></ul>
<h3>Phrasen</h3>
<ul><li>According to X, … · X argues/points out/stresses that … · The text deals with …</li><li>however · moreover · therefore · whereas · in contrast to · as a result</li></ul>
<h3>Boerger (Eigenverantwortung)</h3>
<ul><li>Schuld zuweisen ist leicht, unsichtbare Barrieren/Strukturen werden übersehen.</li><li>Persönliche Verantwortung ist wichtig, aber nie losgelöst von gesellschaftlicher.</li><li>Wer Eigenverantwortung fordert, muss Chancen fordern; nicht jede Krise ist selbstverschuldet.</li><li>Leben folgt Regeln, Normen, Machtverhältnissen.</li></ul>
<h3>Rau (Digital Immortality?)</h3>
<ul><li>Sehnsucht nach Leben über den Tod hinaus → Digital Afterlife Industry (Technik, Daten, Geschäft).</li><li>Generative KI erzeugt Abbilder aus Text, Bild, Video, Stimme; sie antworten in Echtzeit, simulieren Persönlichkeit.</li><li>Früher Erinnerungsmedien (bewahren), jetzt Gegenwart; Tote = Beziehungspartner.</li></ul>
<h3>Hörverstehen</h3>
<ul><li>Fragen vorher lesen, Schlüsselwörter markieren, nie leer lassen.</li><li>Kaku: Altern in den <b>Zellen</b>, Mitochondrien = <b>engine</b>, Grönlandhai lebt länger, „in the cards“ = möglich (alles am Audio prüfen).</li></ul>
<h3>Short Story: Merkmale</h3>
<ul><li>kurz, eine Handlungslinie, in medias res, wenige Figuren, oft Ich-Erzähler, offenes Ende, begrenzte Zeit und Ort, Symbolik, Botschaft angedeutet.</li></ul>
<h3>Democracy in America (Hyde 2023)</h3>
<ul><li><b>Ort/Zeit:</b> near-future USA, Ich-Erzähler Alexis (europäischer Forscher), Honey, Beaumont.</li><li><b>Consignment:</b> junge Arme verkaufen ihr Aussehen an wohlhabende Alte.</li><li>Alexis schweigt, schenkt Uhr, flieht; Uhr der alten Frau; Streit mit Beaumont; Schiff; offenes Ende.</li><li><b>Themen:</b> alles hat einen Preis, Ungleichheit, Eigenverantwortung vs. Struktur, amerikanischer Traum als Illusion.</li><li><b>Symbole:</b> goldene Uhr, Hände, Hologramme, „Honey“.</li></ul>
<h3>Operatoren</h3>
<ul><li>Summarise: Präsens, eigene Worte · Explain: Gründe/Zusammenhang · Characterise: Eigenschaft + Beleg + Erklärung · Analyse: Mittel + Wirkung · Comment: These, Pro, Contra, Fazit.</li></ul>`;

  window.LR_LESSONS = (window.LR_LESSONS || []).concat(LESSONS);
  window.LR_TASKS = (window.LR_TASKS || []).concat(TASKS);
  window.LR_PROBES = (window.LR_PROBES || []).concat(PROBES);
  window.LR_SPICK = Object.assign(window.LR_SPICK || {}, { englisch: SPICK });
})();
