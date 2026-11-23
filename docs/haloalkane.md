# Naming saturated haloalkanes with one halogen atom (IUPAC 2013): algorithm

Source: _Nomenclature of Organic Chemistry. IUPAC Recommendations and Preferred Names 2013_ (Favre & Powell), file `iupac blue book.pdf`.

- References are written as `[rule code, p.N]`.
- `p.N` is the **PDF page number** of that file. This version has no printed page numbers.
- The algorithm produces the **Preferred IUPAC Name (PIN)** of an unlabelled haloalkane (no isotopes and no stereodescriptors).

---

## Input / Output

- **Input:** an acyclic, saturated compound CₙH₂ₙ₊₁X (n ≥ 1, X = F, Cl, Br or I), given as a tree of carbon atoms. Exactly one carbon carries one halogen atom. All C–C bonds are single.
- **Output:** its PIN, for example `2-chloro-4-methylpentane`.

**How the halogen is expressed.** A halogen atom with its standard bonding number is always expressed in substitutive names by a **prefix**. It is never a suffix:

| X | Prefix |
|---|---|
| F | `fluoro` |
| Cl | `chloro` |
| Br | `bromo` |
| I | `iodo` |

[P-61.3, p.507; P-61.3.1 (1), p.507]

Functional class names (`methyl iodide`, `tert-butyl chloride`, `hexan-2-yl chloride`) are **not** PINs [P-61.3.1 (2), p.507–508].

**Consequence.** The compound has no principal characteristic group. The parent is a plain alkane, and the halogen is treated as one more detachable, alphabetized substituent prefix, just like an alkyl group [P-15.1.5.3, p.91; P-14.5, p.80]. So this procedure is the **alkane procedure** with one extra prefix that can sit either on the principal chain or on a side chain.

---

## Step 0: Trivial case

```
IF n = 1 THEN
    name := <halo prefix> + "methane"
            fluoromethane, chloromethane, bromomethane, iodomethane (PIN)
                                                   [P-61.3.1, p.507; P-14.3.4.2 (a), p.71]
    STOP
```

---

## Step 1: Choose the principal chain

```
1.1  C := all chains that have the greatest number of carbon atoms.
     There is no suffix group, so the chain does NOT have to contain the
     C–X carbon. Length comes first.                      [P-44.3 (b), p.399; P-44.3.2, p.399–400;
                                                           P-61.2.1, p.503–504]
     e.g. CH3CH2CH2–CH(CH2Cl)–CH2CH2CH3 → 4-(chloromethyl)heptane
          (the 7-carbon chain wins over the 5-carbon chain through CH2Cl)

1.2  IF |C| = 1 THEN go to Step 2.

1.3  The criteria of P-44.4.1 (multiple bonds, heteroatoms in the chain,
     isotopes, stereo) do not decide for a saturated compound. A halogen
     prefix is not a skeletal heteroatom, so the choice passes to P-45.
                                                           [P-44.4.1, p.401; P-44.0 Note 1, p.374;
                                                            P-45.0, p.413]

1.4  Keep only the chains with the MAXIMUM NUMBER of substituent prefixes.
     The halogen counts as a prefix, and each prefix counts once.
                                                           [P-45.2.1, p.415]
     e.g. 1-chloro-2-methylbutane, not 2-(chloromethyl)butane
          (2 prefixes vs 1; see worked example 1)
     IF one chain remains THEN go to Step 2.

1.5  Number each remaining chain with Step 2. Keep only the chains whose
     substituent locant set (halogen included) is LOWEST.  [P-45.2.2, p.417; P-14.3.5, p.74]
     IF one chain remains THEN go to Step 2.

1.6  Keep only the chains whose prefix locants are LOWEST when read IN ORDER
     OF CITATION in the full name (Steps 2–6).              [P-45.2.3, p.419]
     IF one chain remains THEN go to Step 2.

1.7  Keep the chain whose name is EARLIER in alphanumerical order.
                                                           [P-45.5, p.424; P-14.5, p.80]

1.8  ELSE the remaining chains are equivalent by symmetry. Pick any of them.
```

---

## Step 2: Number the principal chain

The chain is numbered from one end to the other [P-21.2.1, p.145]. Choose the end to start from as follows.

```
     Criteria P-14.4 (a)–(e) do not apply: there is no fixed numbering,
     heteroatom, indicated hydrogen, suffix or unsaturation.
                                                           [P-14.4, p.75–76; P-61.1, p.503]

2.1  Choose the direction that gives the LOWEST LOCANT SET to all prefixes
     taken together. The halogen is included, and the halogen gets NO
     priority over the alkyl groups.                       [P-14.4 (f), p.77; P-61.1 (g), p.503]
     "Lowest" means: compare the sorted sets term by term and take the set
     with the lower term at the first point of difference.  [P-14.3.5, p.74]
     e.g. 2-chlorohexane (PIN), not 5-chlorohexane         [P-61.3.1, p.508]
     e.g. 1-chloro-3-methylbutane: {1,3} < {2,4}

2.2  IF it is still a tie THEN give the lower locant to the prefix CITED FIRST
     in the name (alphanumerical order, Step 5), then compare the locants in
     order of citation.                                    [P-14.4 (g), p.77; P-61.1 (g), p.503]
     e.g. 2-chloro-4-methylpentane (not 4-chloro-2-methylpentane):
          the set {2,4} is the same both ways, and "chloro" is cited before
          "methyl"
     NOTE: the tie in 2.2 happens only when the sorted locant sets are equal.
           Always check 2.1 first.

2.3  ELSE both directions are equivalent by symmetry.
     (The isotope and stereo tie-breakers P-14.4 (i),(j), p.78–79, are out of
      scope here.)
```

