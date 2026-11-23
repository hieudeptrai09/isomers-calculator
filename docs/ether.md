# Naming saturated ethers with one O atom (IUPAC 2013): algorithm

Source: _Nomenclature of Organic Chemistry. IUPAC Recommendations and Preferred Names 2013_ (Favre & Powell), file `iupac blue book.pdf`.

- References are written as `[rule code, p.N]`.
- `p.N` is the **PDF page number** of that file. This version has no printed page numbers.
- The algorithm produces the **Preferred IUPAC Name (PIN)** of an unlabelled ether (no isotopes and no stereodescriptors).

---

## Input / Output

- **Input:** an acyclic, saturated ether R–O–R′ (CₙH₂ₙ₊₂O, n ≥ 2), given as a tree of atoms. There is exactly one O, and it is bonded to two carbons. All C–C bonds are single. R and R′ are alkyl groups, either equal or different.
- **Output:** its PIN, for example `1-ethoxypropane` or `2-methoxy-2-methylpropane`.

**How an ether is named.** Acyclic ethers get PINs by **substitutive nomenclature**. One side R′H is the parent alkane, and the other side R–O– is cited as a prefix ("alkoxy") [P-63.2.1, p.540; P-63.2.4 (1), p.542; P-63.2.4.1, p.543].

- Functional class names (`ethyl methyl ether`, `diethyl ether`) and "oxide" names are **not** PINs [P-63.2.4 (2), p.542–543; P-63.2.4.1, p.543].
- Skeletal replacement ("oxa") names are used only when an acyclic chain has **four or more** heterounits. With a single O this never applies [P-51.4.1.1, p.441; P-63.2.4.1, p.543].
- Ethers have **no suffix** (class 41 in Table 4.1). So there is no principal characteristic group, and the alkoxy group is an ordinary alphabetized prefix [P-41 Table 4.1, p.361; P-15.1.5.3, p.91].

**Consequence.** The O atom splits the molecule into two carbon trees. The parent chain is a pure carbon chain, so it **cannot pass through O**. This procedure is the **alkane procedure** with one extra prefix, and that prefix contains the O.

---

## Step 0: Trivial case

```
IF the compound is CH3–O–CH3 THEN
    name := "methoxymethane" (PIN)                       [P-63.2.4.1, p.543]
    STOP
```

---

## Step 1: Choose the principal chain (the parent alkane)

```
1.1  C := all carbon chains, on EITHER side of the O, that have the greatest
     number of carbon atoms. No chain may cross the O.    [P-63.2.1, p.540; P-44.3 (b), p.399;
                                                           P-44.3.2, p.399–400; P-61.2.1, p.503–504]
     e.g. CH3CH2–O–CH2CH2CH3 → the parent is propane: 1-ethoxypropane (PIN)
                                                           [P-13 table, p.54]
     e.g. CH3–O–CH2CH3 → methoxyethane (PIN)               [P-63.2.4.1, p.543]
     The chain does NOT have to contain the carbon bonded to O. If it does
     not, the O ends up inside a branch, e.g. 4-(methoxymethyl)heptane
     (worked example 4).

1.2  IF |C| = 1 THEN go to Step 2.

1.3  The criteria of P-44.4.1 (multiple bonds, heteroatoms in the chain,
     isotopes, stereo) do not decide for a saturated carbon chain, so the
     choice passes to P-45.                                [P-44.4.1, p.401; P-44.0 Note 1, p.374;
                                                            P-45.0, p.413]

1.4  Keep only the chains with the MAXIMUM NUMBER of substituent prefixes.
     The O-containing prefix counts as one prefix.         [P-45.2.1, p.415]
     e.g. 1-butoxy-2-methylbutane, not 1-[(2-methylbutyl)oxy]butane
          (2 prefixes vs 1; see worked example 5)
     IF one chain remains THEN go to Step 2.

1.5  Number each remaining chain with Step 2. Keep only the chains whose
     prefix locant set is LOWEST.                          [P-45.2.2, p.417; P-14.3.5, p.74]
     e.g. 1-[(propan-2-yl)oxy]propane, not 2-propoxypropane
          ({1} < {2}; see worked example 3)
     IF one chain remains THEN go to Step 2.

1.6  Keep only the chains whose prefix locants are LOWEST when read IN ORDER
     OF CITATION in the full name (Steps 2–6).              [P-45.2.3, p.419]
     IF one chain remains THEN go to Step 2.

1.7  Keep the chain whose name is EARLIER in alphanumerical order.
                                                           [P-45.5, p.424; P-14.5, p.80]

1.8  ELSE the remaining chains are equivalent by symmetry. Pick any of them.
     (e.g. R = R′, as in ethoxyethane)
```

