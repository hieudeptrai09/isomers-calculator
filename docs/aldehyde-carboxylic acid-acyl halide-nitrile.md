# Naming saturated aldehydes, carboxylic acids, acyl halides and nitriles with one group (IUPAC 2013): algorithm

Source: _Nomenclature of Organic Chemistry. IUPAC Recommendations and Preferred Names 2013_ (Favre & Powell), file `iupac blue book.pdf`.

- References are written as `[rule code, p.N]`.
- `p.N` is the **PDF page number** of that file. This version has no printed page numbers.
- The algorithm produces the **Preferred IUPAC Name (PIN)**, with eight deliberate exceptions for C₁/C₂ compounds (see Step 0).
- No isotopes and no stereodescriptors.

---

## Input / Output

- **Input:** an acyclic, saturated compound, given as a tree of carbon atoms. It contains **exactly one** of these groups, and no other characteristic group:

| Group | Formula | Class | Name pattern |
|---|---|---|---|
| aldehyde | R–CHO | class 15 | `…al` |
| carboxylic acid | R–COOH | class 7a | `…oic acid` |
| acyl halide | R–COX, X = F, Cl, Br, I | class 10 | `…oyl fluoride / chloride / bromide / iodide` |
| nitrile | R–CN | class 14 | `…nitrile` |

  All C–C bonds are single. R is H or a saturated alkyl tree.
- **Output:** its name, for example `2-ethyl-3-methylbutanoic acid`, `2-methylpropanal`, `3-methylpentanoyl chloride` or `3-methylbutanenitrile`.

**Key fact used throughout.** The group's own carbon (the C of –CHO, –COOH, –COX, –CN) is **part of the parent chain**. The suffixes "al" and "oic acid" replace the final "e" of the alkane name, so they already include that carbon [P-66.6.1.1.1, p.691; P-65.1.2, p.579]. The suffix "nitrile" denotes –(C)N, so it includes that carbon too [P-66.5.1 (1), p.686; P-66.5.1.1.1, p.686]. That carbon has at most **one** carbon neighbour, so it is always at the **end** of the chain.

The group is the principal characteristic group, because it is the only one present [P-41 Table 4.1, p.360–361].

---

## Step 0: Retained names and the user's choices