---

## Step 3: Name each substituent (side chain)

Each branch is either a **plain alkyl group** (name it as in the alkane procedure) or **the one branch that carries the halogen** (a compound substituent). This step is recursive.

```
3.1  IF branch = –C(CH3)3 THEN name := "tert-butyl"
         ("tert-butyl" may not be substituted, so a halogenated
          –C(CH3)2–CH2X branch is named systematically by 3.2–3.4)
                                                           [P-29.6.1, p.312–313; P-57.1.2, p.470]

3.2  Choose the substituent's own principal chain. It must contain the
     attachment atom (the atom with the free valence).
     a) Take the LONGEST chain.                            [P-29.4.1, p.310; P-44.3, p.399]
     b) IF tied: give the free valence the LOWEST locant.  [P-29.3.2.2, p.304; P-44.4.1.9, p.407]
     c) IF still tied: apply P-45.2 (Steps 1.4–1.7) to the substituent. The
        halogen counts as a prefix.                        [P-29.4.1, p.310; P-45.2, p.415]

3.3  Number the substituent chain.
     a) The free valence gets the lowest possible locant.  [P-29.3.2.2, p.304]
     b) Then give the lowest locants to the substituent's own prefixes,
        halogen included.                                  [P-29.4.1, p.310]
        e.g. –CH(CH3)–CH2Cl → 1-chloropropan-2-yl (not 3-chloropropan-2-yl)

3.4  Form the name of the substituent:
     IF the free valence is at the end of the chain (locant 1) THEN
         "alkyl" type: methyl, ethyl, propyl, 2-methylbutyl, …
                                                           [P-29.2 (1), p.301; P-29.3.2.1, p.303;
                                                            P-57.1.1.1, p.469–470]
     ELSE
         "alkanyl" type: propan-2-yl, butan-2-yl, 2-methylbutan-2-yl, …
                                                           [P-29.2 (2), p.301; P-29.3.2.2, p.304]
     For the halogen-bearing branch, put the halogen prefix (with its locant,
     if needed) in front of the substituent name. This makes a compound
     substituent:                                          [P-29.1.2, p.300; P-29.4.1, p.310]
         –CH2Cl          → chloromethyl                    [P-29.1.2, p.300]
         –CH2–CH2–Br     → 2-bromoethyl
         –CH(Cl)–CH3     → 1-chloroethyl
         –C(CH3)2Cl      → 2-chloropropan-2-yl (preferred prefix)
                                                           [P-16.3.5 (a), p.126; P-61.3.1, p.508]
     A one-carbon branch has only one position, so "chloromethyl" has no
     locant.                                               [P-14.3.4.2 (a), p.71]

3.5  Do NOT use isopropyl, isobutyl, sec-butyl, isopentyl, tert-pentyl or
     neopentyl.                                            [P-29.6.2.2, p.314; P-29.6.3, p.316;
                                                            P-57.1.4, p.471]
```

---

## Step 4: Group identical substituents and add multiplying prefixes

There is only one halogen atom, so the halogen prefix and the halogenated branch each occur once and are never multiplied. Only the plain alkyl groups can need multiplying prefixes.

```
4.1  For each distinct substituent, collect all its locants and cite every one
     (e.g. 2,2-dimethyl).                                  [P-14.3.3, p.70]

4.2  IF count = 1 THEN no prefix ("mono" is not used).     [P-14.2.1.1.2, p.69]

4.3  ELSE IF the substituent is SIMPLE (unsubstituted) THEN use di, tri, tetra, …
                                                           [P-16.3.3 (b), p.124–125; P-14.2.1, p.68–69]
     If it contains a locant, starts with a multiplying term, or starts with
     "dec", put it in parentheses:
     di(propan-2-yl), di(dodecyl), tri(decyl).            [P-16.3.4 (a),(c),(d), p.125–126]

4.4  ELSE (the substituent is substituted) use bis, tris, … with parentheses.
     This never happens here.                              [P-16.3.5 (a), p.126]
```

---

## Step 5: Order the prefixes (alphanumerical order)

All prefixes are alphabetized together, the halogen included [P-15.1.5.3, p.91; P-14.5, p.80].

