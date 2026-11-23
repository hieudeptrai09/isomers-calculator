# Naming alkanes (IUPAC 2013): algorithm

Source: *Nomenclature of Organic Chemistry. IUPAC Recommendations and Preferred Names 2013* (Favre & Powell), file `iupac blue book.pdf`.

- References are written as `[rule code, p.N]`.
- `p.N` is the **PDF page number** of that file. This version has no printed page numbers.
- The algorithm produces the **Preferred IUPAC Name (PIN)** of an unlabelled alkane (no isotopes and no stereodescriptors).

---

## Input / Output

- **Input:** an acyclic, saturated hydrocarbon CₙH₂ₙ₊₂, given as a tree of carbon atoms. This class is generically called "alkane" [P-21.2.1, p.145].
- **Output:** its PIN, for example `3-ethyl-2-methylhexane`.

---

## Step 0: Trivial case

```
IF n = 1 THEN
    name := "methane"                                   [P-21.1.1.2, p.144]
    STOP
```

---

## Step 1: Choose the principal chain

```
1.1  C := all chains that have the greatest number of carbon atoms
     (chain length is the first criterion; unsaturation and
      heteroatoms do not apply to alkanes)              [P-44.3 (b), p.399; P-44.3.2, p.399–400;
                                                         P-61.2.1, p.503–504]

1.2  IF |C| = 1 THEN go to Step 2.

1.3  The criteria of P-44.4.1 (a)–(l) concern multiple bonds, heteroatoms,
     indicated hydrogen, isotopes and stereo. None of them decides for a
     plain alkane, so the choice passes to P-45.          [P-44.4.1, p.401; P-44.0 Note 1, p.374;
                                                           P-45.0, p.413]
     (Multiplicative nomenclature is not used for alkanes. [P-45.1.1, p.413])

1.4  Keep only the chains with the MAXIMUM NUMBER of substituent prefixes.
     (Each prefix counts once, so "dimethyl" counts as 2.)   [P-45.2.1, p.415]
     e.g. 3-ethyl-2-methylhexane, not 3-(propan-2-yl)hexane  [P-45.2.1 ex.(7), p.416]
     IF one chain remains THEN go to Step 2.

1.5  Number each remaining chain with Step 2. Keep only the chains whose
     substituent locant set is LOWEST.                     [P-45.2.2, p.417]
     (Compare the sets with the rule in Step 2.1.)         [P-14.3.5, p.74]
     IF one chain remains THEN go to Step 2.

1.6  Build the full name for each remaining chain (Steps 2–6). Keep only the
     chains whose locants are LOWEST when read IN ORDER OF CITATION in the
     name.                                                 [P-45.2.3, p.419]
     e.g. 5-butyl-8-ethyl-3-methyl-6-propyldecane: "5,8,3,6" is lower than
          "6,3,8,5" in 6-butyl-3-ethyl-8-methyl-5-propyldecane
                                                            [P-45.2.3 ex.(13), p.422]
     IF one chain remains THEN go to Step 2.

1.7  Keep the chain whose name is EARLIER in alphanumerical order.
                                                           [P-45.5, p.424; P-14.5, p.80]

1.8  ELSE the remaining chains are equivalent by symmetry. Pick any of them.
```

---

## Step 2: Number the principal chain

The chain is numbered from one end to the other with arabic numbers [P-21.2.1, p.145]. Choose the end to start from as follows.

```
     Criteria P-14.4 (a)–(e) do not apply to an alkane: there is no fixed
     numbering, heteroatom, indicated hydrogen, suffix or unsaturation.
                                                           [P-14.4, p.75–77; P-61.1, p.503]

2.1  Choose the direction that gives the LOWEST LOCANT SET to all substituent
     prefixes taken together, with each prefix counted once.
                                                           [P-14.4 (f), p.77; P-61.1 (g), p.503]
     "Lowest" means: sort each set in increasing order, compare the sets term
     by term, and take the set with the lower term at the first point of
     difference.                                           [P-14.3.5, p.74]
     e.g. {2,2,4} < {2,4,4}  →  2,2,4-trimethylpentane

2.2  IF it is still a tie THEN give the lower locant to the prefix CITED FIRST
     in the name (alphanumerical order, see Step 5). If a choice still
     remains, compare the locants in order of citation.
                                                           [P-14.4 (g), p.77; P-61.1 (g), p.503]
     e.g. 3-ethyl-5-methylheptane (not 5-ethyl-3-methylheptane)

2.3  ELSE both directions are equivalent by symmetry.
     (The tie-breakers for isotopes and stereo are P-14.4 (i),(j), p.78–79.
      They are out of scope here.)
```

