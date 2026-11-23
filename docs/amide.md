# Naming saturated amides with one –CO–N< group (IUPAC 2013): algorithm

Source: _Nomenclature of Organic Chemistry. IUPAC Recommendations and Preferred Names 2013_ (Favre & Powell), file `iupac blue book.pdf`.

- References are written as `[rule code, p.N]`.
- `p.N` is the **PDF page number** of that file. This version has no printed page numbers.
- The algorithm produces the **Preferred IUPAC Name (PIN)**, with two deliberate exceptions for the C₁/C₂ acyl parts (see Step 0).
- No isotopes and no stereodescriptors.

---

## Input / Output

- **Input:** an acyclic, saturated amide **R–CO–NR′R″**, given as a tree of atoms.
  - There is exactly one O and one N.
  - R is H or a saturated alkyl tree.
  - R′ and R″ are each H or a saturated alkyl tree.
  - All C–C bonds are single.

| Kind | Formula | Example |
|---|---|---|
| unsubstituted (primary) amide | R–CO–NH2 | `butanamide` |
| N-monosubstituted | R–CO–NH–R′ | `N-(propan-2-yl)ethanamide` |
| N,N-disubstituted | R–CO–N(R′)–R″ | `N,N-dimethylpropanamide` |

  (All three are "primary amides" in the book's sense: one acyl group on N [P-66.1.0, p.644; P-66.1.1.3.1.1, p.647]. With only one O there can be no second acyl group, so the book's secondary and tertiary amides never occur here.)
- **Output:** its name.

**How an amide is named.** Amides rank above amines and hydrocarbons (class 11 in Table 4.1). So the –CO–N< group is the principal characteristic group and is written as the suffix **"-amide"** [P-41 Table 4.1, p.361; P-66.1.1.1.1.1, p.645].

- Groups on N are cited as prefixes with the italic locant **N** [P-66.1.1.3.1.1, p.647].
- The compound is NOT named as an amine with an acyl prefix, because amide is the senior class [P-41 Table 4.1, p.361].

**Key fact used throughout.** The C of the C=O (call it C*) is **part of the parent chain**. The suffix "amide" stands for –(C)O–NH2, the same way "oic acid" includes its carbon [P-66.1.1.1.1.1, p.645; P-66.1.1.1.2, p.645]. C* has at most one carbon neighbour on the acyl side, so it is always the **end** of the parent chain. The N side can never be the parent, because the suffix must stay on C*.

---

## Step 0: Retained names and the user's choices

