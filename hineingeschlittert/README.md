# Nur hineingeschlittert?

Website zum Thesenpapier "Deutschland und der Erste Weltkrieg 1914 – 1918".
Erklärvideo-Projekt, Qualifikationsphase Geschichte.

Mark, Danush, Till, Simon, Kian

## Stack

- Next.js 14 (App Router)
- TypeScript
- Kein CSS-Framework, nur globales CSS
- Fraunces und Newsreader via Google Fonts

## Lokal starten

```bash
npm install
npm run dev
```

Dann http://localhost:3000 öffnen.

## Deployment

### GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/kianmaj08/hineingeschlittert.git
git push -u origin main
```

### Vercel

1. Auf https://vercel.com/new gehen
2. Repository auswählen
3. Framework wird automatisch als Next.js erkannt
4. Deploy klicken, fertig

Keine Umgebungsvariablen nötig.

## Struktur

```
app/
  globals.css   Design-System und Layout
  layout.tsx    Root-Layout mit Metadaten
  page.tsx      Die komplette Thesenseite
```
