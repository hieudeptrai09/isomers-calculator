# Naming saturated ketones with one C=O group (IUPAC 2013): algorithm

Source: _Nomenclature of Organic Chemistry. IUPAC Recommendations and Preferred Names 2013_ (Favre & Powell), file `iupac blue book.pdf`.

- References are written as `[rule code, p.N]`.
- `p.N` is the **PDF page number** of that file. This version has no printed page numbers.
- The algorithm produces the **Preferred IUPAC Name (PIN)** of an unlabelled ketone (no isotopes and no stereodescriptors).

---

## Input / Output

- **Input:** an acyclic compound R–CO–R′, given as a tree of carbon atoms. It contains **exactly one** carbonyl group and no other characteristic group. All C–C bonds are single.
  - The formula is CₙH₂ₙO, with n ≥ 3.
  - The carbonyl carbon C* is bonded to **two carbon atoms**. Neither R may be H, otherwise the compound is an aldehyde [P-64.1.1, p.556].
- **Output:** its PIN, for example `5-methylhexan-2-one`.

**How the C=O is expressed.** Ketones rank above hydrocarbons in the seniority of classes (class 16 in Table 4.1). So the =O is the principal characteristic group and is written as the suffix **"-one"**, never as the prefix "oxo" [P-41 Table 4.1, p.361; P-64.0, p.555; P-64.2.2.1 (1), p.559].

**Key fact used throughout.** C* is a skeletal carbon of the parent chain. "-one" replaces the hydrogens of a CH₂ group already in the chain; it does not add a carbon [P-64.2.2.2, p.560]. C* uses two of its four bonds for =O, so it has **exactly two** carbon neighbours. It is therefore always an **inner** atom of the principal chain, never an end.

---

## Step 0: No retained names

```
• "acetone" is retained only for general nomenclature. The PIN of
  CH3–CO–CH3 is "propan-2-one".                             [P-64.2.1.2, p.557–558; P-64.2.2.1, p.559]
• Functional class names (e.g. "ethyl methyl ketone") are not PINs.
                                                           [P-64.2.2.1 (2), p.559]
• So every ketone is named systematically by Steps 1–6.
```

---

## Step 1: Choose the principal chain

```
1.1  The principal chain MUST CONTAIN C*. The parent must have the maximum
     number of principal characteristic groups, here 1 > 0. This comes
     BEFORE chain length.                                  [P-44.1.1, p.374; P-44.1, p.374]
     C* has exactly two carbon neighbours, A and B. The two "arms" are the
     part of the tree reached through A and the part reached through B.

1.2  Keep only the LONGEST chains that contain C*. Each such chain is the
     longest path into arm A, then C*, then the longest path into arm B.
                                                           [P-44.3 (b), p.399; P-44.3.2, p.399–400;
                                                            P-44.1.4, p.377]

1.3  IF one chain remains THEN go to Step 2.

1.4  Keep only the chains that give the "-one" suffix the LOWEST locant.
                                                           [P-44.4.1 (h), p.401; P-44.4.1.8, p.407]
     (This never decides here. Every longest chain uses the same two arm
      lengths a and b, so C* always gets locant min(a, b) + 1. The criterion
      is listed because it comes before P-45 in the book's order.)

1.5  The other criteria of P-44.4.1 (multiple bonds, heteroatoms, isotopes,
     stereo) do not apply, so the choice passes to P-45.  [P-44.4.1, p.401; P-44.0 Note 1, p.374;
                                                           P-45.0, p.413]

1.6  Keep only the chains with the MAXIMUM NUMBER of substituent prefixes.
     (Each prefix counts once, so "dimethyl" counts as 2.)   [P-45.2.1, p.415]
     e.g. 3-ethyl-4-methylpentan-2-one, not 3-(propan-2-yl)pentan-2-one
          (see worked example 3)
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

The chain is numbered from one end to the other [P-21.2.1, p.145]. Choose the end to start from by the general order of P-14.4 [P-64.2.2.3, p.563].

```
     Criteria P-14.4 (a),(b) (fixed numbering, indicated hydrogen) do not
     apply.                                                [P-14.4, p.75; P-61.1, p.503]

