export default function Home() {
  return (
    <main className="wrap">
      {/* MASTHEAD */}
      <header className="masthead">
        <div className="masthead-row">
          <span>Qualifikationsphase &middot; Geschichte</span>
          <span>Erklärvideo-Projekt</span>
          <span>1914 &mdash; 1918</span>
        </div>
        <h1 className="masthead-title reveal">
          Nur hinein&shy;geschlittert<span style={{ color: 'var(--accent)' }}>?</span>
        </h1>
        <p className="masthead-subtitle reveal reveal-delay-1">
          Deutschland und der Erste Weltkrieg
        </p>
        <div className="masthead-meta">
          <span>Mark &middot; Danush &middot; Till &middot; Simon &middot; Kian</span>
          <span>Thesenpapier zum Projekt</span>
        </div>
      </header>

      {/* LEITFRAGE */}
      <section className="leitfrage reveal reveal-delay-2">
        <div className="leitfrage-label">Leitfrage</div>
        <p className="leitfrage-text">
          Ist Deutschland bewusst in den Ersten Weltkrieg eingetreten&nbsp;&mdash;
          oder nur <em>hineingeschlittert</em>?
        </p>
      </section>

      {/* ARTIKEL MIT TOC */}
      <div className="article-grid">
        <aside className="toc">
          <div className="toc-label">Inhalt</div>
          <ol>
            <li><a href="#europa">Europa vor dem Krieg</a></li>
            <li><a href="#sarajevo">Das Attentat in Sarajevo</a></li>
            <li><a href="#blankoscheck">Der Blankoscheck</a></li>
            <li><a href="#eskalation">Die Eskalations&shy;dynamik</a></li>
            <li><a href="#front">Der Krieg an der Front</a></li>
            <li><a href="#zusammenbruch">Zusammenbruch 1918</a></li>
            <li><a href="#antwort">Antwort auf die Leitfrage</a></li>
            <li><a href="#gegenwart">Gegenwartsbezug</a></li>
            <li><a href="#quellen">Quellen</a></li>
          </ol>
        </aside>

        <article>
          {/* 1. EUROPA */}
          <section id="europa" className="section">
            <div className="section-num">§ 01 &middot; Ausgangslage</div>
            <h2 className="section-title">
              Europa vor <em>dem Krieg</em>
            </h2>
            <div className="section-body">
              <p className="lead dropcap">
                Im Sommer 1914 erschien Europa nach aussen hin stabil und wohlhabend.
                Tatsächlich aber hatte sich der Kontinent in den Jahrzehnten zuvor
                in ein System gegenseitiger Feindseligkeit verwandelt.
              </p>
              <p>
                Die fünf Grossmächte Deutschland, Österreich-Ungarn, Russland,
                Frankreich und Grossbritannien hatten ihre Rüstungsausgaben massiv
                erhöht, stehende Heere aufgebaut und detaillierte Kriegspläne
                ausgearbeitet. Dieser weit verbreitete Militarismus war kein
                Randphänomen, sondern tief in den politischen Kulturen der Zeit
                verwurzelt.
              </p>
              <p>
                Parallel dazu hatte sich Europa in zwei rivalisierende Bündnissysteme
                aufgeteilt. Auf der einen Seite standen Deutschland und
                Österreich-Ungarn, auf der anderen Russland und Frankreich, mit
                Grossbritannien im Hintergrund. Diese Allianzen schufen eine
                gefährliche Logik: Ein militärischer Konflikt zwischen zwei Staaten
                drohte automatisch die gesamten Bündnissysteme in Bewegung zu setzen.
              </p>
              <p>
                Besonders angespannt war die Lage auf dem Balkan, wo das
                Vielvölkerreich Österreich-Ungarn zunehmend unter Druck geriet und
                das aufstrebende Serbien als direkte Bedrohung wahrnahm.
              </p>
            </div>
          </section>

          <hr className="rule" />

          {/* 2. SARAJEVO */}
          <section id="sarajevo" className="section">
            <div className="section-num">§ 02 &middot; Der Auslöser</div>
            <h2 className="section-title">
              Das Attentat <em>in Sarajevo</em>
            </h2>
            <div className="section-body">
              <p className="lead">
                Am 28. Juni 1914 wurde der österreichisch-ungarische Thronfolger
                Franz Ferdinand bei einem Staatsbesuch in Sarajevo von einem
                serbischen Nationalisten ermordet.
              </p>
              <p>
                Das Attentat war der unmittelbare Auslöser der sogenannten Julikrise,
                nicht jedoch deren eigentliche Ursache. Entscheidend war, wie die
                europäischen Grossmächte in den folgenden Wochen auf dieses Ereignis
                reagierten. Die Julikrise wurde zur eigentlichen Bewährungsprobe:
                Würden die Regierungen deeskalieren oder die Krise nutzen?
              </p>
            </div>

            <blockquote className="pullquote">
              Das Attentat war der Auslöser, nicht die Ursache. Entscheidend war
              die Reaktion der Grossmächte.
              <cite>Kernaussage § 02</cite>
            </blockquote>
          </section>

          <hr className="rule" />

          {/* 3. BLANKOSCHECK */}
          <section id="blankoscheck" className="section">
            <span className="mark-num">03</span>
            <div className="section-num">Deutschlands zentrale Entscheidung</div>
            <h2 className="section-title">
              Der <em>Blankoscheck</em>
            </h2>
            <div className="section-body">
              <p className="lead dropcap">
                Österreich-Ungarn strebte eine militärische Reaktion gegen Serbien
                an, scheute jedoch das Risiko einer Konfrontation mit Russland, das
                Serbien als Schutzmacht betrachtete. Deshalb wandte sich Wien an
                Berlin.
              </p>
              <p>
                Am <strong>5. und 6. Juli 1914</strong> sicherten Kaiser Wilhelm II.
                und Reichskanzler Bethmann Hollweg Österreich-Ungarn bedingungslose
                deutsche Unterstützung zu, unabhängig davon, welche Konsequenzen
                eine militärische Aktion nach sich ziehen würde. Dieses Versprechen
                ist in der Historiografie als <em>Blankoscheck</em> bekannt.
              </p>
              <p>
                Die deutsche Führung handelte dabei nicht aus Unwissenheit. Sie war
                sich bewusst, dass eine österreichische Militäraktion gegen Serbien
                Russland zur Mobilmachung zwingen konnte und damit die Gefahr eines
                gesamteuropäischen Krieges heraufbeschwor. Gleichwohl wurde diese
                Zusage erteilt.
              </p>
            </div>

            <div className="these">
              <p className="these-text">
                Die historische Forschung wertet den Blankoscheck überwiegend als{' '}
                <strong>bewusste Risikoentscheidung</strong>, nicht als fahrlässigen
                Fehler. Diplomatische Vermittlungsversuche aus London scheiterten;
                das österreichische Ultimatum an Serbien war von vornherein so
                formuliert, dass eine Annahme kaum möglich war.
              </p>
            </div>
          </section>

          <hr className="rule" />

          {/* 4. ESKALATION - mit Timeline */}
          <section id="eskalation" className="section">
            <div className="section-num">§ 04 &middot; Das Bündnissystem als Verstärker</div>
            <h2 className="section-title">
              Die <em>Eskalations&shy;dynamik</em>
            </h2>
            <div className="section-body">
              <p className="lead">
                Nach der österreichischen Kriegserklärung an Serbien am 28. Juli 1914
                trat die Logik der Bündnissysteme in Kraft. Innerhalb von sechs
                Wochen hatte sich aus einem regionalen Balkankonflikt ein
                europäischer Grosskrieg entwickelt.
              </p>
              <p>
                Das Bündnissystem, das ursprünglich als sicherheits&shy;politisches
                Instrument konzipiert worden war, wirkte in der Krise als
                Eskalations&shy;verstärker. Kein Staat konnte einen Schritt zurück
                machen, ohne seine Bündnispartner zu gefährden und das eigene
                Ansehen zu beschädigen. Die Mobilmachungs&shy;pläne liessen
                politischen Entscheidungsträgern kaum noch Handlungs&shy;spielraum.
              </p>
            </div>

            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-date">28. Juni 1914</div>
                <div className="timeline-event">Attentat von Sarajevo</div>
                <div className="timeline-desc">
                  Ermordung von Thronfolger Franz Ferdinand durch einen serbischen
                  Nationalisten.
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">5. &ndash; 6. Juli 1914</div>
                <div className="timeline-event">Blankoscheck</div>
                <div className="timeline-desc">
                  Wilhelm II. und Bethmann Hollweg sichern Wien bedingungslose
                  Unterstützung zu.
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">28. Juli 1914</div>
                <div className="timeline-event">Kriegs&shy;erklärung an Serbien</div>
                <div className="timeline-desc">
                  Österreich-Ungarn erklärt Serbien den Krieg. Russland mobilisiert.
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">1. &ndash; 4. August 1914</div>
                <div className="timeline-event">Der Flächenbrand</div>
                <div className="timeline-desc">
                  Deutschland erklärt Russland und Frankreich den Krieg. Einmarsch
                  in das neutrale Belgien (Schlieffenplan). Grossbritannien tritt in
                  den Krieg ein.
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">Herbst 1914</div>
                <div className="timeline-event">Erstarren der Westfront</div>
                <div className="timeline-desc">
                  Aus dem erwarteten kurzen Feldzug wird ein Stellungskrieg von
                  Belgien bis zur Schweizer Grenze.
                </div>
              </div>
            </div>
          </section>

          <hr className="rule" />

          {/* 5. FRONT */}
          <section id="front" className="section">
            <div className="section-num">§ 05 &middot; Der Krieg an der Front</div>
            <h2 className="section-title">
              Stellungskrieg statt <em>schneller Sieg</em>
            </h2>
            <div className="section-body">
              <p className="lead dropcap">
                In den Bevölkerungen vieler europäischer Staaten wurde der
                Kriegsbeginn zunächst mit Begeisterung aufgenommen. Weit verbreitet
                war die Erwartung eines kurzen Feldzugs.
              </p>
              <p>
                Diese Einschätzung erwies sich als grundlegend falsch. Bereits nach
                wenigen Monaten erstarrte die Westfront zu einem System von
                Schützengräben, das sich von Belgien bis zur Schweizer Grenze
                erstreckte. Was folgte, waren vier Jahre industrialisierter
                Massenkrieg: Artilleriebombardements, Giftgaseinsätze und
                Infanterieangriffe auf befestigte Stellungen kosteten
                Hunderttausende das Leben, ohne die Frontlinie wesentlich zu
                verschieben.
              </p>
              <p>
                Schriftsteller wie <strong>Ernst Toller</strong>, die zunächst
                freiwillig in den Krieg gezogen waren, kehrten als überzeugte
                Pazifisten zurück und hinterliessen eindringliche Zeugnisse über
                das Ausmass des Leidens.
              </p>
            </div>
          </section>

          <hr className="rule" />

          {/* 6. ZUSAMMENBRUCH */}
          <section id="zusammenbruch" className="section">
            <div className="section-num">§ 06 &middot; 1917 &ndash; 1918</div>
            <h2 className="section-title">
              Zusammenbruch und <em>November&shy;revolution</em>
            </h2>
            <div className="section-body">
              <p className="lead">
                Der Kriegseintritt der Vereinigten Staaten 1917 und das Scheitern
                der deutschen Frühjahrs&shy;offensive 1918 machten eine Niederlage
                des Deutschen Reiches unabwendbar.
              </p>
              <p>
                Der Zusammenbruch vollzog sich jedoch nicht allein an der Front.
                Die jahrelange Mangelversorgung der Zivilbevölkerung, wachsende
                politische Unzufriedenheit und schliesslich die Meuterei von
                Marinesoldaten in Kiel im Oktober 1918 lösten eine Revolutionswelle
                aus, die sich rasch über ganz Deutschland ausbreitete.
              </p>
              <p>
                Am <strong>9. November 1918</strong> dankte Kaiser Wilhelm II. ab.
                An die Stelle des Kaiserreichs trat die Weimarer Republik,
                Deutschlands erster demokratischer Staat, gegründet unter dem Druck
                einer militärischen Niederlage und einer sozialen Revolution.
              </p>
            </div>
          </section>

          <hr className="rule-thick" style={{ margin: '5rem 0' }} />

          {/* 7. ANTWORT */}
          <section id="antwort" className="section">
            <div className="section-num">§ 07 &middot; Unsere Position</div>
            <h2 className="section-title">
              Antwort auf <em>die Leitfrage</em>
            </h2>
            <div className="section-body">
              <p className="lead">
                Die Frage, ob Deutschland in den Ersten Weltkrieg hinein&shy;geschlittert
                ist, lässt sich nicht mit einem schlichten Ja oder Nein beantworten,
                wohl aber mit einer differenzierten Einschätzung.
              </p>
              <p>
                <strong>Einerseits</strong> gab es strukturelle Faktoren, die kein
                einzelner Akteur vollständig kontrollieren konnte: das aufgebaute
                Bündnissystem, den verbreiteten Militarismus und die Eskalationslogik
                der Mobilmachungspläne. Das Attentat in Sarajevo war zufällig und
                nicht vorhersehbar.
              </p>
              <p>
                <strong>Andererseits</strong> war der Blankoscheck keine erzwungene
                Reaktion, sondern eine aktive Entscheidung. Die deutsche Führung
                hatte die Möglichkeit, Österreich-Ungarn zu mässigen und auf
                diplomatische Lösungen zu drängen. Sie tat es nicht. Wer
                argumentiert, Deutschland sei einfach hineingeschlittert,
                unterschätzt den Handlungs&shy;spielraum, den die
                Entscheidungs&shy;träger damals tatsächlich hatten.
              </p>
            </div>

            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontWeight: 300,
              fontSize: '1.6rem',
              marginTop: '3rem',
              marginBottom: '1.5rem',
              color: 'var(--ink-soft)'
            }}>
              Die Debatte in der Historiografie
            </h3>

            <div className="historiker-grid">
              <div className="historiker-card">
                <div className="historiker-name">Fritz Fischer</div>
                <div className="historiker-year">seit 1960er Jahre</div>
                <div className="historiker-these">
                  Vertritt die These einer besonderen deutschen Kriegsschuld und
                  expansiver Kriegsziele.
                </div>
              </div>
              <div className="historiker-card">
                <div className="historiker-name">Christopher Clark</div>
                <div className="historiker-year">&bdquo;Die Schlafwandler&ldquo; &middot; 2012</div>
                <div className="historiker-these">
                  Beschreibt alle europäischen Grossmächte als mitverantwortlich &ndash;
                  Staatsmänner, die in eine Katastrophe hineinliefen, ohne deren
                  Ausmass zu überblicken.
                </div>
              </div>
              <div className="historiker-card">
                <div className="historiker-name">Hew Strachan</div>
                <div className="historiker-year">Strukturalistisch</div>
                <div className="historiker-these">
                  Betont die strukturellen Zwänge, denen alle Regierungen
                  unterlagen.
                </div>
              </div>
            </div>

            <div className="these" style={{ marginTop: '3rem' }}>
              <p className="these-text">
                <strong>Unsere Einschätzung:</strong> Deutschland trug durch den
                Blankoscheck eine besondere Verantwortung. Ein Krieg dieser
                Dimension war jedoch nur möglich, weil das gesamte europäische
                System dafür bereit war.
              </p>
            </div>
          </section>

          <hr className="rule" />

          {/* 8. GEGENWART */}
          <section id="gegenwart" className="section">
            <div className="section-num">§ 08 &middot; Ausblick</div>
            <h2 className="section-title">
              Gegenwarts&shy;<em>bezug</em>
            </h2>
            <div className="section-body">
              <p className="lead dropcap">
                Es wäre jedoch ein Fehler, die handelnden Personen des Jahres 1914
                ausschliesslich mit dem Wissen von über hundert Jahren
                Geschichts&shy;schreibung zu beurteilen.
              </p>
              <p>
                Die Entscheidungsträger jener Zeit verfügten nicht über diesen
                Rückblick. Sie handelten unter Zeitdruck, mit unvollständigen
                Informationen und geprägt von den politischen Denkmustern ihrer
                Epoche. Was im Nachhinein wie ein erkennbares Muster wirkt, war für
                die Beteiligten oft schlicht die Reaktion auf die jeweils letzte
                Entwicklung.
              </p>
              <p>
                Diese Beobachtung ist nicht nur historisch relevant. Auch in der
                Gegenwart werden politische Entscheidungen unter Unsicherheit
                getroffen. Entscheidungen, die im Moment pragmatisch oder defensiv
                erscheinen mögen, können in der historischen Rückschau als
                Weichenstellungen erkennbar werden, die niemand in ihrer vollen
                Tragweite überblickt hat.
              </p>
            </div>

            <blockquote className="pullquote" style={{ marginTop: '3rem' }}>
              Der Erste Weltkrieg bleibt eine Mahnung, Eskalationslogiken frühzeitig
              zu erkennen und politische Verantwortung nicht hinter dem Verweis auf
              unbeeinflussbare Umstände zu verbergen.
              <cite>Schlussgedanke</cite>
            </blockquote>
          </section>
        </article>
      </div>

      {/* QUELLEN */}
      <footer id="quellen" className="footer">
        <div className="footer-grid">
          <div>
            <h3>Quellen</h3>
            <ul>
              <li>
                Geschichte Interaktiv 3: <em>Das Deutsche Kaiserreich
                1871&ndash;1918</em>, Kapitel 6.
              </li>
              <li>
                Bundeszentrale für politische Bildung (bpb):{' '}
                <a
                  href="https://www.bpb.de/themen/kolonialismus-imperialismus/kaiserreich/138902/einfuehrung-das-deutsche-kaiserreich-und-der-ersten-weltkrieg/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Einführung: Das Deutsche Kaiserreich und der Erste Weltkrieg
                </a>
              </li>
              <li>
                Deutsches Historisches Museum (DHM):{' '}
                <a
                  href="https://www.dhm.de/lemo/kapitel/kaiserreich"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LeMO Kaiserreich
                </a>
              </li>
              <li>
                GEO:{' '}
                <a
                  href="https://www.geo.de/wissen/vor-150-jahren-gruendung-des-deutschen-kaiserreichs-ein-staat-zerrissen-von-30377724.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Vor 150 Jahren: Gründung des Deutschen Kaiserreichs
                </a>
              </li>
              <li>
                <a
                  href="https://www.anthropic.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Anthropic
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3>Projekt</h3>
            <ul>
              <li>Mark</li>
              <li>Danush</li>
              <li>Till</li>
              <li>Simon</li>
              <li>Kian</li>
            </ul>
            <p style={{ marginTop: '1.5rem', opacity: 0.7 }}>
              Erklärvideo-Projekt<br />
              Qualifikations&shy;phase &middot; Geschichte
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
