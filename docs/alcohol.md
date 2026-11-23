# Naming saturated alcohols with one OH (IUPAC 2013): algorithm

Source: _Nomenclature of Organic Chemistry. IUPAC Recommendations and Preferred Names 2013_ (Favre & Powell), file `iupac blue book.pdf`.

- References are written as `[rule code, p.N]`.
- `p.N` is the **PDF page number** of that file. This version has no printed page numbers.
- The algorithm produces the **Preferred IUPAC Name (PIN)** of an unlabelled alcohol (no isotopes and no stereodescriptors).

---

## Input / Output

- **Input:** an acyclic, saturated compound CₙH₂ₙ₊₁OH (n ≥ 1), given as a tree of carbon atoms. Exactly one carbon carries one –OH group. All C–C bonds are single.
- **Output:** its PIN, for example `4-methylpentan-2-ol`.

**How the OH is expressed.** Hydroxy compounds rank above hydrocarbons in the seniority of classes (class 17 in Table 4.1). So the –OH is the **principal characteristic group** and is written as the suffix **"-ol"**, never as the prefix "hydroxy" [P-41 Table 4.1, p.360–361; P-33.2.1, p.345; P-63.1.2 (1), p.533–534].

Substitutive names are the PINs. Functional class names (`tert-butyl alcohol`) and retained names are not [P-63.1, p.532; P-63.1.2, p.534].

---

## Step 0: Trivial case

```
IF n = 1 THEN
    name := "methanol"                                  [P-63.1.2, p.534; P-14.3.4.2 (a), p.71]
    STOP
```

---

## Step 1: Choose the principal chain

```
1.1  The principal chain MUST CONTAIN the carbon that bears the OH. The
     parent must have the maximum number of principal characteristic
     groups, here 1 > 0. This comes BEFORE chain length.  [P-44.1.1, p.374; P-44.1, p.374;
                                                           P-63.1.2 (1), p.534]
     C := all chains that pass through (or end at) the C–OH carbon.

1.2  Keep only the chains in C with the greatest number of carbon atoms.
                                                           [P-44.3 (b), p.399; P-44.3.2, p.399–400;
                                                            P-44.1.4, p.377]
     e.g. HO–CH2–CH(CH2CH3)–CH2CH2CH3 → 2-ethylpentan-1-ol.
          The 6-carbon chain ethyl–CH–propyl does not contain the C–OH
          carbon, so it is not allowed.

1.3  IF one chain remains THEN go to Step 2.

1.4  Keep only the chains that give the OH suffix the LOWEST locant.
                                                           [P-44.4.1 (h), p.401; P-44.4.1.8, p.407]
     (With one OH on an acyclic tree, every longest chain through the C–OH
      carbon gives the OH the same lowest locant, so this criterion never
      decides here. It is listed because it comes before P-45 in the book's
      order.)

1.5  The other criteria of P-44.4.1 (multiple bonds, heteroatoms, isotopes,
     stereo) do not apply, so the choice passes to P-45.  [P-44.4.1, p.401; P-44.0 Note 1, p.374;
                                                           P-45.0, p.413]

1.6  Keep only the chains with the MAXIMUM NUMBER of substituent prefixes.
     (Each prefix counts once, so "dimethyl" counts as 2.)   [P-45.2.1, p.415]
     e.g. 4-ethyl-5-methylhexan-1-ol, not 4-(propan-2-yl)hexan-1-ol
          (see the worked example)
     IF one chain remains THEN go to Step 2.

1.7  Number each remaining chain with Step 2. Keep only the chains whose
     substituent locant set is LOWEST.                     [P-45.2.2, p.417; P-14.3.5, p.74]
     IF one chain remains THEN go to Step 2.

1.8  Keep only the chains whose prefix locants are LOWEST when read IN ORDER
     OF CITATION in the full name (Steps 2–6).              [P-45.2.3, p.419]
     IF one chain remains THEN go to Step 2.

1.9  Keep the chain whose name is EARLIER in alphanumerical order.
                                                           [P-45.5, p.424; P-14.5, p.80]

1.10 ELSE the remaining chains are equivalent by symmetry. Pick any of them.
```

---

## Step 2: Number the principal chain

The chain is numbered from one end to the other [P-21.2.1, p.145]. Choose the end to start from as follows.