---

## Step 3: Name each substituent (side chain)

Repeat this step for every branch attached to the principal chain. If a branch has branches of its own, name those the same way (this step is recursive).

```
3.1  IF branch = –C(CH3)3 THEN
         name := "tert-butyl"
         (a retained preferred prefix that may not be substituted)
                                                           [P-29.6.1, p.312–313; P-29.4.1, p.310]

3.2  Choose the substituent's own principal chain. It must contain the
     attachment atom (the atom with the free valence).
     a) Take the LONGEST chain.                            [P-29.4.1, p.310; P-44.3, p.399]
        e.g. pentan-2-yl, not 1-methylbutyl                [P-29.4.1, p.310]
     b) IF tied: give the free valence the LOWEST locant.  [P-29.3.2.2, p.304; P-44.4.1.9, p.407]
     c) IF still tied: apply the criteria of Step 1.4–1.7 to the substituent.
                                                           [P-29.4.1, p.310; P-45.2, p.415]

3.3  Number the substituent chain.
     a) The free valence gets the lowest possible locant.  [P-29.3.2.2, p.304]
     b) Then give the lowest locants to the substituent's own branches.
                                                           [P-29.4.1, p.310]
        e.g. 2-methylpentan-3-yl (not 4-methylpentan-3-yl) [P-29.4.1, p.310–311]

3.4  Form the name of the substituent:
     IF the free valence is at the end of the chain (locant 1) THEN
         "alkyl" type: replace "-ane" with "-yl". Locant 1 is omitted.
         e.g. methyl, ethyl, propyl, butyl, 2-methylbutyl
                                                           [P-29.2 (1), p.301; P-29.3.2.1, p.303;
                                                            P-57.1.1.1, p.469–470]
     ELSE
         "alkanyl" type: drop the final "e" of the alkane name, then add
         "-<locant>-yl".
         e.g. propan-2-yl, butan-2-yl, pentan-3-yl, 2-methylbutan-2-yl
                                                           [P-29.2 (2), p.301; P-29.3.2.2, p.304;
                                                            P-57.1.1.1, p.469–470]
     Any branches on the substituent are written in front of it, as in
     Steps 4–6.                                            [P-29.4.1, p.310; P-29.5.1, p.312]

3.5  Do NOT use the old names isopropyl, isobutyl, sec-butyl, isopentyl,
     tert-pentyl or neopentyl in a PIN. Use propan-2-yl, 2-methylpropyl,
     butan-2-yl, 3-methylbutyl, 2-methylbutan-2-yl and 2,2-dimethylpropyl.
                                                           [P-29.6.2.2, p.314; P-29.6.3, p.316]
```

---

## Step 4: Group identical substituents and add multiplying prefixes

```
4.1  For each distinct substituent, collect all its locants. Cite every locant,
     repeating a locant when it occurs twice (e.g. 2,2-dimethyl).
                                                           [P-14.3.3, p.70]
     The cases in which a locant may be omitted (P-14.3.4) never apply to
     branched alkanes. The PINs keep their locants:
     2-methylpropane, 2,2-dimethylpropane.                 [P-14.3.4, p.70–74; P-61.2.1, p.504]

4.2  IF count = 1 THEN no prefix ("mono" is not used).     [P-14.2.1.1.2, p.69]

4.3  ELSE IF the substituent is SIMPLE (unsubstituted, e.g. methyl, ethyl,
            tert-butyl) THEN
         use di, tri, tetra, penta, ...                    [P-16.3.3 (b), p.124–125; P-14.2.1, p.68–69]
         e.g. 2,2,4-trimethyl, 3,3-diethyl
         IF the simple substituent
              • contains a locant (e.g. propan-2-yl), OR
              • starts with a multiplying term (e.g. dodecyl, tridecyl), OR
              • starts with "dec" (decyl)
         THEN put it in parentheses: di(propan-2-yl), di(dodecyl), tri(decyl)
                                                           [P-16.3.4 (a),(c),(d), p.125–126]

4.4  ELSE (the substituent is SUBSTITUTED, i.e. a compound or complex prefix)
         use bis, tris, tetrakis, ... and put the substituent in parentheses
         e.g. 4,4-bis(2-methylpropyl)
                                                           [P-16.3.5 (a), p.126; P-14.2.2, p.69;
                                                            P-16.5.1.1, p.129]
```

---

## Step 5: Order the prefixes (alphanumerical order)

