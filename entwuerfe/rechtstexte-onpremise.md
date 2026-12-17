# ENTWURF – nicht veröffentlicht – Freigabe nur durch den Betreiber

> Diese Datei liegt bewusst außerhalb von `src/` und wird nicht gebaut.
> Sie ist mit keiner Seite verbunden. Die Rechtstexte der Homepage kommen zur
> Bauzeit aus dem ControlPanel (`src/lib/fetchLegal.ts`); freigegebene
> Abschnitte gehören dorthin, nicht in den Quelltext der Homepage.
>
> Stil: wie der Ersatztext in `src/pages/datenschutz.astro` (nummerierte
> Abschnitte, Anrede „Sie“). Die Marketingseiten duzen („ihr/euch“); ob die
> Rechtstexte ebenfalls umgestellt werden, entscheidet der Betreiber.
>
> Kennzeichnung:
> - **[PRÜFEN: Anwalt/Betreiber]** – Rechtsgrundlage, Drittlandübermittlung
>   oder rechtliche Wertung; nicht ohne Prüfung übernehmen.
> - **[ENTWURF – Freigabe durch Betreiber]** – inhaltliche Festlegung des
>   Betreibers fehlt.
> - **[OFFEN]** – Frage, die vor einer Freigabe beantwortet sein muss.

---

## Teil A – Datenschutzerklärung: Ergänzung „LunaFamily On-Premise“

*Vorgeschlagen als zusätzlicher Abschnitt nach „5. Hosting und Datenübertragung“.*

### A.1 Geltungsbereich

Dieser Abschnitt gilt für die Version „LunaFamily On-Premise“, die Sie auf
einem eigenen Server (z. B. Heimserver, NAS oder gemieteter Server) betreiben.
Für die Cloud-Version gelten die übrigen Abschnitte dieser Erklärung.

### A.2 Was auf Ihrem Server bleibt

Alle Inhalte, die Sie und Ihre Familienmitglieder in LunaFamily On-Premise
anlegen – insbesondere Termine, Aufgaben, Kontakte, Dokumente, Finanzdaten,
Gesundheitsdaten, Schuldaten, Nachrichten, Benutzerkonten, Passwörter und
Sicherungen – werden ausschließlich auf Ihrem Server gespeichert und
verarbeitet. Wir haben darauf keinen Zugriff.

Für die Verarbeitung dieser Daten auf Ihrem Server sind Sie selbst
verantwortlich. **[PRÜFEN: Anwalt/Betreiber]** – Einordnung (Haushaltsausnahme
nach Art. 2 Abs. 2 lit. c DSGVO für private Haushalte; keine
Auftragsverarbeitung durch uns, da kein Zugriff) bestätigen lassen.

### A.3 Registrierung und Aktivierung bei der Einrichtung

Bei der Einrichtung fragt der Einrichtungsassistent auf Ihrem Server nach
Ihrer E-Mail-Adresse, sendet Ihnen einen Bestätigungscode und legt Ihr
Kundenkonto bei uns an. Dabei verarbeiten wir:

- E-Mail-Adresse der Kontoinhaberin bzw. des Kontoinhabers,
- Vor- und Nachname, bei Angabe auch den Namen eines Unternehmens,
- die gewählte Sprache (für E-Mails und Rechtstexte),
- Nachweise der erteilten Zustimmungen (z. B. Zeitpunkt, Fassung des Textes),
- technische Kennungen der Installation (siehe A.4).

Rechtsgrundlage: Vertragsanbahnung und -erfüllung (Art. 6 Abs. 1 lit. b
DSGVO). **[PRÜFEN: Anwalt/Betreiber]**

Die Liste entspricht dem Stand des Einrichtungsassistenten vom 2026-12-17
(Registrierung: E-Mail, Code, Vor- und Nachname, Unternehmen, Sprache,
Zustimmungen). Die Registrierung erfolgt nur noch im Assistenten, nicht
vorab auf der Website (Betreiber 2026-12-17). Vor Freigabe erneut gegen den
Code abgleichen.

### A.3a Abrechnung, Abonnement und Zahlung

Für ein kostenpflichtiges Paket verarbeiten wir die Angaben, die wir für
Vertrag und Abrechnung brauchen:

- Name, E-Mail-Adresse und Rechnungsadresse,
- gebuchtes Paket, Laufzeit, Kündigungen und Zahlungsstatus,
- Rechnungen und Gutschriften.