The book keeps two traditional names as PINs. Both may be **N-substituted**. This system uses the systematic names instead, marked **(user's choice)**, matching the acid file.

```
Acyl part HCO– (R = H):
    stem := "methanamide"
        (user's choice; the PIN is "formamide")            [P-66.1.1.1.2.2, p.645–646]
Acyl part CH3CO– (R = CH3):
    stem := "ethanamide"
        (user's choice; the PIN is "acetamide",
         e.g. N-(propan-2-yl)acetamide (PIN))              [P-66.1.1.1.2.1, p.645; P-66.1.1.3.1.1, p.647]

These two stems can never carry C-prefixes here, because any alkyl group
on the acyl carbon(s) would make the chain longer. They CAN carry
N-prefixes: N-methylmethanamide, N,N-dimethylmethanamide, N-ethylethanamide.
→ then continue with Step 3 (N-substituents) and Step 6.
```

All other amides are named systematically. Do not use butyramide, propionamide and so on [P-66.1.1.1.2.4, p.646–647; P-66.1.1.3.5, p.650].

---

## Step 1: Choose the principal chain (the acyl side)

```
1.1  The principal chain MUST CONTAIN C*, which carries the suffix. C* is a
     chain end, and no chain crosses the N:
     C := all carbon chains on the acyl side that START at C* (C* = atom 1).
                                                           [P-44.1.1, p.374; P-66.1.1.1.1.1, p.645]

1.2  Keep only the chains in C with the greatest number of carbon atoms.
                                                           [P-44.3 (b), p.399; P-44.3.2, p.399–400]
     IF one chain remains THEN go to Step 2.

1.3  P-44.4.1 (h) asks for the lowest locant for the suffix. It never
     decides here, because C* is always atom 1. The other P-44.4.1 criteria
     do not apply, so the choice passes to P-45.           [P-44.4.1, p.401; P-44.4.1.8, p.407;
                                                            P-45.0, p.413]

1.4  Keep only the chains with the MAXIMUM NUMBER of substituent prefixes.
     The N-prefixes are the same for every candidate, so in practice only
     the C-prefixes differ.                                [P-45.2.1, p.415]
     e.g. 2-ethyl-3-methylbutanamide, not 2-(propan-2-yl)butanamide

1.5  Keep only the chains with the LOWEST locant set for the prefixes.
                                                           [P-45.2.2, p.417; P-14.3.5, p.74]

1.6  Keep only the chains with the LOWEST locants in order of citation.
                                                           [P-45.2.3, p.419]

1.7  Keep the chain whose name is EARLIER alphanumerically. [P-45.5, p.424]

1.8  ELSE the chains are equivalent. Pick any of them.
```

---

## Step 2: Number the principal chain

```
2.1  C* = 1, numbered toward the other end. There is never a choice of
     direction.                                            [P-14.4 (c), p.76; P-61.1 (d), p.503]
     (P-14.4 (f),(g) never matter for numbering here, and the N-locants are
      fixed anyway.)
```

---

## Step 3: Name the substituents

There are two kinds of substituents, and both are saturated alkyl groups:

- **C-substituents** are branches on the acyl chain. Their locants are numbers.
- **N-substituents** are R′ and R″ when they are not H. Their locant is **N** [P-66.1.1.3.1.1, p.647; P-66.1.1.3.5, p.649–650].

Name each one as an alkyl group. This step is recursive.

```
3.1  –C(CH3)3 → "tert-butyl"                               [P-29.6.1, p.312–313; P-57.1.2, p.470]

3.2  Otherwise choose the group's own chain. It must contain the attachment
     atom (the carbon bonded to the parent chain, or to N).
     a) Take the LONGEST chain.                            [P-29.4.1, p.310; P-44.3, p.399]
     b) IF tied: give the free valence the LOWEST locant.  [P-29.3.2.2, p.304; P-44.4.1.9, p.407]
     c) IF still tied: apply P-45.2.                       [P-29.4.1, p.310; P-45.2, p.415]

3.3  Number it: the free valence first, then the lowest locants for its own
     branches.                                             [P-29.3.2.2, p.304; P-29.4.1, p.310–311]

3.4  Name it:
     IF the free valence is at locant 1 THEN use the "alkyl" form: methyl,
         ethyl, propyl, 2-methylpropyl, …                  [P-29.2 (1), p.301; P-57.1.1.1, p.469–470]
     ELSE use the "alkanyl" form: propan-2-yl, butan-2-yl, 2-methylbutan-2-yl, …
                                                           [P-29.2 (2), p.301; P-29.3.2.2, p.304]
         e.g. N-(propan-2-yl)acetamide (PIN), not N-isopropyl…
                                                           [P-66.1.1.3.1.1, p.647]

3.5  Do NOT use isopropyl, isobutyl, sec-butyl, isopentyl, tert-pentyl or
     neopentyl.                                            [P-29.6.2.2, p.314; P-29.6.3, p.316;
                                                            P-57.1.4, p.471]
```

---

## Step 4: Group identical substituents and add multiplying prefixes

```
4.1  Collect the locants of each distinct substituent and cite every one,
     whether it is a number or N:
         N,N-dimethylpropanamide (PIN), 4-chloro-N,N-dimethylbutanamide (PIN)
                                                           [P-14.3.3, p.70; P-66.1.1.3.1.1, p.648;
                                                            P-66.1.1.3.5, p.650]
     Identical groups on N and on C are combined into one prefix, with the
     locants in ascending order (N first):
         N,2-dimethylpropanamide                           [P-14.3.5, p.74–75; P-45.2.1 ex.(4), p.415]

4.2  IF count = 1 THEN no multiplier ("mono" is not used). [P-14.2.1.1.2, p.69]

4.3  ELSE for SIMPLE groups use di, tri, …, with parentheses when the group
     has a locant, starts with a multiplying term, or starts with "dec":
         N,N-diethyl, N,N-di(propan-2-yl)                  [P-16.3.3 (b), p.124–125;
                                                            P-16.3.4 (a),(c),(d), p.125–126]
     For SUBSTITUTED groups use bis, tris, … with parentheses:
         N,N-bis(2-methylpropyl)                           [P-16.3.5 (a), p.126]
```

---

## Step 5: Order the prefixes (alphanumerical order)

N-prefixes and C-prefixes are alphabetized **together**. Their locant type plays no role in the order. The suffix "amide" always stays at the end [P-14.5, p.80; P-15.1.5.3, p.91].

```
5.1  Simple prefixes: alphabetize on the name and ignore di/tri/….
     e.g. 4-chloro-N,N-dimethylbutanamide (PIN)            [P-14.5.1, p.80–81; P-66.1.1.3.5, p.650]
          N-ethyl-2-methylpropanamide  ("e" < "m")
5.2  Compound prefixes: the first letter of the complete name.
                                                           [P-14.5.2, p.81]
5.3  Roman letters first, then italics: butyl < tert-butyl.
                                                           [P-14.5.3, p.81]
5.4  Identical letters: the lower locant at the first point of difference
     comes first.                                          [P-14.5.4, p.82]
```

---

## Step 6: Build the name

```
6.1  Parent: the alkane name of the acyl chain (C* included), with the final
     "e" elided before "amide":
         hexane → hexanamide (PIN), propane → propanamide,
         methane → methanamide, ethane → ethanamide (Step 0)
                                                           [P-66.1.1.1.1.1, p.645; P-16.7.1 (a), p.137]
     Do not use the "-carboxamide" suffix. It is used only for rings,
     heteroatoms, or more than two amide groups on one chain.
                                                           [P-66.1.1.1.1.2–P-66.1.1.1.1.3, p.645]

6.2  NEVER write a locant for the suffix: C* is always atom 1, and terminal
     locants are not cited for amides derived from acyclic hydrocarbons.
                                                           [P-14.3.4.1, p.71]
     Cite all prefix locants (numbers and N).              [P-14.3.3, p.70]

6.3  name := [prefix_1]-[prefix_2]-…-[prefix_k][stem]amide
     where each prefix is  <locants>-<multiplier><substituent>,
     taken in the order from Step 5.

6.4  Punctuation:
     • Use commas between locants: N,N-  N,2-  2,2-      [P-16.2.1 (a), p.122]
     • Use hyphens between locants and letters, including after the italic
       N: N-methyl                                       [P-16.2.4.1 (a),(d), p.123]
     • Use a hyphen after ")" when a locant follows.     [P-16.2.4.1 (b), p.123]
     • Use no spaces, and write the name in lower case (the locant N is an
       italic capital).                                  [P-16.2.5, p.123; P-14.3.1, p.70]

6.5  Enclosing marks:
     • Put parentheses around substituents that carry a locant or are
       compound: N-(propan-2-yl), N-(2-methylpropyl).    [P-16.5.1.1, p.129; P-16.5.1.3, p.130;
                                                          P-66.1.1.3.1.1, p.647]
     • Simple prefixes without locants are not enclosed: N-methyl, N,N-diethyl.
     • Nest the marks as ( ) → [ ] → { }.                [P-16.5.4, p.134]
```

---

## Worked examples

**1. CH3CH2CH2–CO–NH2**

| Step | Action | Result |
|---|---|---|
| 1.2 | The chain from C* has 4 C. | butane |
| 6 | Assemble the name. | **butanamide** |

**2. CH3–CO–NH–CH(CH3)2**

| Step | Action | Result |
|---|---|---|
| 0 | The acyl part is CH3CO–, so the stem is ethanamide. | ethanamide |
| 3 | The N-substituent is CH(CH3)2. | N-(propan-2-yl) |
| 6 | Assemble the name. | **N-(propan-2-yl)ethanamide** (user's choice; the PIN is N-(propan-2-yl)acetamide, P-66.1.1.3.1.1, p.647) |

**3. CH3CH2–CO–N(CH3)2**

| Step | Action | Result |
|---|---|---|
| 1.2 | The chain from C* has 3 C. | propane |
| 4 | There are two methyl groups on N. | N,N-dimethyl |
| 6 | Assemble the name. | **N,N-dimethylpropanamide** (PIN, P-66.1.1.3.1.1, p.648) |

**4. H–CO–N(CH3)2**

| Step | Action | Result |
|---|---|---|
| 0 | The acyl part is HCO–, so the stem is methanamide. | methanamide |
| 4 | There are two methyl groups on N. | N,N-dimethyl |
| 6 | Assemble the name. | **N,N-dimethylmethanamide** (user's choice; the PIN is N,N-dimethylformamide, P-66.1.1.3.1.1, p.647) |

**5. (CH3)2CH–CO–NH–CH3**

| Step | Action | Result |
|---|---|---|
| 1.2 | The longest chain from C* has 3 C, with a methyl at 2. | propane |
| 4.1 | One methyl is at 2 and one is on N. They combine into one prefix. | N,2-dimethyl |
| 6 | Assemble the name. | **N,2-dimethylpropanamide** |
