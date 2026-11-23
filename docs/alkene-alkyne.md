# Naming alkenes and alkynes with one multiple bond (IUPAC 2013): algorithm

Source: _Nomenclature of Organic Chemistry. IUPAC Recommendations and Preferred Names 2013_ (Favre & Powell), file `iupac blue book.pdf`.

- References are written as `[rule code, p.N]`.
- `p.N` is the **PDF page number** of that file. This version has no printed page numbers.
- The algorithm produces the **Preferred IUPAC Name (PIN)**. There is one deliberate exception (see Step 0).
- No isotopes and no stereodescriptors (no E/Z, R/S).

---

## Input / Output

- **Input:** an acyclic hydrocarbon given as a tree of carbon atoms that contains **exactly one** C=C **or exactly one** C≡C. All other C–C bonds are single.
  - Alkene: CₙH₂ₙ, n ≥ 2. Alkyne: CₙH₂ₙ₋₂, n ≥ 2.
- **Output:** its name, for example `4-methylpent-2-ene` or `3-methylidenehexane`.

The multiple bond can end up in one of three places. Steps 1 and 3 decide which one applies:

| Case | Where the multiple bond is | How it appears in the name | Example |
|---|---|---|---|
| **A** | inside the principal chain | ending `-ene` / `-yne` | `hex-2-ene` |
| **B** | between a chain atom and a substituent (C=C only) | prefix `-ylidene` | `3-methylidenehexane` |
| **C** | inside a substituent | prefix `-en-…-yl` / `-yn-…-yl` | `4-ethenylheptane` |

A triple bond can never be case B. An inner carbon of a chain already uses 2 bonds for the chain, so it has room for at most a double bond to a substituent. A carbon at the end of the chain that is triple-bonded to a substituent would simply make the chain longer.

---

## Step 0: Trivial cases

```
IF the compound is CH2=CH2 THEN name := "ethene"                [P-14.3.4.2 (d), p.71–72]
IF the compound is HC≡CH   THEN name := "ethyne"
     Note: the book makes "acetylene" the PIN               [P-31.1.2.1, p.320; P-14.3.4.2 (d), p.72]
     This system uses the systematic name "ethyne" instead, built by
     P-31.1.1.1 (p.319), so that all names follow one pattern.
     (The book itself uses this stem in "fluoroethyne (PIN)", p.320.)
STOP
```

---

## Step 1: Choose the principal chain

```
1.1  C := all chains that have the greatest number of carbon atoms.
     Chain LENGTH comes first. Unsaturation comes second.   [P-44.3 (b), p.399; P-44.3.2, p.399–400;
                                                             P-61.2.1, p.503–504]
     e.g. octane is senior to hept-1-ene                    [P-44.3.2 ex.(3), p.400]
     e.g. 3-methylidenehexane, not 2-ethylpent-1-ene        [P-61.2.1, p.504]

1.2  IF |C| = 1 THEN go to Step 2.

1.3  Keep only the chains that CONTAIN the multiple bond (the "greater number
     of multiple bonds": 1 > 0).                            [P-44.4.1 (a), p.401; P-44.4.1.1, p.401–402]
     • A double bond to a "ylidene" substituent (case B) is NOT in the chain.
     • IF no chain in C contains the multiple bond, keep all of C.
     (Criterion P-44.4.1 (b), "more double bonds", cannot decide here,
      because every remaining chain has the same single bond.) [P-44.4.1.2, p.402]
     IF one chain remains THEN go to Step 2.

1.4  IF the remaining chains contain the multiple bond THEN
         number each chain as in Step 2.1 and keep only the chains where the
         -ene/-yne gets the LOWEST locant.                 [P-44.4.1 (j), p.401; P-44.4.1.10, p.408;
                                                            P-44.4.1.10.1, p.408]
     IF one chain remains THEN go to Step 2.

1.5  The remaining criteria of P-44.4.1 (isotopes, stereo) do not apply, so
     the choice passes to P-45.                             [P-44.0 Note 1, p.374; P-45.0, p.413]

1.6  Keep only the chains with the MAXIMUM NUMBER of substituent prefixes.
     (Each prefix counts once, so "dimethyl" counts as 2.)   [P-45.2.1, p.415]
     e.g. 3-ethyl-2-methylhexane, not 3-(propan-2-yl)hexane  [P-45.2.1 ex.(7), p.416]
     IF one chain remains THEN go to Step 2.

1.7  Keep only the chains with the LOWEST substituent locant set (each
     chain numbered by Step 2).                            [P-45.2.2, p.417; P-14.3.5, p.74]
     IF one chain remains THEN go to Step 2.

1.8  Keep only the chains whose locants are LOWEST when read IN ORDER OF
     CITATION in the full name (Steps 2–6).                 [P-45.2.3, p.419]
     IF one chain remains THEN go to Step 2.

1.9  Keep the chain whose name is EARLIER in alphanumerical order.
                                                           [P-45.5, p.424; P-14.5, p.80]

1.10 ELSE the remaining chains are equivalent by symmetry. Pick any of them.
```

