# Isomer Calculator

A web app for counting structural isomers of organic compounds, built with React, TypeScript and Vite.

Pick a carbon number (1…50) and a functional group; the app shows the number of isomers, the molecular formula, and for combined classes (all amines, all amides) the count of each part. Values are exact (BigInt).

For up to 13 carbons, every isomer of the chosen group is listed below the result as condensed formulas such as `HCOO-CH(CH3)2`, with a search filter and pages. The list can be downloaded as `<group>-<n>.txt` (e.g. `ester-4.txt`, one formula per line). The list is built separately from the count, and its size is checked against it.

The skeleton graph of every isomer can be downloaded too, as `<group>-<n>-graphs.json`, with `isomers` as one adjacency list (an array of arrays; hydrogen is left out) per isomer, in the same order as `<group>-<n>.txt`. The file explains itself: `group` gives the class with its pattern, and `format` says what each vertex is. The functional group comes first: one vertex 0 (`OH`, `CHO`, `COOH`, `O`, `NH`, `Cl`, …), or in esters and amides C=O as vertex 0 and the O or N bonded to it as vertex 1, so the two sides of R–COO–R′ and R–CO–N(R′)–R″ stay apart. The other carbons follow in the order they appear in the formula. Hydrocarbons have no functional group: their carbons are numbered from 0, and a double bond counts as two edges and a triple bond as three, so that neighbour appears two or three times. The `format` line in each file says what the vertices are for that group (from `graphVertices` and `graphNote` in `functionalGroups.ts`):

```json
{
  "group": "Esters: R–COO–R′",
  "carbons": 3,
  "count": 2,
  "format": "Each entry of isomers is the skeleton graph of one isomer (hydrogen atoms left out), written as an adjacency list: entry[i] lists the neighbors of vertex i. Vertices: 0 = C=O (bonded to R); 1 = O (bonded to R′); 2, 3, … = the carbons of the alkyl groups.",
  "isomers": [
    [[1],[0,2],[1,3],[2]],
    [[1,2],[0,3],[0],[1]]
  ]
}
```

Functional groups: alkanes, alkenes, alkynes · alcohols, ethers, aldehydes, ketones, carboxylic acids, esters · primary/secondary/tertiary amines and amides, nitriles · chloroalkanes, acyl chlorides.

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
│   ├── moleculeGraph.ts       condensed formula → skeleton graph (adjacency list)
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
