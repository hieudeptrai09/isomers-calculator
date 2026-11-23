# Naming saturated amines with one N atom (IUPAC 2013): algorithm

Source: _Nomenclature of Organic Chemistry. IUPAC Recommendations and Preferred Names 2013_ (Favre & Powell), file `iupac blue book.pdf`.

- References are written as `[rule code, p.N]`.
- `p.N` is the **PDF page number** of that file. This version has no printed page numbers.
- The algorithm produces the **Preferred IUPAC Name (PIN)** of an unlabelled amine (no isotopes and no stereodescriptors).

---

## Input / Output

- **Input:** an acyclic, saturated amine with exactly one N atom, given as a tree of atoms. The N carries one, two or three alkyl groups and no other characteristic group. All C–C bonds are single. The amine can be:

| Kind | Formula | Example |
|---|---|---|
| primary | R–NH2 | `propan-1-amine` |
| secondary | R–NH–R′ | `N-methylethanamine` |
| tertiary | R–N(R′)–R″ | `N,N-diethylethanamine` |

  These are the definitions in [P-62.1 (a)(1), p.515–516].
- **Output:** its PIN.

**How an amine is named.** Amines rank above hydrocarbons (class 19 in Table 4.1). The PIN is always **substitutive**:
- One alkyl group, R, becomes the parent chain and carries the suffix **"-amine"**.
- The other groups on N (R′, R″) become prefixes with the locant **N**.

[P-41 Table 4.1, p.361; P-62.2.1.2 (1), p.517; P-62.2.2.1 (1), p.518]

Not PINs:
- `methylamine`, `(2-methylpropyl)amine` and other "amine as parent" names [P-62.2.1.2 (3), p.517]
- `methylazane` and other azane names [P-62.2.1.2 (2), p.517]
- `diethylamine`, `triethylamine` and similar functional parent names, which are deprecated [P-62.2.2.1, p.518]
- There are no retained names for aliphatic amines. Only aniline is retained [P-62.2.1.1.1, p.516].

**Key fact used throughout.** N is not part of any carbon chain. The carbon trees R, R′, R″ meet only at N. So every candidate parent chain lies inside **one** of these trees and must contain the carbon bonded to N (call it C*), because that carbon carries the suffix.

---

## Step 0: Trivial case

```
IF the compound is CH3–NH2 THEN name := "methanamine" (PIN)   [P-62.2.1.2, p.517]
STOP
```

---

## Step 1: Choose the parent chain (the group that carries "-amine")

```
1.1  Candidate chains: for EACH carbon C* bonded to N (1, 2 or 3 of them),
     every carbon chain inside that C*'s tree that contains C*. The parent
     must carry the suffix.                                [P-44.1.1, p.374; P-62.2.2.2, p.519]

1.2  Keep only the LONGEST candidates.                      [P-44.3 (b), p.399; P-44.3.2, p.399–400;
                                                             P-62.2.2.2, p.519]
     e.g. CH3CH2CH2CH2–N(CH2CH3)–CH2CH2CH3 → the butyl side is the parent:
          N-ethyl-N-propylbutan-1-amine (PIN)               [P-62.2.2.1, p.519]
     IF one candidate remains THEN go to Step 2.

1.3  Keep only the candidates that give the "-amine" suffix the LOWEST locant
     (each candidate numbered so that its C* is as low as possible).
                                                           [P-44.4.1 (h), p.401; P-44.4.1.8, p.407]
     • For a PRIMARY amine (only one C*) this never decides, for the same
       reason as for alcohols.
     • For secondary and tertiary amines it CAN decide, when equally long
       chains lie in different groups.
       e.g. CH3CH2CH2–NH–CH(CH3)2: both groups give a 3-carbon chain, with the
            suffix at 1 (propyl side) or at 2 (isopropyl side). Keep 1:
            N-(propan-2-yl)propan-1-amine (worked example 4)
     IF one candidate remains THEN go to Step 2.

1.4  The other criteria of P-44.4.1 (multiple bonds, heteroatoms, isotopes,
     stereo) do not apply. The choice passes to P-45.     [P-44.4.1, p.401; P-45.0, p.413]

1.5  Keep only the candidates with the MAXIMUM NUMBER of substituent prefixes.
     N-prefixes and C-prefixes all count.                  [P-45.2.1, p.415]
     e.g. 2-methyl-N-propylpropan-1-amine (2 prefixes), not
          N-(2-methylpropyl)propan-1-amine (1 prefix)       (worked example 5)
     IF one candidate remains THEN go to Step 2.

1.6  Keep only the candidates with the LOWEST locant set for all prefixes.
     The italic letter N is lower than any number.        [P-45.2.2, p.417; P-14.3.5, p.74–75]
     IF one candidate remains THEN go to Step 2.

1.7  Keep only the candidates whose prefix locants are LOWEST in order of
     citation.                                             [P-45.2.3, p.419]

1.8  Keep the candidate whose name is EARLIER in alphanumerical order.
                                                           [P-45.5, p.424]

1.9  ELSE the candidates are equivalent by symmetry (e.g. two or three
     identical groups on N). Pick any of them.
```