```
     Criteria P-14.4 (a),(b) (fixed numbering, indicated hydrogen) do not
     apply.                                                [P-14.4, p.75; P-61.1, p.503]

2.1  Choose the direction that gives the OH suffix the LOWEST locant.
     This beats the substituent locants.                   [P-14.4 (c), p.76; P-61.1 (d), p.503;
                                                            P-63.1.2 (1), p.534]
     e.g. 4-methylpentan-2-ol (not 2-methylpentan-4-ol)
     IF the OH is in the exact middle of the chain (same locant from both
     ends), continue with 2.2.

     (Criteria P-14.4 (d),(e) (added hydrogen, ene/yne) do not apply to a
      saturated compound.)                                 [P-14.4 (d),(e), p.76]

2.2  Choose the direction that gives the LOWEST LOCANT SET to all substituent
     prefixes taken together.                              [P-14.4 (f), p.77; P-61.1 (g), p.503]
     "Lowest" means: compare the sorted sets term by term and take the set
     with the lower term at the first point of difference.  [P-14.3.5, p.74]
     e.g. 2-methylpentan-3-ol (not 4-methylpentan-3-ol)

2.3  IF it is still a tie THEN give the lower locant to the prefix CITED FIRST
     in the name (Step 5), then compare the locants in order of citation.
                                                           [P-14.4 (g), p.77; P-61.1 (g), p.503]
     e.g. 3-ethyl-5-methylheptan-4-ol (not 5-ethyl-3-methylheptan-4-ol)

2.4  ELSE both directions are equivalent by symmetry.
     (The isotope and stereo tie-breakers P-14.4 (i),(j), p.78–79, are out of
      scope here.)
```

---

## Step 3: Name each substituent (side chain)

The C–OH carbon is always in the principal chain (Step 1.1), so every substituent is a **saturated alkyl group** without OH. Name each branch exactly as for alkanes. If a branch has branches of its own, name those the same way (this step is recursive).

```
3.1  IF branch = –C(CH3)3 THEN
         name := "tert-butyl"
         (a retained preferred prefix that may not be substituted)
                                                           [P-29.6.1, p.312–313; P-57.1.2, p.470]

3.2  Choose the substituent's own principal chain. It must contain the
     attachment atom (the atom with the free valence).
     a) Take the LONGEST chain.                            [P-29.4.1, p.310; P-44.3, p.399]
        e.g. pentan-2-yl, not 1-methylbutyl                [P-29.4.1, p.310]
     b) IF tied: give the free valence the LOWEST locant.  [P-29.3.2.2, p.304; P-44.4.1.9, p.407]
     c) IF still tied: apply P-45.2 (Steps 1.6–1.9) to the substituent.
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

3.5  Do NOT use the old names isopropyl, isobutyl, sec-butyl, isopentyl,
     tert-pentyl or neopentyl in a PIN. Use propan-2-yl, 2-methylpropyl,
     butan-2-yl, 3-methylbutyl, 2-methylbutan-2-yl and 2,2-dimethylpropyl.
                                                           [P-29.6.2.2, p.314; P-29.6.3, p.316;
                                                            P-57.1.4, p.471]
```

---

## Step 4: Group identical substituents and add multiplying prefixes

```
4.1  For each distinct substituent, collect all its locants. Cite every locant,
     repeating a locant when it occurs twice (e.g. 2,2-dimethyl).
                                                           [P-14.3.3, p.70]

4.2  IF count = 1 THEN no prefix ("mono" is not used).     [P-14.2.1.1.2, p.69]

4.3  ELSE IF the substituent is SIMPLE (unsubstituted, e.g. methyl, ethyl,
            tert-butyl) THEN
         use di, tri, tetra, penta, ...                    [P-16.3.3 (b), p.124–125; P-14.2.1, p.68–69]
         e.g. 2,2-dimethyl, 3,3-diethyl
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

Only the substituent prefixes are alphabetized. The suffix "-ol" always stays at the end [P-15.1.5.3, p.91; P-14.5, p.80].

```
5.1  For a SIMPLE prefix, alphabetize on the substituent name and IGNORE the
     multiplying prefix (di, tri, ...).                    [P-14.5.1, p.80–81]
     e.g. 3-ethyl-2,2-dimethyl…  ("e" < "m"; "di" ignored)

5.2  For a COMPOUND or COMPLEX prefix, the name starts at the FIRST letter of
     its complete name, including any multiplying prefix inside it.
                                                           [P-14.5.2, p.81]
     e.g. 7-(2,4-dimethylpentyl)-5-ethyl…  ("dimethylpentyl" sorts under "d")

5.3  Compare Roman letters first. Look at italic letters (tert) only if the
     Roman letters are identical.                          [P-14.5.3, p.81; P-14.5, p.80]
     e.g. butyl < tert-butyl;  butan-2-yl < butyl          [P-14.5.1, p.81]

5.4  IF two prefixes have identical letters THEN the one with the LOWER locant
     at the first point of difference comes first.        [P-14.5.4, p.82]
     e.g. (2-methylbutyl) before (3-methylbutyl)