Ihre Zahlungsdaten (z. B. Kartennummer, IBAN, PayPal-Konto) geben Sie
direkt beim jeweiligen Zahlungsdienstleister ein. Wir erhalten von ihm nur
eine Kennung des Zahlungsmittels bzw. Mandats und den Status der Zahlung.
Zahlungsdienstleister: **[PRÜFEN: Betreiber]** Stripe, PayPal, GoCardless –
jeweils mit Sitz/Datenverarbeitung, Rolle (eigene Verantwortung oder
Auftragsverarbeitung) und Link zur Datenschutzerklärung ergänzen.

Diese Daten speichern wir auf unseren Servern in der EU **[PRÜFEN:
Betreiber – Standort(e) und Hoster nennen]**, nicht auf Ihrem Server. Ein
Teil davon (Kundennummer, Paket, Laufzeit, Zahlungsstatus) steht zusätzlich
in der signierten Lizenzdatei, die auf Ihrem Server liegt (siehe A.4).

Rechtsgrundlage: Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO) und
gesetzliche Aufbewahrungspflichten für Rechnungen und Buchungsbelege
(Art. 6 Abs. 1 lit. c DSGVO i. V. m. § 147 AO, § 257 HGB). Eine
Einwilligung ist dafür nicht erforderlich. Speicherdauer: für die Dauer des
Vertrags, danach bis zum Ende der gesetzlichen Aufbewahrungsfristen
**[PRÜFEN: Anwalt/Steuerberater – aktuelle Fristen für Rechnungen und
Buchungsbelege]**.

Im Einrichtungsassistenten steht dazu statt einer Einwilligung ein Hinweis:
„Deine Familiendaten bleiben auf deinem eigenen Server. Konto-, Abo- und
Abrechnungsdaten speichern wir in der EU. Details findest du in der
Datenschutzerklärung.“ (Betreiber 2026-12-17)

### A.4 Tägliche Lizenzprüfung

Ihr Server meldet sich einmal am Tag bei unserem Lizenzserver, um die Lizenz
zu bestätigen. Übertragen werden ausschließlich technische Angaben, keine
Inhalte Ihrer Familie:

- Kennung der Installation (Instanzkennung) und Lizenzkennung,
- die bei der Aktivierung von uns ausgestellte, signierte Lizenzdatei. Sie
  enthält die Vertragsdaten, die wir selbst ausgestellt haben (u. a.
  Kundennummer, gebuchtes Paket, freigeschaltete Module, Laufzeit,
  Zahlungsstatus und – soweit hinterlegt – Kundenname und Abrechnungsangaben),
- ein Geräte-Fingerabdruck in Form eines Hashwerts (SHA-256), berechnet aus
  Merkmalen des Servers; die Merkmale selbst werden nicht übertragen,
- die installierte Programmversion und der Startzeitpunkt dieser Version,
- die Anzahl der aktiven Benutzerkonten (nur die Zahl),
- die Funktionen, die Ihre Installation unterstützt (z. B. Einladungen),
- ggf. ein Hinweis, dass Programmdateien verändert wurden, mit den Namen der
  betroffenen Programmdateien (Manipulationsschutz),
- bei der neueren Prüfung („Lizenz v1“) stattdessen: Instanzkennung, ein
  Zähler, ein von uns ausgestelltes Kettenzeichen, eine kryptografische
  Signatur Ihres Servers auf eine einmalige Prüfaufgabe sowie die
  öffentlichen Schlüssel der Installation.

Technisch bedingt erhalten wir dabei die IP-Adresse, von der Ihr Server die
Verbindung aufbaut. Der Lizenzserver selbst speichert sie bei der normalen
Prüfung nicht; nur bei Auffälligkeiten (z. B. Verdacht auf Manipulation,
Erneuerung nach Ablauf) wird sie im Sicherheitsprotokoll vermerkt. Die
Zugriffsprotokolle unseres Webservers enthalten IP-Adressen und werden nach
etwa 15 Tagen gelöscht. **[OFFEN]** Ein zweites Zugriffsprotokoll (Webserver im
Frontend-Container) ist derzeit nur in der Größe begrenzt (3 × 10 MB), ohne
feste Frist — Frist festlegen und hier eintragen (Stand Befund 2026-12-10).
**[OFFEN]** Speicherdauer der Sicherheitsprotokoll-Einträge.