---

## Step 2: Number the principal chain

```
     Criteria P-14.4 (a)–(e) do not apply: there is no fixed numbering,
     heteroatom in the chain, indicated hydrogen, suffix or unsaturation.
                                                           [P-14.4, p.75–76; P-61.1, p.503]

2.1  Choose the direction that gives the LOWEST LOCANT SET to all prefixes
     taken together. The alkoxy prefix gets NO priority over the alkyl groups.
                                                           [P-14.4 (f), p.77; P-61.1 (g), p.503;
                                                            P-14.3.5, p.74]
     e.g. 1-ethoxy-2-methylpropane: {1,2} < {2,3}

2.2  IF it is still a tie THEN give the lower locant to the prefix CITED FIRST
     in the name (Step 5), then compare the locants in order of citation.
                                                           [P-14.4 (g), p.77; P-61.1 (g), p.503]
     e.g. 2-methoxy-4-methylpentane (not 4-methoxy-2-methylpentane):
          the set {2,4} is the same both ways, and "methoxy" is cited before
          "methyl"

2.3  ELSE both directions are equivalent by symmetry.
     (The isotope and stereo tie-breakers P-14.4 (i),(j), p.78–79, are out of
      scope here.)
```

---

## Step 3: Name each substituent

Every branch of the principal chain is one of three kinds. This step is recursive.

```
(A) A plain alkyl branch, with no O. Name it exactly as in the alkane
    procedure:
       • –C(CH3)3 → tert-butyl                             [P-29.6.1, p.312–313]
       • otherwise take the longest chain from the attachment atom, give the
         free valence the lowest locant, then break ties with P-45.2
                                                           [P-29.4.1, p.310; P-29.3.2.2, p.304;
                                                            P-44.4.1.9, p.407]
       • "alkyl" type (methyl, ethyl, 2-methylbutyl, …) if the free valence is
         at 1, otherwise "alkanyl" type (propan-2-yl, butan-2-yl, …)
                                                           [P-29.2, p.301; P-57.1.1.1, p.469–470]
       • not isopropyl, isobutyl, sec-butyl, isopentyl, tert-pentyl or
         neopentyl                                         [P-29.6.2.2, p.314; P-29.6.3, p.316]

(B) An ALKOXY group: the O is bonded directly to the principal chain.
    The branch is –O–R.
    B.1  Name R as an alkyl substituent by rule (A). R is the whole carbon
         tree on the far side of the O.
    B.2  Form the alkoxy prefix by concatenation: R name + "oxy".
                                                           [P-63.2.2.1.1, p.540]
         Use the retained CONTRACTED forms when R is (or is based on)
         methyl, ethyl, propyl or butyl, or is tert-butyl. These are
         preferred prefixes:                               [P-63.2.2.2, p.541]
             methyl → methoxy        ethyl  → ethoxy
             propyl → propoxy        butyl  → butoxy
             tert-butyl → tert-butoxy   (no further substitution)
         methoxy, ethoxy, propoxy and butoxy are fully substitutable, so a
         substituted R with one of these bases keeps the contraction:
             2-methylpropyl → 2-methylpropoxy  (not isobutoxy)
             3-methylbutyl  → 3-methylbutoxy
             2,2-dimethylpropyl → 2,2-dimethylpropoxy      [P-63.2.2.2, p.541]
         For every other R, write "oxy" after the R name (a concatenated
         compound prefix):
             pentyl → pentyloxy (preferred prefix)          [P-63.2.2.1.1, p.540]
             propan-2-yl → (propan-2-yl)oxy (preferred prefix; not isopropoxy)
             butan-2-yl  → (butan-2-yl)oxy  (preferred prefix; not sec-butoxy,
                                             not 1-methylpropoxy)
                                                           [P-63.2.2.1.1, p.540; P-63.2.2.2, p.541]
             2-methylpentyl → (2-methylpentyl)oxy          [P-16.5.1.1, p.129; P-16.5.1.3, p.130]

(C) An ALKOXYALKYL group: the O is inside a branch, not bonded to the
    principal chain. The branch is –CₖH…–O–R.
    C.1  The branch's own chain starts at the attachment atom and may not
         cross the O. Take the longest such chain, give the free valence
         the lowest locant, then break ties with P-45.2 (the alkoxy counts
         as a prefix).                                     [P-29.4.1, p.310; P-29.3.2.2, p.304;
                                                            P-45.2, p.415]
    C.2  Number it: first the free valence, then the lowest locants for its
         prefixes (the alkoxy included).                   [P-29.4.1, p.310]
    C.3  Name the alkoxy part by (B) and attach it as a prefix to the branch
         name. This gives a compound substituent:          [P-29.1.2, p.300; P-29.4.1, p.310]
             –CH2–O–CH3          → methoxymethyl
             –CH2–CH2–O–CH2CH3   → 2-ethoxyethyl
             –CH(CH3)–CH2–O–CH3  → 1-methoxypropan-2-yl
             –CH2–CH2–O–CH(CH3)2 → 2-[(propan-2-yl)oxy]ethyl
                                                           [cf. 2-[(butan-2-yl)oxy]ethyl, P-63.2.2.1.1, p.540]
```