Example for 1.3: CH3CH2CH2–C(=CH–CH2CH3)–CH2CH2CH3. Two chains have 7 carbons: propyl–C–propyl, and propyl–C=CH–CH2CH3. Only the second contains the C=C, so the name is **4-propylhept-3-ene**, not 4-propylideneheptane.

---

## Step 2: Number the principal chain

The chain is numbered from one end to the other [P-21.2.1, p.145]. Choose the end to start from as follows.

```
     Criteria P-14.4 (a)–(d) do not apply: there is no fixed numbering,
     heteroatom, indicated hydrogen or suffix.             [P-14.4, p.75–76; P-61.1, p.503]

2.1  IF the multiple bond is in the chain (case A) THEN
         choose the direction that gives the multiple bond the LOWEST locant.
         This beats the substituent locants.               [P-14.4 (e)(i), p.76; P-31.1.1.1, p.319;
                                                            P-61.1 (f), p.503]
         e.g. 4-methylpent-2-ene (not 2-methylpent-3-ene)
         IF the bond is in the middle of the chain (same locant from both
         ends), continue with 2.2.

2.2  Choose the direction that gives the LOWEST LOCANT SET to all substituent
     prefixes taken together. This includes ylidene and unsaturated prefixes.
                                                           [P-14.4 (f), p.77; P-61.1 (g), p.503]
     "Lowest" means: compare the sorted sets term by term and take the set
     with the lower term at the first point of difference.  [P-14.3.5, p.74]
     e.g. 3-methylidenehexane (not 4-)                      [P-61.2.1, p.504]

2.3  IF it is still a tie THEN give the lower locant to the prefix CITED FIRST
     in the name (Step 5), then compare the locants in order of citation.
                                                           [P-14.4 (g), p.77; P-61.1 (g), p.503]

2.4  ELSE both directions are equivalent by symmetry.
     (The isotope and stereo tie-breakers P-14.4 (i),(j), p.78–79, are out of
      scope here.)
```

---

## Step 3: Name each substituent (side chain)

Repeat this step for every branch. If a branch has branches of its own, name those the same way (this step is recursive). Only one substituent in the whole compound can be unsaturated (case B or case C). All the others are saturated alkyl groups.

### 3A. Saturated substituent with a single-bond attachment (as for alkanes)