Zweck: Prüfung der Lizenz, Missbrauchs- und Manipulationsschutz, Anzeige des
Softwarestands. Ist Ihr Server nicht erreichbar, läuft er 7 Tage unverändert
weiter und danach im kostenlosen Umfang; Ihre Daten bleiben lesbar und
exportierbar.

Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung) und – für den
Manipulationsschutz – Art. 6 Abs. 1 lit. f DSGVO. **[PRÜFEN: Anwalt/Betreiber]**

Gespeichert wird je Installation nur der jeweils letzte Stand (Zeitpunkt,
Programmversion, Nutzerzahl, Update-Status, ggf. gemeldete veränderte
Programmdateien), ohne Verlauf. **[OFFEN]** Diese Angaben bleiben derzeit so
lange wie das Kundenkonto; Frist festlegen.

**[HINWEIS]** Die ältere Prüfung schickte die Lizenzdatei (ggf. mit
Kundenname und Abrechnungsangaben) täglich mit; sie wurde laut Befund des
Anbieters nie gespeichert oder protokolliert. Ab dem nächsten Release ist die
neuere Prüfung („Lizenz v1“) Standard und sendet die Lizenzdatei nur noch
einmalig beim Übergang. Den Abschnitt zur älteren Prüfung nach dem Release
streichen oder als Ausnahme kennzeichnen.

### A.5 Abruf des Installers über get.lunafamily.eu (geplant)

Der Installer und die zugehörigen Dateien werden über `get.lunafamily.eu`
angeboten, das auf die Veröffentlichungen unseres öffentlichen Repositorys bei
GitHub weiterleitet. Geplant ist, dabei je Pfad und Tag nur die Anzahl der
Abrufe zu zählen. IP-Adressen werden dafür nicht gespeichert.

**[OFFEN]** Umsetzung noch nicht fertig. Vor Freigabe bestätigen: keine
IP-Speicherung, auch nicht in Zugriffsprotokollen des Webservers; sonst
Speicherdauer nennen. Rechtsgrundlage Art. 6 Abs. 1 lit. f DSGVO
(Reichweitenmessung ohne Personenbezug). **[PRÜFEN: Anwalt/Betreiber]**

### A.6 Updates und Signaturprüfung

Ihr Server prüft regelmäßig, ob neue Versionen vorliegen, und lädt sie bei
Bedarf. Vor jeder Installation prüft er die Signatur. Dabei baut Ihr Server
Verbindungen auf zu:

- **GitHub** (Releases, Installer-Dateien, Prüfprogramm cosign) und der
  **GitHub Container Registry** (`ghcr.io`, Programmpakete von LunaFamily) –
  Anbieter GitHub, Inc. bzw. Microsoft, USA,
- **Docker Hub** (Begleitprogramme wie Datenbank, Zwischenspeicher,
  Virenscanner, Webserver) – Anbieter Docker, Inc., USA,
- **Sigstore** (Transparenzlog Rekor, Zertifizierungsstelle Fulcio, TUF-
  Vertrauenswurzel) zur Prüfung der Signaturen – betrieben von der Open Source
  Security Foundation (OpenSSF) / Linux Foundation, USA.

Diese Anbieter erhalten dabei die IP-Adresse Ihres Servers sowie übliche
technische Verbindungsdaten (Zeitpunkt, abgerufene Datei). Inhalte Ihrer
Familie werden nicht übertragen. Wir erhalten von diesen Abrufen keine Daten.

**[PRÜFEN: Anwalt/Betreiber]** Rechtsgrundlage, Rolle (eigene
Verantwortlichkeit der Anbieter? Verarbeitung durch uns veranlasst?) und
Drittlandübermittlung in die USA (EU-US Data Privacy Framework,
Zertifizierung der jeweiligen Anbieter prüfen; Sigstore/OpenSSF gesondert).

### A.7 Virensignaturen

Der mitgelieferte Virenscanner (ClamAV) lädt mehrmals pro Stunde aktuelle
Virensignaturen von `database.clamav.net`. Der Dienst wird von Cisco Talos
(Cisco Systems, Inc., USA) über ein Content-Delivery-Netz betrieben. Dabei
wird die IP-Adresse Ihres Servers übertragen; Ihre Dateien verlassen den
Server nicht.