The book keeps some traditional names as PINs. This system uses systematic names instead for all of them, marked **(user's choice)**.

```
Let C* be the group's carbon and N the total number of carbons.

N = 1 (no R carbon):
    HCOOH  → "methanoic acid"     (user's choice; the PIN is "formic acid";
                                   "methanoic acid" is the systematic name
                                   given by the book)        [P-65.1.1.1, p.575]
    HCHO   → "methanal"           (user's choice; the PIN is "formaldehyde";
                                   "methanal" is the systematic name given
                                   by the book)              [P-66.6.1.2.1, p.692]
    HCOX   → "methanoyl <halide>" (user's choice; the PIN is "formyl <halide>",
                                   e.g. formyl bromide)      [P-65.5.1, p.615]
             "methanoyl" is formed from "methanoic acid" by the rule
             "oic acid" → "oyl"                              [P-65.1.7.4.1, p.598]
    HCN    → "methanenitrile"     (user's choice; the PIN is "formonitrile";
                                   "methanenitrile" is the systematic name
                                   given by the book)        [P-66.5.1.2.1, p.687]
N = 2 (CH3–C*):
    CH3COOH → "ethanoic acid"       (user's choice; the PIN is "acetic acid")
                                                    [P-65.1.1.1, p.575]
    CH3CHO  → "ethanal"             (user's choice; the PIN is "acetaldehyde";
                                     "ethanal" is the systematic name given
                                     by the book)    [P-66.6.1.2.1, p.692]
    CH3COX  → "ethanoyl <halide>"   (user's choice; the PIN is "acetyl <halide>",
                                     e.g. acetyl chloride)  [P-65.5.1, p.615]
    CH3CN   → "ethanenitrile"       (user's choice; the PIN is "acetonitrile";
                                     "ethanenitrile" is the systematic name
                                     given by the book)    [P-66.5.1.2.1, p.687]
STOP
```

- Methane and ethane derivatives can never carry alkyl prefixes here, because any alkyl group would make the chain longer. So these names always appear unsubstituted.
- All other acids are named systematically. Do not use butyric acid, isobutyric acid and so on [P-65.1.2, p.579; P-65.1.1.2.4, p.578].
- Nitriles follow the acids: their preferred names correspond to the preferred names of the acids [P-66.5.1 (2), p.686]. Functional class names such as "pentyl cyanide" are not PINs [P-66.5.1.1.1, p.686].

---

## Step 1: Choose the principal chain

```
1.1  The principal chain MUST CONTAIN C*. The parent must have the maximum
     number of principal characteristic groups, here 1 > 0. This comes
     BEFORE chain length.                                  [P-44.1.1, p.374; P-44.1, p.374]
     C* is a chain end, so:
     C := all chains that START at C* (C* = atom 1).

1.2  Keep only the chains in C with the greatest number of carbon atoms.
                                                           [P-44.3 (b), p.399; P-44.3.2, p.399–400;
                                                            P-44.1.4, p.377]
     e.g. (CH3)2CH–COOH → 2-methylpropanoic acid (PIN)     [P-65.1.1.2.4, p.578]

1.3  IF one chain remains THEN go to Step 2.

1.4  P-44.4.1 (h) asks for the lowest locant for the suffix. It never
     decides here, because C* is always atom 1. The other criteria of
     P-44.4.1 do not apply to a saturated compound, so the choice passes
     to P-45.                                              [P-44.4.1, p.401; P-44.4.1.8, p.407;
                                                            P-44.0 Note 1, p.374; P-45.0, p.413]

1.5  Keep only the chains with the MAXIMUM NUMBER of substituent prefixes.
     (Each prefix counts once, so "dimethyl" counts as 2.)   [P-45.2.1, p.415]
     e.g. 2-ethyl-3-methylbutanoic acid, not 2-(propan-2-yl)butanoic acid
          (see worked example 1)
     IF one chain remains THEN go to Step 2.

1.6  Keep only the chains with the LOWEST substituent locant set.
                                                           [P-45.2.2, p.417; P-14.3.5, p.74]
     IF one chain remains THEN go to Step 2.

1.7  Keep only the chains whose prefix locants are LOWEST when read IN ORDER
     OF CITATION in the full name (Steps 2–6).              [P-45.2.3, p.419]
     IF one chain remains THEN go to Step 2.

1.8  Keep the chain whose name is EARLIER in alphanumerical order.
                                                           [P-45.5, p.424; P-14.5, p.80]

1.9  ELSE the remaining chains are equivalent by symmetry. Pick any of them.
```

---

## Step 2: Number the principal chain

```
2.1  C* gets locant 1, and the chain is numbered from C* to the other end.
     The principal characteristic group must get the lowest locant, and
     C* is a chain end.                                    [P-14.4 (c), p.76; P-61.1 (d), p.503;
                                                            P-65.1.2.3, p.581]
     There is NEVER a choice of direction. The substituent rules
     P-14.4 (f),(g) are never needed for numbering here.
```

---

## Step 3: Name each substituent (side chain)

C* and its group are always in the principal chain (Step 1.1), so every substituent is a **saturated alkyl group**. Name each branch exactly as for alkanes. If a branch has branches of its own, name those the same way (this step is recursive).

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
     c) IF still tied: apply P-45.2 (Steps 1.5–1.8) to the substituent.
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
     tert-pentyl or neopentyl in a PIN.                    [P-29.6.2.2, p.314; P-29.6.3, p.316;
                                                            P-57.1.4, p.471]
```

---

## Step 4: Group identical substituents and add multiplying prefixes

```
4.1  For each distinct substituent, collect all its locants. Cite every
     locant, including 2 (e.g. 2-methylpropanoic acid, 2,2-dimethyl…).
                                                           [P-14.3.3, p.70; P-65.1.1.2.4, p.578]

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

Only the substituent prefixes are alphabetized. The ending (`al`, `oic acid`, `oyl <halide>`, `nitrile`) always stays at the end [P-15.1.5.3, p.91; P-14.5, p.80].