---

## Step 4: Group identical substituents and add multiplying prefixes

There is only one O, so the O-containing prefix (alkoxy or alkoxyalkyl) occurs once and is never multiplied. Only the plain alkyl groups can need multiplying prefixes.

```
4.1  For each distinct substituent, collect all its locants and cite every one
     (e.g. 2,2-dimethyl).                                  [P-14.3.3, p.70]

4.2  IF count = 1 THEN no prefix ("mono" is not used).     [P-14.2.1.1.2, p.69]

4.3  ELSE for SIMPLE alkyl groups use di, tri, tetra, …. Put parentheses
     around a group that contains a locant, starts with a multiplying term,
     or starts with "dec": di(propan-2-yl), di(dodecyl), tri(decyl).
                                                           [P-16.3.3 (b), p.124–125;
                                                            P-16.3.4 (a),(c),(d), p.125–126]
     (Substituted groups would take bis, tris, … [P-16.3.5 (a), p.126]. The
      alkoxy prefixes take bis, tris, … too [P-63.2.2.1.1, p.540]. Neither
      case occurs here, because there is only one O.)
```

---

## Step 5: Order the prefixes (alphanumerical order)

All prefixes are alphabetized together, the O-containing one included. It sorts by the first letter of its **complete** name [P-14.5, p.80; P-14.5.2, p.81].

```
5.1  Simple prefixes: alphabetize on the name and ignore di/tri/….
                                                           [P-14.5.1, p.80–81]
     e.g. butoxy (b) < ethyl (e) < methoxy (m) < methyl (m)
          ("metho…" < "methy…" because o < y)
          → 2-methoxy-2-methylpropane, 1-butoxy-2-methylbutane

5.2  Compound prefixes: the first letter of the complete name, including
     multiplying prefixes inside it.                       [P-14.5.2, p.81]
     e.g. "2-methylpropoxy" sorts as "methylpropoxy";
          "(propan-2-yl)oxy" sorts as "propanyloxy";
          "(methoxymethyl)" sorts as "methoxymethyl"

5.3  Compare Roman letters first. Look at italics (tert) only if the Roman
     letters are identical: "tert-butoxy" sorts under "b". [P-14.5.3, p.81]

5.4  IF two prefixes have identical letters THEN the lower locant at the first
     point of difference comes first.                      [P-14.5.4, p.82]
```

---

## Step 6: Build the name