```
3A.1 IF branch = –C(CH3)3 THEN name := "tert-butyl"         [P-29.6.1, p.312–313; P-57.1.2, p.470]

3A.2 Choose the substituent chain. It must contain the attachment atom.
     a) Take the LONGEST chain.                            [P-29.4.1, p.310; P-44.3, p.399]
     b) IF tied: give the free valence the LOWEST locant.  [P-29.3.2.2, p.304; P-44.4.1.9, p.407]
     c) IF still tied: apply P-45.2 (Steps 1.6–1.9).       [P-29.4.1, p.310; P-45.2, p.415]

3A.3 Numbering: the free valence gets the lowest locant, then the branches
     get the lowest locants.                               [P-29.3.2.2, p.304; P-29.4.1, p.310–311]

3A.4 IF the free valence is at position 1 THEN use the "alkyl" form:
         methyl, ethyl, propyl, 2-methylbutyl              [P-29.2 (1), p.301; P-29.3.2.1, p.303;
                                                            P-57.1.1.1, p.469–470]
     ELSE use the "alkanyl" form:
         propan-2-yl, butan-2-yl, 2-methylbutan-2-yl       [P-29.2 (2), p.301; P-29.3.2.2, p.304]

3A.5 Do NOT use isopropyl, isobutyl, sec-butyl, isopentyl, tert-pentyl or
     neopentyl.                                            [P-29.6.2.2, p.314; P-29.6.3, p.316;
                                                            P-57.1.3–P-57.1.4, p.470–471]
```

### 3B. Substituent attached to the chain by the DOUBLE bond (case B, "ylidene")

The double bond itself is the attachment, so the substituent has no other multiple bond and is otherwise saturated.

```
3B.1 Use the suffix "ylidene". It shows attachment by a double bond.
                                                           [P-29.2, p.301; P-32.0, p.339]

3B.2 Choose and number the substituent chain exactly as in 3A.2–3A.3.
     The atom with the double free valence gets the lowest locant.
                                                           [P-29.3.2.2, p.304; P-29.4.1, p.310]

3B.3 IF the free valence is at position 1 THEN use the "alkylidene" form:
         =CH2 → methylidene, =CH–CH3 → ethylidene, =CH–CH2CH3 → propylidene
                                                           [P-29.3.2.1, p.303–304; P-57.1.1.1, p.470]
     ELSE use the "alkanylidene" form:
         =C(CH3)2 → propan-2-ylidene, =C(CH3)CH2CH3 → butan-2-ylidene,
         =C(CH2CH3)2 → pentan-3-ylidene                    [P-29.3.2.2, p.304; P-29.4.1, p.310]
     Do NOT use "isopropylidene" in a PIN.                 [P-29.6.2.2, p.314; P-57.1.3, p.470–471]
```

### 3C. Substituent that CONTAINS the double or triple bond (case C)

```
3C.1 Choose the substituent chain. It must contain the attachment atom.
     a) Take the LONGEST chain, whether or not it holds the multiple bond.
                                                           [P-32.1.1, p.339; P-57.1.6.2 (1), p.474]
        e.g. non-1-en-4-yl, not 1-pentylbut-3-en-1-yl      [P-32.1.1, p.340]
     b) IF tied: keep the chains that contain the multiple bond.
                                                           [P-44.4.1 (a), p.401]
     c) IF tied: give the free valence the LOWEST locant.  [P-44.4.1 (i), p.401; P-32.1.1 (1), p.339]
     d) IF tied: give the multiple bond the LOWEST locant. [P-44.4.1 (j), p.401; P-32.1.1, p.340]
     e) IF still tied: apply P-45.2 (Steps 1.6–1.9).       [P-45.2, p.415]
     • IF the chosen chain does NOT contain the multiple bond, the multiple
       bond lies in a branch of this substituent. Name the substituent
       as a saturated group (3A) and apply 3B or 3C recursively to that
       branch.

3C.2 Number the substituent chain:
     1st: the free valence gets the LOWEST locant
     2nd: the multiple bond gets the LOWEST locant
     3rd: the branches get the lowest locants              [P-32.1.1 (1), p.339; P-14.4 (c),(e),(f), p.76–77]
     e.g. hept-2-en-4-yl (not hept-5-en-4-yl)              [P-32.1.1, p.340; P-57.1.6.2, p.474]

3C.3 Form the name:
       <alkane stem>-<bond locant>-en-<free-valence locant>-yl
       <alkane stem>-<bond locant>-yn-<free-valence locant>-yl
     Cite the free-valence locant ALWAYS, even when it is "1".
                                                           [P-32.1.1 (1), p.339]
     The final "e" of "ene"/"yne" is elided before "yl".   [P-16.7.1 (a), p.137]
     e.g. prop-2-en-1-yl, but-3-en-1-yl, but-3-en-2-yl, prop-1-en-2-yl,
          but-3-yn-1-yl, prop-2-yn-1-yl, prop-1-yn-1-yl    [P-32.1.1, p.340; P-57.1.6.1, p.473]
     EXCEPTION (2 carbons): no locants. Use ethenyl (CH2=CH–) and
          ethynyl (HC≡C–).                                 [P-32.3, p.343; P-57.1.6.3, p.474;
                                                            P-14.3.4.4, p.72]
     Do NOT use vinyl, allyl or isopropenyl in a PIN.     [P-32.3, p.343; P-57.1.6.3, p.474]
     Any branches on the substituent go in front: e.g. 2-methylprop-2-en-1-yl.
```