---

## Step 2: Number the parent chain

```
2.1  Choose the direction that gives C* (the "-amine" suffix) the LOWEST
     locant. This beats the substituent locants.           [P-14.4 (c), p.76; P-61.1 (d), p.503]
     e.g. 2-methylpropan-1-amine (PIN)                      [P-62.2.1.2, p.517]

2.2  IF C* is in the exact middle of the chain: choose the direction that
     gives the LOWEST LOCANT SET to the C-prefixes. The N-prefixes have
     locant "N" in both directions, so they never decide here.
                                                           [P-14.4 (f), p.77; P-14.3.5, p.74]

2.3  IF still tied: the lower locant goes to the prefix CITED FIRST
     (Step 5).                                             [P-14.4 (g), p.77]

2.4  ELSE both directions are equivalent by symmetry.
```

---

## Step 3: Name the substituents

There are two kinds of substituents, and both are saturated alkyl groups:

- **C-substituents** are branches on the parent chain. Their locants are numbers.
- **N-substituents** are the other groups on N (R′, R″). Their locant is **N** (italic) [P-62.2.2.1 (1), p.518; P-14.3.1, p.70].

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
         ethyl, propyl, 2-methylpropyl, 2,2-dimethylpropyl, …
                                                           [P-29.2 (1), p.301; P-57.1.1.1, p.469–470]
     ELSE use the "alkanyl" form: propan-2-yl, butan-2-yl, 2-methylbutan-2-yl, …
                                                           [P-29.2 (2), p.301; P-29.3.2.2, p.304]

3.5  Do NOT use isopropyl, isobutyl, sec-butyl, isopentyl, tert-pentyl or
     neopentyl.                                            [P-29.6.2.2, p.314; P-29.6.3, p.316;
                                                            P-57.1.4, p.471]
```

---

## Step 4: Group identical substituents and add multiplying prefixes

```
4.1  Collect the locants of each distinct substituent and cite every one,
     whether it is a number or N:
         2,2-dimethyl…, N,N-dimethyl…, N,N-diethylethanamine (PIN)
                                                           [P-14.3.3, p.70; P-62.2.2.1, p.519]
     Identical groups on N and on C are combined into one prefix,
     e.g. N,2-dimethyl… (locants in ascending order, N first),
     as in "N,N,2-trimethyl-…propanamide (PIN)".           [P-14.3.5, p.74–75; P-45.2.1 ex.(4), p.415]

4.2  IF count = 1 THEN no multiplier ("mono" is not used). [P-14.2.1.1.2, p.69]

4.3  ELSE for SIMPLE groups use di, tri, …. Use parentheses when the group
     has a locant, starts with a multiplying term, or starts with "dec":
         N,N-dimethyl, N,N-di(propan-2-yl)                 [P-16.3.3 (b), p.124–125;
                                                            P-16.3.4 (a),(c),(d), p.125–126]
     For SUBSTITUTED groups use bis, tris, … with parentheses:
         N,N-bis(2-methylpropyl)                           [P-16.3.5 (a), p.126]
```

---

## Step 5: Order the prefixes (alphanumerical order)

N-prefixes and C-prefixes are alphabetized **together**. Their locant type (N or a number) plays no role in the order [P-14.5, p.80; P-15.1.5.3, p.91].

```
5.1  Simple prefixes: alphabetize on the name and ignore di/tri/….
                                                           [P-14.5.1, p.80–81]
     e.g. N-ethyl-N-propylbutan-1-amine (PIN)              [P-62.2.2.1, p.519]
          2-methyl-N-propylpropan-1-amine  ("m" < "p")
          N-(2,2-dimethylpropyl)-2-methyl-…  (book example)  [P-62.2.2.2, p.520]
5.2  Compound prefixes: the first letter of the complete name
     ("dimethylpropyl" sorts under "d").                   [P-14.5.2, p.81]
5.3  Roman letters first, then italics: butyl < tert-butyl.
                                                           [P-14.5.3, p.81]
5.4  Identical letters: the lower locant at the first point of difference
     comes first.                                          [P-14.5.4, p.82]
```

---

## Step 6: Build the name

```
6.1  Parent: the alkane name of the parent chain, with the final "e" elided
     before "amine" (a vowel):
         methane → methanamine, propane → propan-…-amine    [P-16.7.1 (a), p.137; P-62.2.1.2, p.517]