2.1  Choose the direction that gives C* (the "-one" suffix) the LOWEST locant.
     This beats the substituent locants.                   [P-14.4 (c), p.76; P-61.1 (d), p.503;
                                                            P-64.2.2.3, p.563]
     e.g. 5-methylhexan-2-one (PIN), not 2-methylhexan-5-one
                                                           [P-64.2.2.1, p.559]
     IF C* is in the exact middle of the chain (same locant from both ends),
     continue with 2.2.

     (Criteria P-14.4 (d),(e) (added hydrogen, ene/yne) do not apply to a
      saturated compound.)                                 [P-14.4 (d),(e), p.76]

2.2  Choose the direction that gives the LOWEST LOCANT SET to all substituent
     prefixes taken together.                              [P-14.4 (f), p.77; P-61.1 (g), p.503]
     "Lowest" means: compare the sorted sets term by term and take the set
     with the lower term at the first point of difference.  [P-14.3.5, p.74]
     e.g. 2-methylpentan-3-one (not 4-methylpentan-3-one)

2.3  IF it is still a tie THEN give the lower locant to the prefix CITED FIRST
     in the name (Step 5), then compare the locants in order of citation.
                                                           [P-14.4 (g), p.77; P-61.1 (g), p.503]
     e.g. 3-ethyl-5-methylheptan-4-one (not 5-ethyl-3-methylheptan-4-one)

2.4  ELSE both directions are equivalent by symmetry.
     (The isotope and stereo tie-breakers P-14.4 (i),(j), p.78–79, are out of
      scope here.)
```

---

## Step 3: Name each substituent (side chain)

C* is always in the principal chain (Step 1.1), so every substituent is a **saturated alkyl group** without a carbonyl. Name each branch exactly as for alkanes. If a branch has branches of its own, name those the same way (this step is recursive).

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
     repeating a locant when it occurs twice (e.g. 3,3-dimethyl).
                                                           [P-14.3.3, p.70]

4.2  IF count = 1 THEN no prefix ("mono" is not used).     [P-14.2.1.1.2, p.69]

4.3  ELSE IF the substituent is SIMPLE (unsubstituted) THEN use di, tri, tetra, …
                                                           [P-16.3.3 (b), p.124–125; P-14.2.1, p.68–69]
         IF the simple substituent contains a locant (propan-2-yl), starts
         with a multiplying term (dodecyl, tridecyl), or starts with "dec"
         (decyl), put it in parentheses:
         di(propan-2-yl), di(dodecyl), tri(decyl).        [P-16.3.4 (a),(c),(d), p.125–126]

4.4  ELSE (the substituent is substituted) use bis, tris, tetrakis, … with
     parentheses: bis(2-methylpropyl).                    [P-16.3.5 (a), p.126; P-14.2.2, p.69;
                                                            P-16.5.1.1, p.129]
```

---

## Step 5: Order the prefixes (alphanumerical order)

Only the substituent prefixes are alphabetized. The suffix "-one" always stays at the end [P-15.1.5.3, p.91; P-14.5, p.80].

```
5.1  For a SIMPLE prefix, alphabetize on the substituent name and ignore
     di/tri/….                                             [P-14.5.1, p.80–81]
     e.g. 3-ethyl-4,4-dimethyl…  ("e" < "m")

5.2  For a COMPOUND or COMPLEX prefix, alphabetize on the first letter of
     its complete name, including any multiplying prefix inside it
     (e.g. "dimethylpentyl" sorts under "d").              [P-14.5.2, p.81]

5.3  Compare Roman letters first. Look at italics (tert) only if the Roman
     letters are identical: butyl < tert-butyl;  butan-2-yl < butyl.
                                                           [P-14.5.3, p.81; P-14.5.1, p.81]

5.4  IF two prefixes have identical letters THEN the lower locant at the first
     point of difference comes first.                      [P-14.5.4, p.82]
```

---

## Step 6: Build the name

