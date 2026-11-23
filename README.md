# Isomer Calculator

A web app that counts, lists and names the structural isomers of simple organic compounds.

## What you can do

**Count isomers.** Choose a functional group and a number of carbon atoms (1 to 50). The app shows:

- how many structural isomers there are, as an exact number even when it has many digits
- the molecular formula, both in general form (e.g. CₙH₂ₙ₊₂O) and for the chosen carbon number (e.g. C₄H₁₀O)
- the structure pattern of the group, e.g. R–CO–R′ for ketones
- for "all amines" and "all amides", how many of them are primary, secondary and tertiary

**See every isomer.** For small molecules, every isomer is listed below the count:

- each one as a condensed formula, such as `HCOO-CH(CH3)2`
- with its IUPAC name next to it, such as `propan-2-yl methanoate`
- a filter box to find isomers whose formula or name contains a given piece, e.g. `C(CH3)3` or `methylpropyl` (upper or lower case does not matter)
- 100 isomers per page

Lists go up to 13 carbon atoms. For aldehydes, carboxylic acids, acyl chlorides and nitriles they go up to 14, because the group itself holds one of the carbons.

**Download the list.** There are three text files, one isomer per line, all in the same order:

- **Formulas**: the condensed formulas
- **Names**: the IUPAC names
- **Graphs**: the structure of each isomer as a graph of its atoms (hydrogen left out), written as an adjacency list such as `[[1],[0,2],[1,3],[2]]`, for use as input to other programs. A few lines starting with `//` at the top of the file say which vertex is which atom.

## Functional groups

| Category | Groups |
|---|---|
| Hydrocarbons | alkanes, alkenes, alkynes |
| Oxygen | alcohols, ethers, aldehydes, ketones, carboxylic acids, esters |
| Nitrogen | amines and amides (all, or primary / secondary / tertiary), nitriles |
| Chlorine | chloroalkanes, acyl chlorides |

## What is counted

- Open-chain compounds only, without rings.
- Exactly one of the chosen group. Apart from that one group, every carbon–carbon bond is single.
- Structural isomers only: stereoisomers (cis/trans, R/S) are not counted separately.

## About the names

The names follow the IUPAC 2013 recommendations (preferred IUPAC names). There is one deliberate difference: systematic names are used where IUPAC keeps traditional ones. For example:

- `methanoic acid`, not formic acid
- `ethanoic acid`, not acetic acid
- `ethanamide`, not acetamide
- `ethyne`, not acetylene

The rules for each group, with references to the IUPAC book, are in the [docs](docs/) folder.

## Running it locally

```sh
npm install
npm run dev      # start the app in development mode
npm run build    # check and build for production
```

Built with React, TypeScript and Vite. The chemistry (counting, listing, naming) is in `src/logic/`, and the naming rules for each group are in `src/logic/naming/groups/`.