6.2  The suffix locant:
     • OMIT it when the parent is methane or ethane:
           methanamine (PIN), ethanamine (PIN), N-methylmethanamine (PIN),
           N,N-diethylethanamine (PIN)                     [P-14.3.4.2 (a),(b), p.71; P-62.2.1.2, p.517;
                                                            p.90; p.446; P-62.2.2.1, p.519]
       (Methane and ethane parents can never carry C-prefixes here, because
        any alkyl group on them would make the chain longer.)
     • Otherwise ALWAYS cite it, including "1", immediately before "amine":
           propan-1-amine, propan-2-amine, butan-1-amine,
           2-methylpropan-1-amine (PIN)                    [P-14.3.3, p.70; P-14.3.2, p.70;
                                                            P-62.2.1.2, p.517]

6.3  name := [prefix_1]-[prefix_2]-…-[prefix_k][stem]an[-<locant>]-amine
     where each prefix is  <locants>-<multiplier><substituent>,
     taken in the order from Step 5.

6.4  Punctuation:
     • Use commas between locants: N,N-  N,2-  2,2-      [P-16.2.1 (a), p.122]
     • Use hyphens between locants and letters, including between the
       italic N and the following Roman letters: N-ethyl  [P-16.2.4.1 (a),(d), p.123]
     • Use a hyphen after ")" when a locant follows.     [P-16.2.4.1 (b), p.123]
     • Use no spaces, and write the name in lower case (the locant N is an
       italic capital).                                  [P-16.2.5, p.123; P-16.0, p.122; P-14.3.1, p.70]

6.5  Enclosing marks:
     • Put parentheses around substituents that carry a locant or are
       compound: N-(propan-2-yl), N-(2-methylpropyl), N-(2-chloroethyl).
                                                         [P-16.5.1.1, p.129; P-16.5.1.3, p.130;
                                                          P-62.2.2.1, p.519]
     • Simple prefixes without locants are not enclosed: N-ethyl, N-methyl.
                                                         [P-62.2.2.1, p.519]
     • Nest the marks as ( ) → [ ] → { }.                [P-16.5.4, p.134]
```

---

## Worked examples

**1. CH3CH2CH2–NH2** (primary)

| Step | Action | Result |
|---|---|---|
| 1.2 | There is one group, and its chain has 3 C. | propane |
| 2.1 | C* = 1. | |
| 6 | Assemble the name. | **propan-1-amine** |

**2. (CH3)2CH–CH2–NH2** (primary)

| Step | Action | Result |
|---|---|---|
| 1.2 | The longest chain from C* has 3 C. | propane |
| 2.1 | C* = 1, so the methyl is at 2. | |
| 6 | Assemble the name. | **2-methylpropan-1-amine** (PIN, P-62.2.1.2, p.517) |

**3. (CH3CH2)3N** (tertiary, symmetric)

| Step | Action | Result |
|---|---|---|
| 1.2 | All three groups are ethyl, so they are equivalent. | ethane |
| 4 | The other two ethyl groups are on N. | N,N-diethyl |
| 6.2 | The parent is ethane, so the suffix has no locant. | **N,N-diethylethanamine** (PIN, P-62.2.2.1, p.519) |

**4. CH3CH2CH2–NH–CH(CH3)2** (secondary)

| Step | Action | Result |
|---|---|---|
| 1.2 | The propyl side and the isopropyl side both give a 3-carbon chain. | tie |
| 1.3 | The suffix is at 1 on the propyl side and at 2 on the isopropyl side. | propyl side [P-44.4.1 (h)] |
| 3 | The N-substituent is CH(CH3)2. | propan-2-yl |
| 6.5 | Put parentheses around the substituent with a locant. | **N-(propan-2-yl)propan-1-amine** |

**5. (CH3)2CH–CH2–NH–CH2CH2CH3** (secondary)

| Step | Action | Result |
|---|---|---|
| 1.2 | Both sides give a 3-carbon chain: C*–CH–CH3 in the 2-methylpropyl group, and the propyl group. | tie |
| 1.3 | Both have the suffix at 1. | tie |
| 1.5 | The 2-methylpropyl side has 2 prefixes (2-methyl, N-propyl). The propyl side has 1 prefix (N-(2-methylpropyl)). | 2-methylpropyl side [P-45.2.1] |
| 5 | "methyl" comes before "propyl". | |
| 6 | Assemble the name. | **2-methyl-N-propylpropan-1-amine** |

**6. CH3–N(CH2CH3)–CH2CH2CH2CH3** (tertiary)

| Step | Action | Result |
|---|---|---|
| 1.2 | The longest chain is the butyl group (4 C). | butane |
| 2.1 | C* = 1. | |
| 5 | "ethyl" comes before "methyl". | |
| 6 | Assemble the name. | **N-ethyl-N-methylbutan-1-amine** (compare N-ethyl-N-propylbutan-1-amine, PIN, p.519) |
