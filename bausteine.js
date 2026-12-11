// Textbausteine Zeugnis-Baukasten (eigene Formulierungen, Stand 10.12.2026)
// Platzhalter: {X} = Subjekt am Satzanfang (Name oder Er/Sie)
//              {x} = Subjekt im Satz (Name oder er/sie)
//              {D} = Dativ im Satz (Name oder ihm/ihr)
//              {S}/{s} = Besitz (Lenas / Seine, Ihre) vor Wörtern auf -e (weiblich oder Mehrzahl)
// Stufen: 0 = sehr sicher, 1 = sicher, 2 = teilweise, 3 = noch nicht
// Pro Stufe mehrere Varianten, damit nicht jedes Zeugnis gleich klingt.

const STUFEN = ["sehr gut", "gut", "teilweise", "noch nicht"];

const BAUSTEINE = [
  {
    gruppe: "Arbeitsverhalten",
    bereiche: [
      { id: "motivation", name: "Lernfreude und Interesse", stufen: [
        ["{X} geht mit großer Neugier an neue Themen heran und zeigt viel Freude am Lernen.",
         "{X} lernt mit sichtbarer Begeisterung und bringt oft eigene Ideen und Fragen in den Unterricht ein."],
        ["{X} zeigt Interesse an den Themen des Unterrichts und lernt gern.",
         "{X} arbeitet meist motiviert und lässt sich gut für neue Inhalte gewinnen."],
        ["{X} zeigt Interesse vor allem dann, wenn ein Thema {D} besonders gefällt.",
         "{S} Lernfreude schwankt noch. Bei Themen, die {D} liegen, ist {x} mit Eifer dabei."],
        ["{X} braucht noch viel Ermutigung, um sich auf neue Inhalte einzulassen.",
         "Es fällt {D} noch schwer, Interesse für die Inhalte des Unterrichts zu entwickeln."]
      ]},
      { id: "konzentration", name: "Konzentration und Ausdauer", stufen: [
        ["{X} arbeitet über lange Zeit konzentriert und ausdauernd.",
         "{X} bleibt auch bei schwierigen Aufgaben ruhig und konzentriert bei der Sache."],
        ["{X} kann sich in der Regel gut konzentrieren und arbeitet ausdauernd.",
         "Meist bleibt {x} konzentriert bei der Arbeit und führt Aufgaben zu Ende."],
        ["{X} kann sich für kürzere Zeit gut konzentrieren, lässt sich aber noch leicht ablenken.",
         "Bei längeren Arbeitsphasen lässt {s} Konzentration noch nach."],
        ["{X} lässt sich noch sehr leicht ablenken und braucht häufig Hilfe, um bei einer Aufgabe zu bleiben.",
         "Es fällt {D} noch schwer, sich über längere Zeit auf eine Aufgabe zu konzentrieren."]
      ]},
      { id: "selbststaendigkeit", name: "Selbstständigkeit", stufen: [
        ["{X} arbeitet sehr selbstständig und findet eigene Wege, Aufgaben zu lösen.",
         "{X} plant die eigene Arbeit umsichtig und kommt ohne Hilfe zu guten Ergebnissen."],
        ["{X} arbeitet überwiegend selbstständig und holt sich bei Bedarf gezielt Hilfe.",
         "{X} kann Arbeitsaufträge meist allein umsetzen."],
        ["{X} arbeitet bei bekannten Aufgaben selbstständig, bei neuen Aufgaben braucht {x} noch Unterstützung.",
         "Damit {x} gut ins Arbeiten kommt, sind oft noch zusätzliche Erklärungen hilfreich."],
        ["{X} braucht beim Arbeiten noch viel Anleitung und Begleitung.",
         "Selbstständiges Arbeiten fällt {D} noch schwer."]
      ]},
      { id: "sorgfalt", name: "Sorgfalt und Ordnung", stufen: [
        ["{X} arbeitet sehr sorgfältig und gestaltet Hefte und Arbeitsblätter besonders ordentlich.",
         "{X} geht mit Arbeitsmaterial sorgsam um und erledigt Aufgaben gewissenhaft."],
        ["{X} arbeitet sorgfältig und hält Hefte und Material in Ordnung.",
         "{S} Arbeiten sind in der Regel ordentlich und vollständig."],
        ["{X} arbeitet nicht immer sorgfältig. Hefte und Material sind teilweise unordentlich.",
         "Mehr Sorgfalt würde {D} helfen, Flüchtigkeitsfehler zu vermeiden."],
        ["{X} muss noch lernen, sorgfältig zu arbeiten und das eigene Material in Ordnung zu halten.",
         "Ordnung am Arbeitsplatz und in den Heften fällt {D} noch schwer."]
      ]},
      { id: "mitarbeit", name: "Mitarbeit im Unterricht", stufen: [
        ["{X} beteiligt sich sehr rege am Unterricht und bereichert ihn mit klugen Beiträgen.",
         "{X} meldet sich häufig und trägt mit durchdachten Beiträgen zum Unterricht bei."],
        ["{X} beteiligt sich regelmäßig am Unterricht.",
         "{X} arbeitet im Unterricht gut mit und bringt passende Beiträge ein."],
        ["{X} beteiligt sich nur ab und zu von sich aus am Unterricht.",
         "Wenn {x} direkt angesprochen wird, zeigt {x}, dass {x} viel weiß. Von sich aus meldet {x} sich noch selten."],
        ["{X} beteiligt sich bisher kaum am Unterricht.",
         "Es fällt {D} noch schwer, sich mit eigenen Beiträgen in den Unterricht einzubringen."]
      ]},
      { id: "hausaufgaben", name: "Hausaufgaben", stufen: [
        ["{X} erledigt die Hausaufgaben stets vollständig und sorgfältig.",
         "{S} Hausaufgaben sind immer vollständig und sauber angefertigt."],
        ["{X} erledigt die Hausaufgaben zuverlässig.",
         "{X} macht die Hausaufgaben regelmäßig und meist vollständig."],
        ["{X} erledigt die Hausaufgaben nicht immer vollständig.",
         "{S} Hausaufgaben sind manchmal unvollständig oder fehlen."],
        ["{X} vergisst die Hausaufgaben häufig.",
         "Die Hausaufgaben fehlen bei {D} noch oft oder sind unvollständig."]
      ]}
    ]
  },
  {
    gruppe: "Sozialverhalten",
    bereiche: [
      { id: "umgang", name: "Umgang mit anderen", stufen: [
        ["{X} geht freundlich, offen und rücksichtsvoll mit anderen Kindern und Erwachsenen um.",
         "{X} ist in der Klasse sehr beliebt und begegnet allen mit Freundlichkeit und Respekt."],
        ["{X} geht freundlich mit den anderen Kindern um.",
         "{X} verhält sich gegenüber Mitschülerinnen, Mitschülern und Erwachsenen meist freundlich und höflich."],
        ["{X} kommt mit den meisten Kindern gut zurecht, nimmt aber nicht immer Rücksicht auf andere.",
         "Im Umgang mit anderen Kindern ist {x} manchmal noch ungeduldig."],
        ["{X} muss noch lernen, rücksichtsvoll mit anderen umzugehen.",
         "Freundlicher und rücksichtsvoller Umgang mit anderen fällt {D} noch schwer."]
      ]},
      { id: "regeln", name: "Regeln einhalten", stufen: [
        ["{X} hält sich stets an die vereinbarten Regeln und ist darin ein Vorbild für andere.",
         "{X} achtet sehr zuverlässig auf die Regeln in der Klasse und in der Schule."],
        ["{X} hält sich in der Regel an die vereinbarten Regeln.",
         "{X} kennt die Klassenregeln und hält sie meist ein."],
        ["{X} kennt die Regeln, hält sie aber nicht immer ein.",
         "An die vereinbarten Regeln muss {x} noch öfter erinnert werden."],
        ["Es fällt {D} noch sehr schwer, sich an Regeln zu halten.",
         "{X} braucht noch viel Unterstützung, um die vereinbarten Regeln einzuhalten."]
      ]},
      { id: "hilfsbereitschaft", name: "Hilfsbereitschaft", stufen: [
        ["{X} ist sehr hilfsbereit und unterstützt andere Kinder von sich aus.",
         "{X} bemerkt schnell, wenn jemand Hilfe braucht, und hilft gern."],
        ["{X} ist hilfsbereit und unterstützt andere, wenn sie darum bitten.",
         "{X} hilft anderen Kindern gern."],
        ["{X} hilft anderen, wenn {x} darum gebeten wird.",
         "Hilfsbereitschaft zeigt {x} vor allem gegenüber Kindern, mit denen {x} befreundet ist."],
        ["{X} achtet noch wenig auf die Bedürfnisse anderer.",
         "Anderen zu helfen fällt {D} noch schwer."]
      ]},
      { id: "konflikte", name: "Umgang mit Konflikten", stufen: [
        ["{X} löst Konflikte ruhig und fair und findet gemeinsam mit anderen gute Lösungen.",
         "Bei Streit bleibt {x} gelassen und hilft oft auch anderen, sich zu einigen."],
        ["{X} kann Konflikte meist friedlich und mit Worten lösen.",
         "Bei Streit sucht {x} in der Regel nach einer fairen Lösung."],
        ["{X} kann Konflikte mit etwas Unterstützung lösen.",
         "In Streitsituationen braucht {x} manchmal noch Hilfe, um ruhig zu bleiben."],
        ["{X} braucht bei Konflikten noch viel Unterstützung durch Erwachsene.",
         "Es fällt {D} noch schwer, Streit mit Worten zu lösen."]
      ]},
      { id: "teamarbeit", name: "Zusammenarbeit", stufen: [
        ["{X} arbeitet sehr gut mit anderen zusammen und bringt sich in Gruppen konstruktiv ein.",
         "In Partner- und Gruppenarbeit übernimmt {x} Verantwortung und geht auf die Ideen anderer ein."],
        ["{X} arbeitet gut mit anderen Kindern zusammen.",
         "In Gruppenarbeiten bringt {x} sich gut ein."],
        ["{X} arbeitet mit vertrauten Kindern gut zusammen, mit anderen fällt es {D} noch schwerer.",
         "In Gruppen setzt {x} sich manchmal noch zu wenig ein oder will zu sehr bestimmen."],
        ["Die Zusammenarbeit mit anderen fällt {D} noch schwer.",
         "{X} muss noch lernen, in Gruppen gemeinsam mit anderen zu arbeiten."]
      ]}
    ]
  },
  {
    gruppe: "Deutsch",
    bereiche: [
      { id: "lesen", name: "Lesen", stufen: [
        ["{X} liest flüssig und sinnbetont und versteht auch längere Texte sicher.",
         "{X} liest sehr gern, flüssig und mit guter Betonung."],
        ["{X} liest weitgehend flüssig und versteht das Gelesene gut.",
         "{X} liest altersgemäß sicher und kann Fragen zu Texten meist richtig beantworten."],
        ["{X} liest noch stockend. Einfache Texte versteht {x} aber.",
         "Beim Lesen längerer Texte braucht {x} noch Zeit und Unterstützung."],
        ["{X} hat beim Lesen noch große Schwierigkeiten.",
         "Das Lesen fällt {D} noch schwer. Regelmäßiges Üben zu Hause ist sehr wichtig."]
      ]},
      { id: "schreiben", name: "Texte schreiben", stufen: [
        ["{X} schreibt fantasievolle, gut gegliederte Texte mit treffenden Worten.",
         "{S} Texte sind ideenreich, verständlich und sprachlich gelungen."],
        ["{X} schreibt verständliche und gut gegliederte Texte.",
         "{X} kann eigene Ideen in Texten gut ausdrücken."],
        ["{X} schreibt kurze Texte, die noch nicht immer verständlich gegliedert sind.",
         "Beim Schreiben eigener Texte braucht {x} noch Hilfe bei Aufbau und Wortwahl."],
        ["Eigene Texte zu schreiben fällt {D} noch schwer.",
         "{X} braucht beim Schreiben von Texten noch viel Unterstützung."]
      ]},
      { id: "rechtschreibung", name: "Rechtschreibung", stufen: [
        ["{X} schreibt auch unbekannte Wörter fast immer richtig und wendet Rechtschreibregeln sicher an.",
         "{X} beherrscht die geübten Rechtschreibregeln sehr sicher."],
        ["{X} schreibt geübte Wörter meist richtig und kennt wichtige Rechtschreibregeln.",
         "In der Rechtschreibung arbeitet {x} überwiegend sicher."],
        ["{X} macht beim Schreiben noch häufiger Fehler, auch bei geübten Wörtern.",
         "Die Rechtschreibregeln wendet {x} noch nicht sicher an."],
        ["In der Rechtschreibung hat {x} noch große Schwierigkeiten.",
         "Die Rechtschreibung fällt {D} noch sehr schwer. Tägliches Üben würde {D} helfen."]
      ]},
      { id: "sprechen", name: "Sprechen und Zuhören", stufen: [
        ["{X} drückt sich mündlich sehr gewandt aus und hört anderen aufmerksam zu.",
         "{X} erzählt anschaulich und beteiligt sich sicher an Gesprächen."],
        ["{X} kann sich gut verständlich ausdrücken und hört anderen meist zu.",
         "In Gesprächen äußert {x} sich klar und passend."],
        ["{X} drückt sich noch nicht immer verständlich aus.",
         "Anderen zuzuhören fällt {D} manchmal noch schwer."],
        ["{X} spricht im Unterricht noch sehr wenig.",
         "Sich mündlich verständlich auszudrücken fällt {D} noch schwer."]
      ]}
    ]
  },
  {
    gruppe: "Mathematik",
    bereiche: [
      { id: "rechnen", name: "Zahlen und Rechnen", stufen: [
        ["{X} rechnet sicher und schnell und findet oft eigene, geschickte Rechenwege.",
         "{X} beherrscht die geübten Rechenarten sehr sicher."],
        ["{X} rechnet in der Regel sicher.",
         "Die geübten Rechenarten beherrscht {x} gut."],
        ["{X} rechnet mit Hilfsmitteln richtig, ohne sie macht {x} noch öfter Fehler.",
         "Beim Rechnen braucht {x} noch viel Zeit und macht manchmal Fehler."],
        ["Das Rechnen fällt {D} noch schwer.",
         "{X} braucht beim Rechnen noch viel Unterstützung und Anschauungsmaterial."]
      ]},
      { id: "sachaufgaben", name: "Sachaufgaben", stufen: [
        ["{X} löst auch schwierige Sachaufgaben selbstständig und erklärt die Lösungswege verständlich.",
         "{X} erkennt in Sachaufgaben schnell, worauf es ankommt."],
        ["{X} löst Sachaufgaben meist richtig.",
         "Sachaufgaben bearbeitet {x} in der Regel sicher."],
        ["Bei Sachaufgaben braucht {x} noch Hilfe, um die Rechnung zu finden.",
         "{X} löst einfache Sachaufgaben, bei längeren Aufgaben braucht {x} Unterstützung."],
        ["Sachaufgaben fallen {D} noch sehr schwer.",
         "{X} kann Sachaufgaben bisher nur mit viel Hilfe lösen."]
      ]},
      { id: "geometrie", name: "Raum und Form", stufen: [
        ["{X} hat ein sehr gutes räumliches Vorstellungsvermögen und zeichnet genau.",
         "In der Geometrie arbeitet {x} sehr sicher und sorgfältig."],
        ["{X} erkennt und benennt Formen sicher und zeichnet meist genau.",
         "In der Geometrie arbeitet {x} gut."],
        ["In der Geometrie arbeitet {x} noch nicht immer genau.",
         "Räumliche Aufgaben fallen {D} teilweise noch schwer."],
        ["Geometrische Aufgaben fallen {D} noch schwer.",
         "{X} braucht in der Geometrie noch viel Unterstützung."]
      ]}
    ]
  },
  {
    gruppe: "Sachunterricht",
    bereiche: [
      { id: "sachunterricht", name: "Wissen und Interesse", stufen: [
        ["{X} zeigt großes Interesse an den Themen des Sachunterrichts und verfügt über ein umfangreiches Wissen.",
         "Im Sachunterricht bringt {x} viel Vorwissen und kluge Fragen ein."],
        ["{X} arbeitet im Sachunterricht interessiert mit und kennt die wichtigsten Inhalte.",
         "Im Sachunterricht zeigt {x} gutes Wissen."],
        ["Im Sachunterricht zeigt {x} Interesse an einzelnen Themen.",
         "{X} hat die Inhalte des Sachunterrichts teilweise verstanden."],
        ["Im Sachunterricht zeigt {x} bisher wenig Interesse.",
         "Die Inhalte des Sachunterrichts kann {x} bisher kaum wiedergeben."]
      ]}
    ]
  }
];

// Abschluss-Sätze (optional, Stufe egal)
const ABSCHLUSS = [
  "Wir wünschen {D} weiterhin viel Freude beim Lernen!",
  "Weiter so!",
  "Mach weiter so, wir freuen uns auf das nächste Halbjahr mit {D}!",
  "Wir sind sicher, dass {x} mit etwas mehr Übung große Fortschritte machen wird."
];