```
5.1  For a SIMPLE prefix (fluoro, chloro, bromo, iodo, methyl, ethyl,
     propan-2-yl, …), alphabetize on its name and ignore di/tri/….
                                                           [P-14.5.1, p.80–81]
     e.g. 3-bromo-2,2-dimethyl…  ("b" < "m")
          1-chloro-2-methyl…     ("c" < "m")
          4-ethyl-2-fluoro…      ("e" < "f")
          2-iodo-3-methyl…       ("i" < "m")

5.2  For a COMPOUND prefix (the halogenated branch), alphabetize on the first
     letter of its COMPLETE name, which is the halogen's letter:
         (chloromethyl) sorts under "c"; (2-bromoethyl) sorts under "b"
                                                           [P-14.5.2, p.81]
     e.g. 3-(2-bromoethyl)-2-methyl…, 4-(chloromethyl)-2-methyl…

5.3  Compare Roman letters first. Look at italics (tert) only if the Roman
     letters are identical: butyl < tert-butyl.           [P-14.5.3, p.81]

5.4  IF two prefixes have identical letters THEN the lower locant at the first
     point of difference comes first.                      [P-14.5.4, p.82]
```

---

## Step 6: Build the name

```
6.1  Parent name: the alkane name of the principal chain, with no ending
     change: methane, ethane, propane, butane, pentane, …, icosane, …
                                                           [P-21.1.1.2, p.144; P-21.2.1, p.145;
                                                            P-14.2.1, p.69]

6.2  name := [prefix_1]-[prefix_2]-…-[prefix_k][alkane name]
     where each prefix is  <locants>-<multiplier><substituent>,
     taken in the order from Step 5.

6.3  Locants:
     • Omit the halogen locant ONLY in:
           halomethane, e.g. iodomethane      (substituted mononuclear parent)
                                                           [P-14.3.4.2 (a), p.71; P-61.3.1, p.507]
           haloethane,  e.g. chloroethane     (monosubstituted 2-atom chain)
                                                           [P-14.3.4.2 (b), p.71]
       Methane and ethane can never carry alkyl prefixes here, because any
       alkyl group would make the chain longer (Step 1.1).
     • Every other name cites every locant, including "1":
           1-chloropropane, 2-chlorohexane (PIN), 2-chloro-2-methylpropane (PIN)
                                                           [P-14.3.3, p.70; P-61.3.1, p.507–508]

6.4  Punctuation:
     • Use commas between locants: 2,2-                  [P-16.2.1 (a), p.122]
     • Use a hyphen between a locant and letters, and after a ")" that is
       followed by a locant.                             [P-16.2.4.1 (a),(b), p.123]
     • Use no spaces, and write the name in lower case. [P-16.2.5, p.123; P-16.0, p.122]

6.5  Enclosing marks:
     • Put parentheses around the compound (halogenated) prefix, e.g.
       4-(chloromethyl)heptane. Without them the name would be read as two
       separate prefixes.                                [P-16.5.1.1, p.129 ("(chloromethyl)silane")]
     • Put parentheses around simple prefixes that carry a locant, e.g.
       3-(propan-2-yl).                                  [P-16.5.1.3, p.130]
     • Nest the marks as ( ) → [ ] → { }.                [P-16.5.4, p.134]
     • Enclosing marks are never omitted in a PIN.       [P-16.5, p.129]

6.6  Do not elide the final vowel of a multiplier before a substituent name:
     "tetramethyl".                                      [P-16.7.2 (e), p.138]
```

---

## Worked examples

**1. ClCH2–CH(CH3)–CH2–CH3**

| Step | Action | Result |
|---|---|---|
| 1.1 | Two chains have 4 C. Chain A is Cl–CH2–CH–CH2–CH3. Chain B is CH3–CH–CH2–CH3, with CH2Cl as a branch. | A, B (butane) |
| 1.4 | A has 2 prefixes (chloro, methyl). B has 1 prefix (chloromethyl). | keep A [P-45.2.1] |
| 2.1 | Numbering from the CH2Cl end gives {1,2}. Numbering from the other end gives {3,4}. | {1,2} |
| 5.1 | "chloro" comes before "methyl". | |
| 6 | Assemble the name. | **1-chloro-2-methylbutane** |

**2. CH3–CHCl–CH2–CH(CH3)–CH3**

| Step | Action | Result |
|---|---|---|
| 1.1 | The longest chain has 5 C. | pentane |
| 2.1 | The locant set is {2,4} from either end. | tie |
| 2.2 | "chloro" is cited first, so it gets the lower locant, 2. | Cl at 2, methyl at 4 [P-14.4 (g)] |
| 6 | Assemble the name. | **2-chloro-4-methylpentane** |

**3. (CH3)3C–Cl**

| Step | Action | Result |
|---|---|---|
| 1.1 | The longest chain has 3 C. | propane |
| 2.1 | The locant set is {2,2} from either end. | |
| 6 | Assemble the name. | **2-chloro-2-methylpropane** (book example, P-61.3.1, p.507; not "tert-butyl chloride") |

**4. CH3CH2CH2–CH(CH2Cl)–CH2CH2CH3**

| Step | Action | Result |
|---|---|---|
| 1.1 | The chain propyl–CH–propyl has 7 C. The chain through CH2Cl has only 5 C. | heptane |
| 2.1 | The substituent is at 4 from either end. | |
| 3.4 | –CH2Cl is chloromethyl, a compound prefix. | |
| 6.5 | Put parentheses around the compound prefix. | **4-(chloromethyl)heptane** |