```
6.1  Alkane name of the principal chain (N ≥ 3 carbons, C* included):
     propane, butane, pentane, …, decane, undecane, dodecane, …, icosane,
     henicosane, …                                         [P-21.2.1, p.145; P-14.2.1, p.69;
                                                            P-14.2.1.2, p.69]

6.2  Add the suffix "one":
     • Elide the final "e" of the alkane name, because "one" starts with a
       vowel: butane → butan…                              [P-16.7.1 (a), p.137]
     • Put the locant of C* immediately before "one":      [P-14.3.2, p.70; P-64.2.2.1, p.559]
           <stem>an-<locant>-one
     • ALWAYS cite this locant, even when the structure is unambiguous
       without it. The book names propan-2-one and butan-2-one as explicit
       exceptions to the omission rule.                    [P-14.3.4.4, p.73; P-14.3.3, p.70]
           propan-2-one (PIN), butan-2-one (PIN), heptan-3-one (PIN)
                                                           [P-64.2.2.1, p.559]

6.3  name := [prefix_1]-[prefix_2]-…-[prefix_k][stem]an-<locant>-one
     where each prefix is  <locants>-<multiplier><substituent>,
     taken in the order from Step 5.

6.4  Punctuation:
     • Use commas between locants: 3,3-                  [P-16.2.1 (a), p.122]
     • Use a hyphen between a locant and letters (both sides of an inner
       locant: pentan-2-one), and after a ")" that is followed by a locant.
                                                         [P-16.2.4.1 (a),(b), p.123]
     • Put no hyphen between bis/tris and "(".           [P-16.2.4.2, p.123]
     • Use no spaces, and write the name in lower case. [P-16.2.5, p.123; P-16.0, p.122]

6.5  Enclosing marks:
     • Put parentheses around compound and complex prefixes, and around simple
       prefixes that carry a locant, e.g. 3-(propan-2-yl).
                                                         [P-16.5.1.1, p.129; P-16.5.1.3, p.130]
     • Nest the marks as ( ) → [ ] → { }.                [P-16.5.4, p.134]
     • Enclosing marks are never omitted in a PIN.       [P-16.5, p.129]

6.6  Do not elide the final vowel of a multiplier before a substituent name:
     "tetramethyl".                                      [P-16.7.2 (e), p.138]
```

---

## Worked examples

**1. CH3–CO–CH2–CH2–CH(CH3)–CH3**

| Step | Action | Result |
|---|---|---|
| 1.2 | Arm A is CH3 (1 C). Arm B is CH2–CH2–CH(CH3)–CH3 (4 C). The chain has 1 + 1 + 4 = 6 C. | hexane |
| 2.1 | C* is at 2 from the left and at 5 from the right. Take 2. | C* = 2, methyl at 5 |
| 6 | Assemble the name. | **5-methylhexan-2-one** (book example, P-64.2.2.1, p.559) |

**2. CH3CH2–CO–CH(CH3)–CH3**

| Step | Action | Result |
|---|---|---|
| 1.2 | Arm A is ethyl (2 C). Arm B is CH(CH3)CH3 (2 C). The chain has 5 C. | pentane |
| 2.1 | C* is at 3 from either end, so this does not decide. | |
| 2.2 | The methyl is at 2 from the right end and at 4 from the left. | {2} |
| 6 | Assemble the name. | **2-methylpentan-3-one** |

**3. CH3–CO–CH(CH2CH3)–CH(CH3)–CH3**

| Step | Action | Result |
|---|---|---|
| 1.2 | Arm A is CH3. Arm B has two longest paths of 3 C: through the isopropyl group and through the ethyl group. Both give 5-carbon chains. | 2 candidates (pentane) |
| 1.6 | The chain through the isopropyl group has 2 prefixes (ethyl at 3, methyl at 4). The chain through the ethyl group has 1 prefix (propan-2-yl at 3). | keep the first [P-45.2.1] |
| 2.1 | C* = 2. | |
| 5.1 | "ethyl" comes before "methyl". | |
| 6 | Assemble the name. | **3-ethyl-4-methylpentan-2-one** |