**[PRÜFEN: Anwalt/Betreiber]** Rechtsgrundlage und Drittlandübermittlung
(USA; CDN-Anbieter ermitteln).

### A.8 Weitere Verbindungen, die Sie selbst einrichten

Die folgenden Verbindungen entstehen nur, wenn Sie sie bei der Installation
oder in den Einstellungen selbst einrichten. Für diese Verarbeitung sind Sie
selbst verantwortlich; wir erhalten keine Daten.

- **E-Mail-Versand** über einen von Ihnen eingetragenen Mailserver
  (z. B. Ihres E-Mail-Anbieters).
- **Zertifikat für eine eigene Domain** über Let's Encrypt (Internet Security
  Research Group, USA), wenn Sie bei der Installation eine Domain angeben.
- **Einrichtung von Docker** über `get.docker.com`, falls Docker fehlt und
  Sie der Einrichtung zustimmen.
- **Eigene KI**, Kalender- und Kontaktabgleich oder Messenger-Anbindungen,
  sofern Sie diese konfigurieren.

**[OFFEN]** Anmeldung mit Microsoft/Google: Laut Installer läuft die
Rückmeldung über eine Weiterleitungsadresse unter `app.lunafamily.eu`. Klären,
welche Daten dabei über unsere Server laufen, und ggf. als eigenen Punkt mit
Rechtsgrundlage aufnehmen. **[PRÜFEN: Anwalt/Betreiber]**

### A.9 Kontakt mit dem Support

Wenn Sie uns unter support@lunafamily.eu schreiben, verarbeiten wir Ihre
E-Mail-Adresse und den Inhalt Ihrer Nachricht, um Ihre Anfrage zu
beantworten. Bitte senden Sie keine Passwörter, Schlüssel oder Inhalte Ihrer
Familie mit.

Rechtsgrundlage: Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO.
**[PRÜFEN: Anwalt/Betreiber]** **[OFFEN]** Speicherdauer von Support-Anfragen.

---

## Teil B – AGB / Lizenzbedingungen: Ergänzung „LunaFamily On-Premise“

*Alle Punkte sind Stichworte für eine spätere Ausformulierung. Keine Preise,
keine Haftungsgrenzen, keine rechtlichen Schlussfolgerungen.*

### B.1 Lizenzumfang – [ENTWURF – Freigabe durch Betreiber]

- Nutzung nur in privaten Haushalten (so auf der Homepage beschrieben).
- Eine Lizenz gilt für eine Installation; Umzug auf einen anderen Server ist
  möglich, der alte Server fällt dann auf den kostenlosen Umfang zurück.
- Freigeschaltete Module und Anzahl der Benutzer richten sich nach dem
  gebuchten Paket (Pakete und Preise kommen aus dem ControlPanel).
- Kostenloser Umfang: welche Module dauerhaft frei sind.
- **[OFFEN]** Definition „privater Haushalt“ (Familie, Wohngemeinschaft,
  mehrere Haushalte auf einem Server?). Folgen gewerblicher Nutzung.
- **[OFFEN]** Rechte an der Software (Nutzungsrecht, keine Weitergabe,
  Verbot von Umgehung der Lizenzprüfung) – Formulierung durch Anwalt.

### B.2 Verantwortung für den eigenen Server – [ENTWURF – Freigabe durch Betreiber]

- Betrieb, Hardware, Strom, Netzanbindung und Absicherung des Servers liegen
  beim Kunden.
- Sicherungen: LunaFamily legt verschlüsselte Sicherungen an; Aufbewahrung
  von `backend.env`, Schlüsseln und Wiederherstellungscode außerhalb des
  Servers liegt beim Kunden. Ohne diese können auch wir keine Sicherung öffnen.
- Verschlüsselung der Verbindung: Betrieb ohne TLS (`--plain-http`) nur hinter
  eigenem TLS-Terminator.
- Kunde ist für die Daten auf seinem Server selbst verantwortlich (vgl. A.2).
- **[OFFEN]** Mindestanforderungen an den Server (Betriebssystem, 64 Bit,
  4 GB RAM, Internetzugang) als Vertragsbestandteil oder nur als Empfehlung?

### B.3 Updates – [ENTWURF – Freigabe durch Betreiber]

- Updates werden signiert über das öffentliche Repository bereitgestellt.
- Kunde wählt in Einstellungen → System-Update „nur benachrichtigen“
  (Vorgabe) oder automatische Updates im Zeitfenster.
