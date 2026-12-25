# Cape Coral City FC, website concept

A pitch site by Utibeabasi. It is not the official club site.

## Run it

You need Node.js 20.9 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000.

To check the finished version, run `npm run build`, then `npm run preview`.

## Change the content

| What | File |
| --- | --- |
| Prices, tryout month, links | `lib/data/site.ts` |
| Matches and scores | `lib/data/matches.ts` |
| Grounds, distances and directions | `lib/data/grounds.ts` |
| Squad numbers and positions | `lib/data/squad.ts` |
| Colors and type sizes | `app/globals.css` |

Posters, results and the away chart are drawn from the match data. You do not need to edit them.

## The match on Home

Home shows a sample match until you add a real one. Add the fixture to `lib/data/matches.ts` with a `kickoff` time and the sample goes away by itself. To show the opponent's real badge, put the file in `public/images` and add `badge: "/images/their-badge.webp"` to the match. Until then a plain shield shows.

## What is switched off

Nothing is sent, saved or charged. The tryout form, sponsor form, ticket payment, Socio card and calendar button each say so on screen. Search engines are asked not to list the site.

## Put it online

Import the folder in Vercel as a Next.js project. The settings are already correct. Vercel's free plan is for non-commercial use, so check that it suits your pitch.

## Before you send it

- Check the spelling of Julian Nasser's name. The WGCU article spells it two ways.
- Check the distances. They are measured from an estimated position for Festival Park.
- Example items: ticket prices, the February 6 match and the squad numbers.

## Before a real launch

- Replace the example items with real ones, and get each player's agreement before using a name.
- Connect payments, the forms and the calendar.
- Get the club's permission for the badge, and remove the concept note in `components/site/footer.tsx` and the search block in `app/layout.tsx`.