---

## Step 4: Group identical substituents and add multiplying prefixes

At most one substituent is unsaturated, so it is never multiplied. Multiplying prefixes are needed only for the saturated substituents.

```
4.1  For each distinct substituent, collect all its locants and cite every one
     (e.g. 2,2-dimethyl).                                  [P-14.3.3, p.70]

4.2  IF count = 1 THEN no prefix ("mono" is not used).     [P-14.2.1.1.2, p.69]

4.3  ELSE IF the substituent is SIMPLE (unsubstituted) THEN use di, tri, tetra, …
                                                           [P-16.3.3 (b), p.124–125; P-14.2.1, p.68–69]
     If it contains a locant, starts with a multiplying term, or starts with
     "dec", put it in parentheses:
     di(propan-2-yl), di(dodecyl), tri(decyl).            [P-16.3.4 (a),(c),(d), p.125–126]

4.4  ELSE (the substituent is substituted) use bis, tris, tetrakis, … with
     parentheses: bis(2-methylpropyl).                    [P-16.3.5 (a), p.126; P-16.5.1.1, p.129]
```

---

## Step 5: Order the prefixes (alphanumerical order)

```
5.1  For a SIMPLE prefix, alphabetize on the substituent name and ignore di/tri/….
     Prefixes with locants inside, such as prop-1-en-2-yl, are still
     simple prefixes. Their inner locants are ignored at this stage.
                                                           [P-14.5.1, p.80–81; P-14.5, p.80]
     e.g. ethenyl < ethyl  ("en…" < "yl…")
          methyl < methylidene

5.2  For a COMPOUND or COMPLEX prefix, alphabetize on the first letter of the
     complete name, including any multiplying prefix inside it
     (e.g. "dimethylpentyl" sorts under "d").              [P-14.5.2, p.81]

5.3  Compare Roman letters first. Look at italics (tert) only if the Roman
     letters are identical: butyl < tert-butyl.            [P-14.5.3, p.81]

5.4  IF two prefixes have identical letters THEN the lower locant at the first
     point of difference comes first: (but-2-en-1-yl) before (but-3-en-1-yl).
                                                           [P-14.5.4, p.82]
```

---

## Step 6: Build the name

