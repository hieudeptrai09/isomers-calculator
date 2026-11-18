# Isomer Calculator

A web app for counting structural isomers of organic compounds and listing alcohol isomers, built with React, TypeScript and Vite.

| Tab | What it does |
| --- | --- |
| **Count isomers** | Pick a carbon number (1…50) and a functional group; shows the number of isomers, the molecular formula, and for combined classes (all amines, all amides) the count of each part. Values are exact (BigInt). |
| **List alcohols** | Lists every alcohol R–OH with n carbons (1…15), with a search filter and pages. The list can be downloaded as `n.txt` (one formula per line). Its size is checked against the count. |

Functional groups: alkanes, alkenes, alkynes · alcohols, ethers, aldehydes, ketones, carboxylic acids, esters, acid anhydrides · primary/secondary/tertiary amines and amides, nitriles · haloalkanes, thiols, sulfides.

Counts are structural isomers of open-chain compounds with exactly one such group and no other multiple bonds or rings. Stereoisomers are not counted separately.

```sh
npm install
npm run dev      # development server
npm run build    # type-check + production build
npm run lint
```

## Project layout

Logic and UI are kept apart. `logic/` has no React in it, components only display data, and hooks connect the two.

```
src/
├── logic/                     Pure TypeScript, no React
│   ├── alkylCounts.ts         counting building blocks: alkyl groups, pairs/triples, alkanes
│   ├── functionalGroups.ts    the list of functional groups and how each is counted
│   ├── molecularFormula.ts    CnH2n+2O-style and C4H10O-style formulas
│   ├── alkylEnumeration.ts    builds the alcohol formula strings
│   └── exportText.ts          content and name of the downloadable "n.txt"
├── hooks/                     Connects the logic to React
│   ├── useIsomerCount.ts      count + formulas for one group and carbon number
│   ├── useAlcoholIsomers.ts   enumeration + search filter
│   └── usePagination.ts
├── utils/                     Small browser/format helpers
│   ├── downloadText.ts
│   └── formatCount.ts
├── components/
│   ├── common/                Reusable UI: Formula, MolecularFormula, NumberStepper, SearchBox, Pagination
│   └── layout/                AppHeader, Tabs/TabPanel
├── features/
│   ├── calculator/            CalculatorPanel → GroupPicker, ResultCard
│   └── enumerator/            EnumeratorPanel → ListSummary, IsomerList
├── App.tsx                    Header + tabs
└── index.css                  Design tokens and shared styles
```

Where to make common changes:

- **Calculation or formula format** → `src/logic/` only
- **Add or change a functional group** → one entry in `logic/functionalGroups.ts` (the picker and result card update automatically)
- **Range limits** → `MAX_COUNT_CARBONS` in `functionalGroups.ts`, `MAX_ENUM_CARBONS` in `alkylEnumeration.ts`
- **Look and feel** → tokens at the top of `index.css`, or the feature's own `.css` file