```
5.1  For a SIMPLE prefix, alphabetize on the substituent name and ignore
     di/tri/….                                             [P-14.5.1, p.80–81]
     e.g. 2-ethyl-3,3-dimethyl…  ("e" < "m")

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
6.1  Alkane name of the principal chain (N carbons, C* included):
     propane, butane, pentane, …, decane, undecane, dodecane, …, icosane,
     henicosane, …                                         [P-21.2.1, p.145; P-14.2.1, p.69;
                                                            P-14.2.1.2, p.69]

6.2  Add the ending for the group. Never write a locant for the group: C* is
     always atom 1, and terminal locants are not cited for monoacids,
     aldehydes, acyl halides and nitriles derived from acyclic hydrocarbons.
                                                           [P-14.3.4.1, p.71; P-65.1.2, p.579]

     ALDEHYDE  –CHO:
         replace the final "e" of the alkane name with "al"
             butane → butanal, pentane → pentanal (PIN)    [P-66.6.1.1.1, p.691; P-16.7.1 (a), p.137]

     CARBOXYLIC ACID  –COOH:
         replace the final "e" with "oic acid" (two words)
             butane → butanoic acid (PIN), decanoic acid    [P-65.1.2, p.579]
         The space before "acid" is required.              [P-16.2.5 (a), p.123]

     ACYL HALIDE  –COX:
         a) Form the acyl group name: change "oic acid" to "oyl"
                butanoic acid → butanoyl, propanoic acid → propanoyl
                                                           [P-65.1.7.4.1, p.598; P-65.1.7.2, p.594]
         b) Add the class name as a SEPARATE word (functional class
            nomenclature):
                X = F → fluoride,  Cl → chloride,  Br → bromide,  I → iodide
                                                           [P-65.5.1, p.614–615 (Table 6.3)]
                e.g. hexanoyl fluoride (PIN), propanoyl chloride
         The space between the two words is required.     [P-16.2.5 (b), p.124]
         In a PIN use "propanoyl", not "propionyl" (and likewise for
         similar traditional names).                       [P-65.1.7.4.1, p.598]

     NITRILE  –CN:
         add "nitrile" to the FULL alkane name. Do NOT elide the final "e",
         because "nitrile" starts with a consonant.
             hexane → hexanenitrile (PIN), butane → butanenitrile
                                                           [P-66.5.1.1.1, p.686; P-16.7.1 (a), p.137]
         Do not use the "-carbonitrile" suffix. It is used only when –CN is
         attached to a ring or a heteroatom, or when more than two –CN groups
         are on one chain.                                 [P-66.5.1.1.2–P-66.5.1.1.3, p.686]

6.3  name := [prefix_1]-[prefix_2]-…-[prefix_k][parent with ending]
     where each prefix is  <locants>-<multiplier><substituent>,
     taken in the order from Step 5.
     The prefixes attach to the first word only:
         3-methylbutanoic acid, 2,2-dimethylpropanal, 3-methylpentanoyl chloride,
         3-methylbutanenitrile

6.4  Punctuation:
     • Use commas between locants: 2,2-                  [P-16.2.1 (a), p.122]
     • Use a hyphen between a locant and letters, and after a ")" that is
       followed by a locant.                             [P-16.2.4.1 (a),(b), p.123]
     • Put no hyphen between bis/tris and "(".           [P-16.2.4.2, p.123]
     • Write the name in lower case, with no spaces except the required ones
       in 6.2.                                           [P-16.2.5, p.123–124; P-16.0, p.122]

6.5  Enclosing marks:
     • Put parentheses around compound and complex prefixes, and around simple
       prefixes that carry a locant, e.g. 2-(propan-2-yl).
                                                         [P-16.5.1.1, p.129; P-16.5.1.3, p.130]
     • Nest the marks as ( ) → [ ] → { }.                [P-16.5.4, p.134]
     • Enclosing marks are never omitted in a PIN.       [P-16.5, p.129]

6.6  Do not elide the final vowel of a multiplier before a substituent name:
     "tetramethyl".                                      [P-16.7.2 (e), p.138]
```

---

## Worked examples

**1. (CH3)2CH–CH(CH2CH3)–COOH**

| Step | Action | Result |
|---|---|---|
| 1.1 | Chains start at C* (the COOH carbon). | |
| 1.2 | Two chains from C* have 4 C. Chain A is C*–CH–CH(CH3)–CH3. Chain B is C*–CH–CH2–CH3 (through the ethyl group). | A, B (butane) |
| 1.5 | A has 2 prefixes (ethyl at 2, methyl at 3). B has 1 prefix (propan-2-yl at 2). | keep A [P-45.2.1] |
| 2.1 | C* = 1. | |
| 5.1 | "ethyl" comes before "methyl". | |
| 6 | Assemble the name. | **2-ethyl-3-methylbutanoic acid** |

**2. (CH3)2CH–CHO**

| Step | Action | Result |
|---|---|---|
| 1.2 | The longest chain from C* has 3 C. | propane |
| 2.1 | C* = 1, so the methyl is at 2. | |
| 6 | Assemble the name. | **2-methylpropanal** (compare 2-methylpropanoic acid, P-65.1.1.2.4, p.578) |

**3. CH3CH2–CH(CH3)–CH2–COCl**

| Step | Action | Result |
|---|---|---|
| 1.2 | The longest chain from C* is C*–CH2–CH–CH2–CH3, with 5 C. | pentane |
| 2.1 | C* = 1, so the methyl is at 3. | |
| 6.2 | pentanoic acid becomes pentanoyl, then add " chloride". | |
| 6 | Assemble the name. | **3-methylpentanoyl chloride** |

**4. CH3–CO–Br**

| Step | Action | Result |
|---|---|---|
| 0 | N = 2, acyl halide. | **ethanoyl bromide** (user's choice; the PIN is acetyl bromide, P-65.5.1, p.615) |

**5. (CH3)2CH–CH2–CN**

| Step | Action | Result |
|---|---|---|
| 1.2 | The longest chain from C* (the CN carbon) is C*–CH2–CH–CH3, with 4 C. | butane |
| 2.1 | C* = 1, so the methyl is at 3. | |
| 6.2 | butane + "nitrile", with no elision. | |
| 6 | Assemble the name. | **3-methylbutanenitrile** |