```

---

## Step 6: Build the name

```
6.1  Parent hydride name from the number N of carbons in the principal chain:
     N = 1..4  → methane, ethane, propane, butane (retained names)
                                                           [P-21.1.1.2, p.144; P-21.2.1, p.145]
     N ≥ 5     → numerical term + "ane": pentane, hexane, …, decane, undecane,
                 dodecane, …, icosane, henicosane, docosane, …
                                                           [P-21.2.1, p.145; P-14.2.1, p.69;
                                                            P-14.2.1.2, p.69]

6.2  Add the suffix "ol":
     • Elide the final "e" of the alkane name, because "ol" starts with a
       vowel: propane → propan…                            [P-16.7.1 (a), p.137]
     • Put the OH locant immediately before "ol":          [P-14.3.2, p.70; P-63.1.2, p.534]
           <stem>an-<locant>-ol
           propan-1-ol, propan-2-ol, butan-2-ol, pentan-3-ol
     • Omit the locant ONLY in:
           methanol  (substituted mononuclear parent)      [P-14.3.4.2 (a), p.71]
           ethanol   (monosubstituted 2-atom chain)        [P-14.3.4.2 (b), p.71]
       Methanol and ethanol can never carry alkyl prefixes here, because any
       alkyl group would make the chain longer (Step 1.2). Every other name
       keeps the locant, including "1".                    [P-14.3.3, p.70]
           e.g. propan-1-ol, 2-methylpropan-2-ol (PIN)     [P-63.1.2, p.534]

6.3  name := [prefix_1]-[prefix_2]-…-[prefix_k][parent stem]-<locant>-ol
     where each prefix is  <locants>-<multiplier><substituent>,
     taken in the order from Step 5.

6.4  Punctuation:
     • Use commas between locants: 2,2-                  [P-16.2.1 (a), p.122]
     • Use a hyphen between a locant and letters (both sides of an inner
       locant: pentan-2-ol), and after a ")" that is followed by a locant.
                                                         [P-16.2.4.1 (a),(b), p.123]
     • Put NO hyphen between bis/tris/… and "(".         [P-16.2.4.2, p.123]
     • Use no spaces, and write the name in lower case. [P-16.2.5, p.123; P-16.0, p.122]

6.5  Enclosing marks:
     • Put parentheses around compound and complex prefixes, and around simple
       prefixes that carry a locant, e.g. 4-(propan-2-yl).
                                                         [P-16.5.1.1, p.129; P-16.5.1.3, p.130]
     • Nest the marks as ( ) → [ ] → { }.                [P-16.5.4, p.134; P-16.5.3.1, p.134]
     • Enclosing marks are never omitted in a PIN.       [P-16.5, p.129]

6.6  Do not elide the final vowel of a multiplier before a substituent name:
     "tetramethyl", not "tetrmethyl".                    [P-16.7.2 (e), p.138]
```

---

## Worked examples

**1. HO–CH2–CH2–CH2–CH(CH2CH3)–CH(CH3)2**

| Step | Action | Result |
|---|---|---|
| 1.1 | The chain must contain C1 (the CH2–OH carbon). | |
| 1.2 | The longest chains from C1 have 6 C. Chain A goes C1–C4, then into the isopropyl group. Chain B goes C1–C4, then into the ethyl group. | A, B (hexane) |
| 1.6 | A has 2 prefixes (ethyl at 4, methyl at 5). B has 1 prefix (propan-2-yl at 4). | keep A [P-45.2.1] |
| 2.1 | The OH gets locant 1 when numbering starts from the CH2OH end. | OH at 1 |
| 5.1 | "ethyl" comes before "methyl". | |
| 6 | Assemble the name. | **4-ethyl-5-methylhexan-1-ol** |

**2. CH3–CH(CH3)–CH2–CH(OH)–CH3**

| Step | Action | Result |
|---|---|---|
| 1.2 | The longest chain through the C–OH carbon has 5 C. | pentane |
| 2.1 | The OH is at 2 from the right end and at 4 from the left. Take 2, even though the methyl then gets 4. | OH at 2, methyl at 4 [P-14.4 (c)] |
| 6 | Assemble the name. | **4-methylpentan-2-ol** |

**3. (CH3)3C–OH**

| Step | Action | Result |
|---|---|---|
| 1.2 | The longest chain through the C–OH carbon is CH3–C–CH3, with 3 C. | propane |
| 2.1 | The OH is at 2 from either end. | |
| 2.2 | The methyl is at 2 from either end. | |
| 6 | Assemble the name. | **2-methylpropan-2-ol** (book example, P-63.1.2, p.534; not "tert-butyl alcohol") |