- Vor jedem Update: Signaturprüfung und Sicherung.
- **[OFFEN]** Wie lange werden ältere Versionen unterstützt bzw. mit
  Sicherheitsupdates versorgt? Pflicht des Kunden, Sicherheitsupdates
  einzuspielen? (Bezug Cyber Resilience Act – **[PRÜFEN: Anwalt/Betreiber]**)
- **[OFFEN]** Folgen, wenn der Kunde Updates dauerhaft nicht einspielt.

### B.4 Support – [ENTWURF – Freigabe durch Betreiber]

- Supportweg: E-Mail an support@lunafamily.eu.
- **[OFFEN]** Umfang (nur Installation und Programmfehler, keine
  Server-Administration?), Reaktionszeiten, Sprache, Kosten je Paket.
- Hinweis: Keine Passwörter, Schlüssel oder Familieninhalte an den Support.
- Kein Fernzugriff auf den Kundenserver durch den Anbieter. **[OFFEN]** Gilt
  das ausnahmslos (Fern-Reset ist laut Betreiber bis zur anwaltlichen Prüfung
  ausgeschaltet)?

### B.5 Laufzeit, Kündigung, Ablauf der Lizenz – [ENTWURF – Freigabe durch Betreiber]

- Kündigung zum Ende der Laufzeit (Regel wie in der Cloud?).
- Ohne Verbindung zum Lizenzserver: 7 Tage unveränderter Betrieb, danach
  kostenloser Umfang; Daten bleiben lesbar und exportierbar.
- Nach Ende oder Ablauf der Lizenz: Rückfall auf den kostenlosen Umfang.
  **[OFFEN]** Das Backend kennt auch die Betriebsart „gesperrt, nur Export“.
  Welche gilt für welche Fälle (Zahlungsverzug, Kündigung, Kontolöschung,
  Manipulation)?
- Löschung des Kundenkontos beim Anbieter: **[OFFEN]** Folgen für die
  Installation; Löschung der Daten auf dem Kundenserver liegt beim Kunden.
- **[OFFEN]** Widerrufsrecht für Verbraucher bei Online-Abschluss im
  Einrichtungsassistenten (Belehrung, Muster-Widerrufsformular, Beginn der
  Leistung vor Ablauf der Frist). **[PRÜFEN: Anwalt/Betreiber]**

### B.6 Haftung und Gewährleistung – [ENTWURF – Freigabe durch Betreiber]

- **[OFFEN]** Keine Festlegung in diesem Entwurf. Haftung, Gewährleistung
  für digitale Produkte (§§ 327 ff. BGB) und Aktualisierungspflicht
  (§ 327f BGB) vollständig durch Anwalt formulieren lassen.
  **[PRÜFEN: Anwalt/Betreiber]**

---

## Offene Fragen (Sammelliste)

1. Haushaltsausnahme / Rolle des Anbieters bei On-Premise (A.2).
2. Genaue Registrierungsdaten im Einrichtungsassistenten (A.3) – Stand 2026-12-17 eingetragen, vor Freigabe gegen den Code prüfen.
2a. Zahlungsdienstleister, Serverstandort und Aufbewahrungsfristen (A.3a).
3. IP-Protokollierung und Speicherdauer beim Lizenzserver (A.4).
4. Lizenzdatei mit Kundenname/Abrechnungsdaten im täglichen Heartbeat vs.
   Aussage „nur technische Kennungen“ (A.4).
5. Download-Zählung ohne IP: Umsetzung und Webserver-Logs (A.5).
6. Drittlandübermittlung USA: GitHub/GHCR, Docker Hub, Sigstore, ClamAV/Cisco,
   Let's Encrypt (A.6–A.8).
7. OAuth-Weiterleitung über `app.lunafamily.eu` (A.8).
8. Speicherdauer Support-Anfragen (A.9).
9. Definition „privater Haushalt“ und Nutzungsrechte (B.1).
10. Supportumfang und -zeiten (B.4).
11. Rückfall vs. Sperre nach Lizenzende (B.5).
12. Widerrufsrecht beim Abschluss im Assistenten (B.5).
13. Haftung, Gewährleistung, Aktualisierungspflicht, CRA (B.3, B.6).
14. Anrede „Sie“ oder „ihr“ in den Rechtstexten.