```
6.1  Parent name: the alkane name of the principal chain, with no ending
     change: methane, ethane, propane, butane, pentane, …   [P-21.1.1.2, p.144; P-21.2.1, p.145;
                                                            P-14.2.1, p.69]

6.2  name := [prefix_1]-[prefix_2]-…-[prefix_k][alkane name]
     where each prefix is  <locants>-<multiplier><substituent>,
     taken in the order from Step 5.

6.3  Locants:
     • Omit the locant ONLY when the parent is methane or ethane carrying
       just the one alkoxy group:
           methoxymethane (PIN)                            [P-14.3.4.2 (a), p.71; P-63.2.4.1, p.543]
           methoxyethane (PIN), ethoxyethane               [P-14.3.4.2 (b), p.71; P-63.2.4.1, p.543]
       (A longer R would make the R side the parent instead, Step 1.1.)
     • Every other name cites every locant, including "1":
           1-ethoxypropane (PIN), 2-methoxypropane          [P-14.3.3, p.70; P-13 table, p.54]

6.4  Punctuation:
     • Use commas between locants: 2,2-                  [P-16.2.1 (a), p.122]
     • Use a hyphen between a locant and letters, and after a ")" or "]"
       that is followed by a locant.                     [P-16.2.4.1 (a),(b), p.123]
     • Use no spaces, and write the name in lower case. [P-16.2.5, p.123; P-16.0, p.122]

6.5  Enclosing marks:
     • Put parentheses around a compound or complex prefix, and around simple
       prefixes that carry a locant: (methoxymethyl), (propan-2-yl).
                                                         [P-16.5.1.1, p.129; P-16.5.1.3, p.130]
     • When a prefix that already contains ( ) must itself be enclosed, use
       [ ], then { }:
       1-[(propan-2-yl)oxy]propane,  2-[(butan-2-yl)oxy]ethyl
                                                         [P-16.5.4, p.134; P-63.2.2.1.1, p.540]
     • Alkoxy prefixes:
         - The UNSUBSTITUTED contracted prefixes methoxy, ethoxy, propoxy,
           butoxy and tert-butoxy are simple prefixes and take NO parentheses:
               1-ethoxypropane, 2-methoxy-2-methylpropane    [P-63.2.2.2, p.541; P-63.2.4.1, p.543]
         - Every other alkoxy prefix is compound and IS enclosed. This covers
           "R + oxy" forms and substituted contracted forms:
               1-(pentyloxy)butane, 3-(octyloxy)… , (cyclohexyloxy)benzene (PIN)
                                                         [P-16.5.1.1, p.129; p.442; P-63.2.4.2, p.544]
               1-(2-methylpropoxy)butane, 1-[(propan-2-yl)oxy]propane
                                                         [P-16.5.1.1, p.129; P-16.5.4, p.134]
     • Enclosing marks are never omitted in a PIN.       [P-16.5, p.129]

6.6  Do not elide the final vowel of a multiplier before a substituent name:
     "tetramethyl".                                      [P-16.7.2 (e), p.138]
```

---

## Worked examples

**1. CH3CH2–O–CH2CH2CH3**

| Step | Action | Result |
|---|---|---|
| 1.1 | The sides have 2 C and 3 C. The longest chain is the propyl side. | propane |
| 3 (B) | R = ethyl, so the prefix is ethoxy. | |
| 2.1 | The ethoxy is at 1. | {1} |
| 6 | Assemble the name. | **1-ethoxypropane** (PIN, P-13 table, p.54) |

**2. CH3–O–C(CH3)3**

| Step | Action | Result |
|---|---|---|
| 1.1 | The sides have 1 C and C(CH3)3 (longest chain 3 C). | propane |
| 2.1 | The prefixes are methoxy at 2 and methyl at 2. | {2,2} |
| 5.1 | "methoxy" comes before "methyl". | |
| 6 | Assemble the name. | **2-methoxy-2-methylpropane** |

**3. (CH3)2CH–O–CH2CH2CH3**

| Step | Action | Result |
|---|---|---|
| 1.1 | Both sides have a 3-carbon chain. Chain A is the propyl side. Chain B is the isopropyl side. | A, B (propane) |
| 1.4 | Each has 1 prefix. | tie |
| 1.5 | A has (propan-2-yl)oxy at 1. B has propoxy at 2. {1} < {2}. | keep A [P-45.2.2] |
| 6.5 | (propan-2-yl)oxy contains ( ), so it is enclosed in [ ]. | **1-[(propan-2-yl)oxy]propane** |

**4. CH3CH2CH2–CH(CH2–O–CH3)–CH2CH2CH3**

| Step | Action | Result |
|---|---|---|
| 1.1 | The chain propyl–CH–propyl has 7 C. A chain through the CH2 branch has 5 C, and no chain may cross the O. | heptane |
| 3 (C) | –CH2–O–CH3 is methyl substituted by methoxy, so it is methoxymethyl. | |
| 2.1 | The substituent is at 4 from either end. | |
| 6 | Assemble the name. | **4-(methoxymethyl)heptane** |

**5. CH3CH2–CH(CH3)–CH2–O–CH2CH2CH2CH3**

| Step | Action | Result |
|---|---|---|
| 1.1 | Both sides have a 4-carbon chain. Chain A is CH2–CH(CH3)–CH2–CH3. Chain B is the butyl side. | A, B (butane) |
| 1.4 | A has 2 prefixes (butoxy at 1, methyl at 2). B has 1 prefix ((2-methylbutyl)oxy). | keep A [P-45.2.1] |
| 2.1 | {1,2} < {3,4}. | |
| 5.1 | "butoxy" comes before "methyl". | |
| 6 | Assemble the name. | **1-butoxy-2-methylbutane** |
