import Foundation
import NaturalLanguage
struct Item: Codable { let sector: String; let label: String }
struct Result: Codable { let sector: String; let label: String; let position: Double }
let anchors: [String:[String]] = [
"Handwerk & Technik":["Lebensmittel Küche Bäckerei Gastronomie","Handwerk Bau Reparaturen Materialien","Maschinen Elektrotechnik Mechanik","Robotik Automatisierung Software technische Systeme"],
"Architektur & Design":["Bau Architektur Städtebau","Raum Innenarchitektur Produktdesign","Industriedesign Konzept Gestaltung","Grafik Design digitale Medien Service Design"],
"Kunst & Kultur":["Malerei Zeichnung Illustration Grafik","Skulptur Installation Kunst Ausstellung Museum","Fotografie Film Regie Bühne","Musik Radio Journalismus Medien Kulturmanagement"],
"Bildung & Sprachen":["Sprachen Übersetzung Sprachunterricht","Schule Lehre Pädagogik","Hochschule Bildung Forschung"],
"Gesundheit":["Psychologie Psychoanalyse Therapie","Klinische Medizin Arzt Gesundheitswesen","Epidemiologie Prävention öffentliche Gesundheit"],
"Wissenschaft & Biotech":["Pflanzen Agronomie Landwirtschaft Pflanzenzüchtung","Biologie Biotechnologie Genetik Life Sciences","Chemie Fermentation Labor Forschung","Ingenieurwesen Physik technische Wissenschaft Datenanalyse"],
"Business & Investment":["Marketing Vertrieb Kommunikation Werbung","Geschäftsentwicklung Kooperation Netzwerk Strategie Unternehmensführung","Startup Gründung Innovation Venture Building","Investment Venture Capital Finanzierung Banken Versicherung"],
"Recht & Beratung":["Unternehmensberatung Strategie","Vertragsrecht Gesellschaftsrecht Immobilienrecht","Arbeitsrecht Anwalt Gericht Justiz","Diplomatie Sicherheit internationale Beziehungen"],
"Politik & Gesellschaft":["Ökonomie Ökonometrie Wirtschaftspolitik","Soziologie Gesellschaft Sozialforschung","Politikwissenschaft Regierung Politik internationale Beziehungen"],
"Sport & Leistungssport":["Profisport Fußball Spieler Mannschaft Wettkampf","Athletik Fitness Torwarttraining Technik","Trainerstab Fußballtraining Taktik Spielanalyse"],
"Weitere / offen":["Allgemeine Kontakte unbekannt"]
]
func cosine(_ x:[Double],_ y:[Double])->Double { var d=0.0,a=0.0,b=0.0;for (u,v) in zip(x,y){d+=u*v;a+=u*u;b+=v*v};return d / max(1e-12,sqrt(a*b)) }
let items=try JSONDecoder().decode([Item].self,from:FileHandle.standardInput.readDataToEndOfFile())
guard let embedding=NLEmbedding.sentenceEmbedding(for:.german) else { throw NSError(domain:"NLEmbedding unavailable",code:1) }
let vectors=anchors.mapValues{$0.compactMap{embedding.vector(for:$0)}}
let results=items.map { item -> Result in
 guard let list=vectors[item.sector],list.count>1,let v=embedding.vector(for:item.label) else {return Result(sector:item.sector,label:item.label,position:0.5)}
 let scores=list.map{cosine(v,$0)}
 let maxScore=scores.max() ?? 0
 let w=scores.map{exp(($0-maxScore)*16)}
 let p=w.enumerated().reduce(0.0){$0+Double($1.offset)*$1.element}/max(1e-12,w.reduce(0,+))/Double(w.count-1)
 return Result(sector:item.sector,label:item.label,position:0.06+0.88*p)
}
FileHandle.standardOutput.write(try JSONEncoder().encode(results))