```
6.1  Parent hydride:
     Let N = the number of carbons in the principal chain. Take the alkane
     name (methane, ethane, propane, butane, pentane, …, decane, undecane,
     dodecane, …, icosane, henicosane, docosane, …).       [P-21.2.1, p.145; P-14.2.1, p.69]

     IF the multiple bond is in the chain (case A) THEN
         change "ane" to "ene" (C=C) or "yne" (C≡C), and put the LOWER locant
         of the bond immediately before the ending:        [P-31.1.1.1, p.319; P-31.1.2.2.1, p.320;
                                                            P-14.3.2, p.70]
             pent-2-ene, hex-2-ene, but-1-yne, but-2-yne  (not 2-hexene)
         The locant is omitted only for UNSUBSTITUTED ethene, propene and
         propyne (and ethyne, see Step 0).                 [P-14.3.4.2 (d), p.71–72; P-31.1.1.1, p.319]
             Every other chain keeps its locant, e.g. 2-methylprop-1-ene,
             but-1-ene.                                    [P-14.3.3, p.70; P-31.1.1.1, p.319]
     ELSE (case B or C)
         the parent is the plain alkane name (e.g. hexane, heptane).

6.2  name := [prefix_1]-[prefix_2]-…-[prefix_k][parent]
     where each prefix is  <locants>-<multiplier><substituent>,
     taken in the order from Step 5.

6.3  Punctuation:
     • Use commas between locants.                       [P-16.2.1 (a), p.122]
     • Use hyphens between locants and letters (both sides of an inner
       locant: pent-2-ene), and after a ")" that is followed by a locant.
                                                         [P-16.2.4.1 (a),(b), p.123]
     • Put no hyphen between bis/tris and "(".           [P-16.2.4.2, p.123]
     • Use no spaces and lower case.                     [P-16.2.5, p.123; P-16.0, p.122]

6.4  Enclosing marks:
     • Put parentheses around compound and complex prefixes, and around simple
       prefixes that contain locants:
       4-(prop-1-en-2-yl), 3-(propan-2-ylidene), 5-(but-3-en-1-yl).
       Plain names such as methylidene, ethylidene, ethenyl and ethynyl get
       no parentheses.                                   [P-16.5.1.1, p.129; P-16.5.1.3, p.130]
     • Nest the marks as ( ) → [ ] → { }.                [P-16.5.4, p.134]
     • Enclosing marks are never omitted in a PIN.       [P-16.5, p.129]

6.5  Do not elide the final vowel of a multiplier before a substituent name:
     "tetramethyl".                                      [P-16.7.2 (e), p.138]
```

---

## Worked examples

**1. CH3–CH=CH–CH(CH3)–CH3** (case A)

| Step | Action | Result |
|---|---|---|
| 1.1 | The longest chain has 5 C (two equivalent choices through either CH3 of the isopropyl end). | pentane chain |
| 1.3 | The chain contains the C=C. | |
| 2.1 | From the left end, the C=C is at 2. From the right end, it is at 3. Take 2, even though the methyl then gets 4. | C=C at 2, methyl at 4 [P-14.4 (e)] |
| 6 | Assemble the name. | **4-methylpent-2-ene** |

**2. CH2=C(CH2CH3)–CH2CH2CH3** (case B)

| Step | Action | Result |
|---|---|---|
| 1.1 | The longest chain is ethyl–C–propyl, with 6 C. The chain through C=C has only 5 C. | hexane [P-44.3.2] |
| 2.2 | The =CH2 is at 3 from the ethyl end and at 4 from the other end. | 3 |
| 3B | =CH2 is methylidene. | |
| 6 | Assemble the name. | **3-methylidenehexane** (book example, P-61.2.1, p.504) |

**3. CH2=CH–CH(CH2CH2CH3)–CH2CH2CH3** (case C)

| Step | Action | Result |
|---|---|---|
| 1.1 | The longest chain is propyl–CH–propyl, with 7 C. The chain through the vinyl end has 6 C. | heptane |
| 2.2 | The substituent is at 4 from either end. | 4 |
| 3C | CH2=CH– is ethenyl. | |
| 6 | Assemble the name. | **4-ethenylheptane** |

**4. CH3CH2CH2–C(=CH–CH2CH3)–CH2CH2CH3** (equal lengths, Step 1.3)

| Step | Action | Result |
|---|---|---|
| 1.1 | Both chains (propyl–C–propyl and propyl–C=CH–CH2CH3) have 7 C. | 2 candidates |
| 1.3 | Only the second chain contains the C=C. | hept-?-ene |
| 2.1 | The C=C is at 3 from the ethyl end and at 4 from the other end. | 3; propyl at 4 |
| 6 | Assemble the name. | **4-propylhept-3-ene** |
