// GTA 6 Wissensbasis.
// Jeder Eintrag hat:
//   confidence: "belegt"    = mehrere Quellen stimmen überein
//               "teilweise" = Quellen stimmen im Kern überein, Details weichen ab
//               "unklar"    = Quellen widersprechen sich oder sind nicht verifiziert
//   spoiler:    true, wenn der Eintrag Story-Inhalte oder Enden verrät
//   sources:    Links, auf die sich der Eintrag stützt
//   checked:    Datum der Recherche
// Stand: Recherche vom 2026-11-29, Quellen überwiegend aus November 2026.
// Die Quellen sind Fan- und Guide-Seiten, keine offiziellen Angaben von Rockstar.
window.GUIDE = {
  checked: "2026-11-29",
  categories: [
    { id: "endings", label: "Enden" },
    { id: "secrets", label: "Geheime Missionen" },
    { id: "pacifist", label: "Ohne Töten" },
    { id: "cheats", label: "Cheats" },
    { id: "tips", label: "Tipps" }
  ],
  entries: [
    {
      id: "ending-best-route",
      category: "endings",
      title: "Route zum besten Ende",
      summary: "Was man für das beste Ende braucht, laut mehreren Guides.",
      details:
        "- Criminal Profile von Jason UND Lucia auf Professional bringen.\n" +
        "- Beziehung auf die höchste Stufe bringen (Hot Together, 4/4).\n" +
        "- Vor Protective Custody 2.000.000 $ in die BuckMe Family Savings einzahlen.\n" +
        "- Beim Finale Méndez erschießen, wenn die Option erscheint, dann Swim For It und auf der Brücke Exit wählen.\n" +
        "Achtung: Ein Profil Violent oder schlechter kann laut einer Quelle zu einem fehlgeschlagenen Sprung führen.",
      tags: ["bestes ende", "profil", "familie", "finale"],
      confidence: "teilweise",
      spoiler: true,
      sources: [
        { title: "Overgear: Endings Guide", url: "https://overgear.com/guides/gta-6/endings/" },
        { title: "MMOEXP: Endings Guide", url: "https://www.mmoexp.com/News/gta-6-endings-guide-best-ending-all-known-outcomes-and-secret-choices.html" },
        { title: "Insider Gaming: Best Ending", url: "https://insider-gaming.com/all-gta-6-endings-explained-how-to-get-best-ending/" },
        { title: "Metaforge: Endings", url: "https://metaforge.app/gta-6/gta-6-endings-how-to-get-every-ending" }
      ]
    },
    {
      id: "ending-count",
      category: "endings",
      title: "Wie viele Enden gibt es?",
      summary: "Die Anzahl ist nicht offiziell bestätigt.",
      details:
        "Rockstar sagt, es gibt 'deutlich mehr als zwei' Enden, nennt aber keine Zahl. Guides nennen 8, 9, 20 oder eine kürzere Liste. Mehrere Enden wurden in Videos gezeigt.",
      tags: ["enden", "anzahl"],
      confidence: "unklar",
      spoiler: true,
      sources: [
        { title: "Powerpyx: All Endings Guide", url: "https://www.powerpyx.com/gta-6-all-endings-guide/" },
        { title: "GTABase: Endings Explained", url: "https://www.gtabase.com/gta-6/articles/gta-6-endings-explained" },
        { title: "Gamertag Mythras: Endings", url: "https://gamertagmythras.com/blog/gta-6/gta-6-endings-explained" }
      ]
    },
    {
      id: "ending-what-decides",
      category: "endings",
      title: "Was entscheidet das Ende?",
      summary: "Vier Systeme laut Rockstar, Gewichtung unbekannt.",
      details:
        "Laut Rockstar entscheiden Story-Entscheidungen, die Beziehung zwischen Jason und Lucia, das Criminal Profile und das Geld in den Family Savings. Die letzten Entscheidungen sind Shoot oder Take the Deal, danach Swim for It oder No Surrender. Der Roadblock Death ignoriert die Werte komplett.",
      tags: ["enden", "entscheidungen", "profil"],
      confidence: "belegt",
      spoiler: true,
      sources: [
        { title: "GTA6 Track: Multiple Endings", url: "https://www.gta6track.com/news/gta-6-multiple-endings-what-decides-your-ending" },
        { title: "Ofzen and Computing: Endings", url: "https://www.ofzenandcomputing.com/gta-6-endings-explained-does-gta-6-have-multiple-endings/" }
      ]
    },
    {
      id: "profile-lowering",
      category: "endings",
      title: "Criminal Profile senken",
      summary: "Wie man ein schlechtes Profil wieder verbessert. Quellen widersprechen sich.",
      details:
        "Vice: Illegal Operations wiederholen und die Boni 'Non-Lethal' und 'Clean Getaway' holen.\n" +
        "RetroBroker: Einzelne Story-Missionen lassen sich nicht aus einem Menü wiederholen, und 'Irredeemable' ist auf diesem Spielstand dauerhaft.\n" +
        "Ein Spieler auf X: Rote Fadenkreuz-Tötungen vermeiden.\n" +
        "Ob ein Profil später noch reparierbar ist, ist also ungeklärt.",
      tags: ["profil", "reparieren"],
      confidence: "unklar",
      spoiler: false,
      sources: [
        { title: "Vice: Lower Criminal Profile", url: "https://www.vice.com/en/article/gta-6-how-to-lower-criminal-profile/" },
        { title: "RetroBroker: Best Ending Guide", url: "https://retrobroker.com/en-US/us/blog/gta-6-best-ending-guide" },
        { title: "Jeremy auf X", url: "https://x.com/ManaByte/status/2124540099643806011" }
      ]
    },
    {
      id: "pacifist-options",
      category: "pacifist",
      title: "Nicht-tödliche Kampfoptionen",
      summary: "Gegner ausschalten, ohne sie zu töten.",
      details:
        "- Schüsse auf Arme oder Beine (im Combat Focus markiert), um Gegner außer Gefecht zu setzen.\n" +
        "- Unterdrückungsfeuer, Entwaffnung (laut Rockstar-Aussage von Rob Nelson).\n" +
        "- Knockouts im Nahkampf.\n" +
        "- Reifen von Verfolgern schießen, um sie ohne Tote zu stoppen.\n" +
        "- Gegner ergeben lassen (Surrender).\n" +
        "Non-lethale Takedowns können das Criminal Profile beeinflussen.",
      tags: ["ohne töten", "kampf", "knockout", "takedown"],
      confidence: "belegt",
      spoiler: false,
      sources: [
        { title: "VicePulse: Non-Lethal Options", url: "https://vicepulse.net/rumors/gta-6-non-lethal-options/" },
        { title: "GameRant: Non-Lethal Gameplay", url: "https://gamerant.com/gta-6-non-lethal-gameplay/" },
        { title: "AllGTAWorld: Non-Lethal Takedowns", url: "https://allgtaworld.com/guides/gta-6-non-lethal-takedowns" },
        { title: "GTADB: Non-Lethal", url: "https://gtadb.io/gta-6/guides/non-lethal" }
      ]
    },
    {
      id: "pacifist-full-run",
      category: "pacifist",
      title: "Komplett ohne Töten durchspielen?",
      summary: "Nicht bestätigt. Quellen sind uneinig.",
      details:
        "Rockstar hat einen vollständigen Durchlauf ohne Tötungen nicht versprochen. Rob Nelson sagte, manche Raubüberfälle lassen sich komplett per Stealth abschließen. Eine Quelle behauptet, es sei unmöglich, die Story ohne Tote zu beenden. Andere sagen, die Belege reichen dafür nicht. Ob es klappt, ist unklar.",
      tags: ["ohne töten", "pazifist", "story"],
      confidence: "unklar",
      spoiler: false,
      sources: [
        { title: "GTA Vibes: Pacifist Run", url: "https://www.gtavibes.com/guides/gta-6-pacifist-run-without-killing" },
        { title: "TheClick: Non-Lethal Combat", url: "https://www.theclick.gg/gta-6-non-lethal-combat/" },
        { title: "GTA6-Japan: Pacifist Run", url: "https://gta6-japan.com/en/guides/pacifist-run-story-mode/" }
      ]
    },
    {
      id: "secret-skunk-ape",
      category: "secrets",
      title: "Skunk Ape (Kirks Questline)",
      summary: "Paranormale Nebenmission. Flyer im Rusty Anchor in Key Lento.",
      details:
        "Ein Flyer hängt am Schwarzen Brett im Rusty Anchor in Key Lento. Die Skunk-Ape-Sichtungen liegen in Grassrivers und Pelican Valley. Kirks Truck steht laut GameSpot an der Straße in Grassrivers.",
      tags: ["geheim", "nebenmission", "paranormal", "kirk"],
      confidence: "teilweise",
      spoiler: false,
      sources: [
        { title: "Red Bull: Hidden Side Missions", url: "https://www.redbull.com/int-en/gta-6-best-side-missions" },
        { title: "VGC: Paranormal Missions", url: "https://www.videogameschronicle.com/guide/all-paranormal-and-creepy-missions-in-gta-6/" },
        { title: "GameSpot: Missable Missions", url: "https://www.gamespot.com/articles/all-missable-missions-in-gta-6-and-how-to-start-them/" }
      ]
    },
    {
      id: "secret-papa-audacity",
      category: "secrets",
      title: "Papa Audacity (Stuntman)",
      summary: "Flyer am Wohnungs-Schwarzbrett in Kapitel 3.",
      details:
        "Das Flyer hängt in Kapitel 3 am Schwarzen Brett im Apartment. Die Stuntshow liegt am Südende von Ocean Beach, nahe Catalan Bay.",
      tags: ["geheim", "nebenmission", "stunt"],
      confidence: "belegt",
      spoiler: false,
      sources: [
        { title: "GameSpot: Missable Missions", url: "https://www.gamespot.com/articles/all-missable-missions-in-gta-6-and-how-to-start-them/" },
        { title: "Red Bull: Hidden Side Missions", url: "https://www.redbull.com/int-en/gta-6-best-side-missions" }
      ]
    },
    {
      id: "secret-strawberry-farm",
      category: "secrets",
      title: "Kyle McKittricks Erdbeerfarm",
      summary: "Nördlich des Starlet Motel, Region Gellhorn, Kapitel 2.",
      details: "Der Flyer erscheint in Kapitel 2. Die Farm liegt nördlich des Starlet Motel in der Region Gellhorn.",
      tags: ["geheim", "nebenmission", "farm"],
      confidence: "teilweise",
      spoiler: false,
      sources: [
        { title: "Red Bull: Hidden Side Missions", url: "https://www.redbull.com/int-en/gta-6-best-side-missions" }
      ]
    },
    {
      id: "secret-ufo",
      category: "secrets",
      title: "UFO-Questline",
      summary: "Startet nachts an der Straße beim Starlet Motel.",
      details:
        "Die Questline beginnt gegen 2 Uhr nachts an der Straße nahe dem Starlet Motel in Kapitel 2. Das Alien-Labor soll unter dem Southpoint Airfield liegen. Der Zugang läuft über eine dreistufige UFO-Kette.",
      tags: ["geheim", "ufo", "aliens"],
      confidence: "teilweise",
      spoiler: false,
      sources: [
        { title: "BGR: Missable Side Quests", url: "https://www.bgr.com/2327465/gta-6-missable-side-quests-explained/" },
        { title: "Every Easter Egg: Secret Missions", url: "https://everyeasteregg.com/guides/secret-missions" }
      ]
    },
    {
      id: "secret-freddie-bunker",
      category: "secrets",
      title: "Freddies Bunker-Herausforderung",
      summary: "Startet nördlich des Lake Leonida. Bunker muss gefunden werden.",
      details:
        "Die Herausforderung beginnt auf Freddies Gelände nördlich des Lake Leonida. Der Bunker muss gefunden werden, bevor sich die Mission 'Retest Freddie's Defenses' freischalten lässt.",
      tags: ["geheim", "freddie", "bunker"],
      confidence: "teilweise",
      spoiler: false,
      sources: [
        { title: "ShowGamer: Alle Nebenmissionen", url: "https://showgamer.com/en/guides/8169-gta-6-vse-pobochnye-zadaniya-polnyy-spisok-nagrady-i-propuskaemye-missii" }
      ]
    },
    {
      id: "secret-merle-toilet",
      category: "secrets",
      title: "Merles Toiletten-Mission",
      summary: "Startet über einen QR-Code in einer Herrentoilette.",
      details: "Der QR-Code liegt in einer Herrentoilette. Die Mission endet in einer Kläranlage.",
      tags: ["geheim", "merle", "toilette"],
      confidence: "teilweise",
      spoiler: false,
      sources: [
        { title: "Every Easter Egg: Secret Missions", url: "https://everyeasteregg.com/guides/secret-missions" }
      ]
    },
    {
      id: "cheats-overview",
      category: "cheats",
      title: "Cheats: Überblick",
      summary: "61 Cheats, freigeschaltet über die Story und Herausforderungen. Codes nicht verifiziert.",
      details:
        "Es gibt laut Guides 61 Cheats. Die Codes werden über Controller-Tasten eingegeben (D-Pad). Viele Guides sagen, Cheats seien erst nach dem Abschluss der Story nutzbar, und einige brauchen zusätzliche Bedingungen. Eine Quelle warnt, dass Cheats das beste Ende ausschalten. Die Quellen widersprechen sich bei einzelnen Codes, und manche stehen noch auf 'TBC'. Deshalb nenne ich hier keine Codes.",
      tags: ["cheats", "codes"],
      confidence: "unklar",
      spoiler: false,
      sources: [
        { title: "Dexerto: Cheat Codes", url: "https://www.dexerto.com/wikis/gta-6/cheat-codes/" },
        { title: "Mobalytics: Cheat Codes", url: "https://mobalytics.gg/gamebase/guides/grand-theft-auto-6-cheat-codes" },
        { title: "Gamer Tweak: Cheat Codes", url: "https://gamertweak.com/cheat-codes-gta-6/" }
      ]
    },
    {
      id: "cheats-money",
      category: "cheats",
      title: "Geld-Cheat (250.000 $)",
      summary: "Freischaltung nach der Story. D-Pad-Eingabe.",
      details:
        "Der 250.000-$-Cheat wird nach Abschluss der Story freigeschaltet. Die Quellen stimmen bei der D-Pad-Sequenz überein. Eine Quelle sagt, die Kombination lasse sich nach dem Freischalten wiederholt eingeben. Vorher die Warnung aus dem Cheat-Überblick beachten.",
      tags: ["cheats", "geld"],
      confidence: "teilweise",
      spoiler: false,
      sources: [
        { title: "Dexerto: Cheat Codes", url: "https://www.dexerto.com/wikis/gta-6/cheat-codes/" },
        { title: "Gamer Tweak: Cheat Codes", url: "https://gamertweak.com/cheat-codes-gta-6/" }
      ]
    },
    {
      id: "tips-bank-cash",
      category: "tips",
      title: "Geld früh sichern",
      summary: "Bargeld geht beim Tod verloren. ATMs nutzen.",
      details:
        "Mehrere Guides raten, Bargeld früh einzuzahlen, weil man es beim Tod verliert. Die BuckMe-App zeigt nahe ATMs. Wer in Kapitel 1 knapp bei Kasse ist, sollte nur sinnvoll ausgeben, etwa für Waffen und Auto-Mods.",
      tags: ["geld", "anfang", "tipps"],
      confidence: "teilweise",
      spoiler: false,
      sources: [
        { title: "VGC: Beginner's Guide", url: "https://www.videogameschronicle.com/guide/gta-6-beginners-guide-6-tips-you-need-to-know-before-starting-gta-6/" },
        { title: "Games.gg: Money Guide", url: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-money-guide-best-ways-to-make-money-early/" },
        { title: "GTABase: Money Guide", url: "https://www.gtabase.com/articles/gta-6/how-to-make-money-in-gta-6-full-money-making-guide" }
      ]
    },
    {
      id: "tips-early-money",
      category: "tips",
      title: "Frühes Geld verdienen",
      summary: "Raubüberfälle, Tauchen nach Schätzen, Autos verkaufen.",
      details:
        "Vorgeschlagen werden Ladenraubüberfälle (auf zusätzliche Sicherheit achten), Tauchen nach Unterwasserschätzen, das Verkaufen von Autos. Vor großen Überfällen den Fluchtweg planen und Autos auf Alarme und Tracker prüfen.",
      tags: ["geld", "raub", "tipps"],
      confidence: "teilweise",
      spoiler: false,
      sources: [
        { title: "Games.gg: Money Guide", url: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-money-guide-best-ways-to-make-money-early/" },
        { title: "Gamer Blurb: 17 Tips", url: "https://gamerblurb.com/articles/gta-6-tips-and-tricks-17-things-you-should-know" }
      ]
    }
  ]
};