Substituent prefixes are detachable and alphabetized [P-15.1.5.3, p.91; P-14.5, p.80].

```
5.1  For a SIMPLE prefix, alphabetize on the substituent name and IGNORE the
     multiplying prefix (di, tri, ...).                    [P-14.5.1, p.80–81]
     e.g. 3-ethyl-2,2-dimethyl…  ("e" < "m"; "di" ignored)

5.2  For a COMPOUND or COMPLEX prefix, the name starts at the FIRST letter of
     its complete name, including any multiplying prefix inside it.
                                                           [P-14.5.2, p.81]
     e.g. 7-(2,4-dimethylpentyl)-5-ethyltridecane          [P-14.5.2, p.81]
          ("dimethylpentyl" sorts under "d")

5.3  Compare Roman letters first. Look at italic letters (tert) only if the
     Roman letters are identical.                          [P-14.5.3, p.81; P-14.5, p.80]
     e.g. butyl < tert-butyl  (4-butyl-4-tert-butyl…)     [P-14.5.1, p.81]
          butan-2-yl < butyl  (5-(butan-2-yl)-5-butylhentriacontane)
                                                           [P-14.5.1, p.81]

5.4  IF two prefixes have identical letters THEN the one with the LOWER locant
     at the first point of difference comes first.        [P-14.5.4, p.82]
     e.g. (2-methylbutyl) before (3-methylbutyl);
          (pentan-2-yl) before (pentan-3-yl)
```

---

## Step 6: Build the name

```
6.1  Parent name from the number N of carbons in the principal chain:
     N = 1..4  → methane, ethane, propane, butane (retained names)
                                                           [P-21.1.1.2, p.144; P-21.2.1, p.145]
     N ≥ 5     → numerical term + "ane", with the final "a" of the term
                 elided                                    [P-21.2.1, p.145; Table 1.4, P-14.2.1, p.69]
                 pentane, hexane, heptane, octane, nonane, decane, undecane,
                 dodecane, …, icosane (not eicosane), henicosane, docosane,
                 tricosane, …, triacontane, …
     Build compound terms from the digits in reverse order (units first):
       1 → "hen" (but 11 = "undeca"), 2 → "do",
       elide the "i" of "icosa" after a vowel (docosa, tricosa)
                                                           [P-14.2.1.1.1, p.69; P-14.2.1.2, p.69]

6.2  name := [prefix_1]-[prefix_2]-…-[prefix_k][parent]
     where each prefix is  <locants>-<multiplier><substituent>,
     taken in the order from Step 5.

6.3  Punctuation:
     • Use commas between locants: 2,2,4-               [P-16.2.1 (a), p.122]
     • Use a hyphen between a locant and letters, and after a ")" that is
       followed by a locant.                             [P-16.2.4.1 (a),(b), p.123]
     • Put NO hyphen between bis/tris/… and "(": bis(2-methylpropyl)
                                                         [P-16.2.4.2, p.123]
     • Use no spaces, and write the name in lower case. [P-16.2.5, p.123; P-16.0, p.122]

6.4  Enclosing marks:
     • Put parentheses around compound and complex prefixes, and around simple
       prefixes that carry a locant, e.g. 5-(butan-2-yl)
                                                         [P-16.5.1.1, p.129; P-16.5.1.3, p.130]
     • Nest the marks as ( ) → [ ] → { } → ( ) …        [P-16.5.4, p.134; P-16.5.3.1, p.134]

6.5  Do not elide the final vowel of a multiplier before a substituent name:
     "tetraethyl", not "tetrethyl".                      [P-16.7.2 (e), p.138]

6.6  Enclosing marks must not be omitted in a PIN.       [P-16.5, p.129]
```

---

## Worked example

Structure: `CH3–CH(CH3)–CH(CH2CH3)–CH2–CH2–CH3`

| Step | Action | Result |
|---|---|---|
| 1.1 | The longest chains have 6 carbons. Chain A runs through the isopropyl end. Chain B runs through the ethyl group. | A, B (hexane) |
| 1.4 | A has 2 prefixes (methyl, ethyl). B has 1 prefix (propan-2-yl). | keep A [P-45.2.1] |
| 2.1 | Numbering from the isopropyl end gives {2,3}. Numbering from the other end gives {4,5}. | {2,3} [P-14.4 (f)] |
| 3.4 | The branches are methyl (C2) and ethyl (C3). | |
| 5.1 | "ethyl" comes before "methyl". | ethyl, methyl |
| 6 | Assemble the name. | **3-ethyl-2-methylhexane** (matches P-45.2.1 ex.(7), p.416) |
