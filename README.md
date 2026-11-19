# Isomer Calculator

A web app for counting structural isomers of organic compounds, built with React, TypeScript and Vite.

Pick a carbon number (1…50) and a functional group; the app shows the number of isomers, the molecular formula, and for combined classes (all amines, all amides) the count of each part. Values are exact (BigInt).

For up to 13 carbons, every isomer of the chosen group is listed below the result as condensed formulas such as `HCOO-CH(CH3)2`, with a search filter and pages. The list can be downloaded as `<group>-<n>.txt` (e.g. `ester-4.txt`, one formula per line). The list is built separately from the count, and its size is checked against it.

The skeleton graph of every isomer can be downloaded too, as `<group>-<n>-graphs.json`. Only heavy atoms (C, O, N, S, X) are vertices; hydrogen is left out. Each atom is listed with its `id` (from 0, its index in `atoms`), its `element` and its adjacency list `neighbors`. A double bond counts as two edges and a triple bond as three, so that neighbour appears two or three times:

```json
{
  "group": "aldehyde", "name": "Aldehydes", "carbons": 2, "count": 1, "format": "…",
  "isomers": [
    { "formula": "CH3-CHO", "atoms": [
      { "id": 0, "element": "C", "neighbors": [1] },
      { "id": 1, "element": "C", "neighbors": [0, 2, 2] },
      { "id": 2, "element": "O", "neighbors": [1, 1] }
    ] }
  ]
}
```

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
│   ├── alkylEnumeration.ts    every alkyl group as a formula string
│   ├── isomerFormulas.ts      every isomer of a class, built like its count
│   ├── moleculeGraph.ts       condensed formula → skeleton graph (atoms + bonds)
│   └── exportText.ts          the downloadable "<group>-<n>.txt" and "<group>-<n>-graphs.json"
├── hooks/                     Connects the logic to React
│   ├── useIsomerCount.ts      count + formulas for one group and carbon number
│   └── useIsomerList.ts       the list for one group and carbon number + search filter
├── utils/                     Small browser/format helpers
│   ├── downloadText.ts
│   └── formatCount.ts
├── components/
│   ├── common/                Reusable UI: Formula, MolecularFormula, NumberStepper, SearchBox
│   └── layout/                AppHeader, AppProviders
├── features/
│   ├── calculator/            CalculatorPanel → GroupPicker, ResultCard, EnumeratorPanel
│   └── enumerator/            EnumeratorPanel → ListSummary, IsomerList
├── App.tsx                    Header + calculator
└── index.css                  Design tokens and shared styles
```

Where to make common changes:

- **Calculation or formula format** → `src/logic/` only
- **Add or change a functional group** → one entry in `logic/functionalGroups.ts`, with its `count` and its `list` (the picker, result card and list update automatically)
- **Range limits** → `MAX_COUNT_CARBONS` and `MAX_LIST_CARBONS` in `functionalGroups.ts`
- **Look and feel** → tokens at the top of `index.css`, or the feature's own `.css` file
