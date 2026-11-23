# Naming saturated esters with one –COO– group (IUPAC 2013): algorithm

Source: _Nomenclature of Organic Chemistry. IUPAC Recommendations and Preferred Names 2013_ (Favre & Powell), file `iupac blue book.pdf`.

- References are written as `[rule code, p.N]`.
- `p.N` is the **PDF page number** of that file. This version has no printed page numbers.
- The algorithm produces the **Preferred IUPAC Name (PIN)**, with two deliberate exceptions for the C₁/C₂ acid parts (see Step 2.0).
- No isotopes and no stereodescriptors.

---

## Input / Output

- **Input:** an acyclic, saturated ester **R–CO–O–R′**, given as a tree of atoms.
  - The formula is CₙH₂ₙO₂, with n ≥ 2.
  - There is exactly one –CO–O– bridge and no other characteristic group. All C–C bonds are single.
  - R is H or a saturated alkyl tree. R′ is a saturated alkyl tree.
- **Output:** its PIN, for example `propan-2-yl 3-methylbutanoate`.

**How an ester is named.** PINs for esters are always **functional class names** [P-65.6.3.2.1, p.620; P-65.6.3.3.1, p.622]:

```
   <organyl group R′>  <space>  <anion of the acid R–COOH>
   e.g.  ethyl acetate (PIN),  tert-butyl octanoate (PIN)
```

- The anion name comes from the acid name by changing "-ic acid" to "-ate" [P-65.6.1, p.618].
- The organyl group (the "alcohol" part) is cited as a **separate word** in front of the anion [P-65.6.1, p.618; P-65.6.3.3.1, p.622].
- Substitutive names (alkoxy…oxo, acyloxy…) are used only when a group with higher priority is present. That never happens here [P-65.6.3.2.3, p.621].

---

## Step 1: Split the molecule into its two components

```
1.1  Find C*, the carbon that carries both the =O and the single-bonded –O–.
1.2  ACID component := C* plus everything bonded to C* on the carbon side (R).
     This is R–C*(=O)–O⁻, the anion of the acid R–COOH.  [P-65.6.3.1.1, p.620]
1.3  ALCOHOL ("hydroxylic") component := the carbon tree R′ bonded to the
     single-bonded O. It is named as an organyl group whose free valence
     is the carbon bonded to that O.                       [P-65.6.3.1.1, p.620; P-65.6.3.3.1, p.622]
1.4  The two components are named INDEPENDENTLY. No carbon chain crosses
     the –O– bridge, and the components share no locants.
```

---

## Step 2: Name the acid component (the anion)

This is exactly the carboxylic acid procedure (see `aldehyde-carboxylic acid-acyl halide-nitrile.md`), followed by the "-ate" change.

### 2.0 Retained acid names (C₁ and C₂ acid parts)

```
IF R = H     (H–COO–R′)    THEN anion := "methanoate"
     (user's choice; the PIN uses "formate", from formic acid)
                                                           [P-65.1.1.1, p.575; P-65.6.1, p.618]
IF R = CH3   (CH3–COO–R′)  THEN anion := "ethanoate"
     (user's choice; the PIN uses "acetate", from acetic acid, e.g.
      ethyl acetate (PIN))                                 [P-65.1.1.1, p.575; P-65.6.3.2.1, p.620]
     These two anions never carry substituent prefixes here, because any
     alkyl group on them would make the chain longer.
     → go to Step 3
```

### 2.1 Choose the principal chain of the acid component

```
a) The chain must START at C* (C* = atom 1). C* belongs to the "-oic acid"
   suffix and is a chain end.                             [P-65.1.2, p.579; P-44.1.1, p.374]
b) Keep only the LONGEST such chains.                      [P-44.3 (b), p.399; P-44.3.2, p.399–400]
c) IF tied: the chain with the MAXIMUM NUMBER of substituent prefixes.
                                                           [P-45.2.1, p.415]
d) IF tied: the LOWEST locant set for the prefixes.         [P-45.2.2, p.417; P-14.3.5, p.74]
e) IF tied: the lowest locants IN ORDER OF CITATION.        [P-45.2.3, p.419]
f) IF tied: the name that is earlier alphanumerically.     [P-45.5, p.424]
g) ELSE the chains are equivalent.
```

### 2.2 Number the acid chain

```
C* = 1, numbered toward the other end. There is never a choice of direction.
                                                           [P-14.4 (c), p.76; P-65.1.2.3, p.581]
```

### 2.3 Name the substituents on the acid chain

All substituents are saturated alkyl groups. Name them by the **alkyl rules (Step 4)**. Group identical ones with di, tri, … (or di(propan-2-yl) and the like). Order them alphanumerically by **Step 5**.

### 2.4 Form the anion name

```
a) Acid name: replace the final "e" of the alkane name with "oic acid"
       butane → butanoic acid                              [P-65.1.2, p.579]
   C* never gets a locant.                                 [P-14.3.4.1, p.71; P-65.1.2, p.579]
b) Anion: change "-oic acid" to "-oate"
       butanoic acid → butanoate, octanoic acid → octanoate
                                                           [P-65.6.1, p.618; P-65.6.3.3.1, p.622]
c) Put the substituent prefixes, with their locants, in front of the anion
   name, written as one word:
       3-methylbutanoate, 2,2-dimethylpropanoate, 2-ethyl-3-methylbutanoate
   All prefix locants are cited.                           [P-14.3.3, p.70]
```

---

## Step 3: Name the alcohol component (the organyl group R′)

R′ is named as a substituent group whose free valence is the carbon bonded to O.

```
3.1  IF R′ = –C(CH3)3 THEN name := "tert-butyl"
         e.g. tert-butyl octanoate (PIN), not 1,1-dimethylethyl octanoate
                                                           [P-65.6.3.3.1, p.622; P-29.6.1, p.312–313]

3.2  Choose R′'s principal chain. It must contain the attachment carbon.
     a) Take the LONGEST chain.                            [P-29.4.1, p.310; P-44.3, p.399]
        e.g. pentan-2-yl, not 1-methylbutyl
     b) IF tied: give the free valence the LOWEST locant.  [P-29.3.2.2, p.304; P-44.4.1.9, p.407]
     c) IF still tied: apply P-45.2 (more prefixes, lower locants, …).
                                                           [P-29.4.1, p.310; P-45.2, p.415]

3.3  Number R′'s chain: the free valence gets the lowest locant first, then
     its branches get the lowest locants.                  [P-29.3.2.2, p.304; P-29.4.1, p.310–311]

3.4  Form the name:
     IF the free valence is at the chain end (locant 1) THEN
         "alkyl" type: methyl, ethyl, propyl, butyl, 2-methylpropyl,
         3-methylbutyl, 2,2-dimethylpropyl, …              [P-29.2 (1), p.301; P-29.3.2.1, p.303;
                                                            P-57.1.1.1, p.469–470]
     ELSE
         "alkanyl" type: propan-2-yl, butan-2-yl, pentan-3-yl,
         2-methylbutan-2-yl, 3-methylbutan-2-yl, …         [P-29.2 (2), p.301; P-29.3.2.2, p.304]
     Branches on R′'s chain are written as prefixes inside the organyl name,
     ordered by Step 5 and multiplied by Step 4.2.

3.5  Do NOT use isopropyl, isobutyl, sec-butyl, isopentyl, tert-pentyl or
     neopentyl.                                            [P-29.6.2.2, p.314; P-29.6.3, p.316;
                                                            P-57.1.4, p.471]

3.6  The organyl group is a separate WORD, not a substituent prefix, so it is
     NOT put in parentheses:
         propan-2-yl ethanoate, 2-methylpropyl butanoate
     (Compare the functional class names "hexan-2-yl chloride" and
      "2-chloroethyl ethyl ether" in the book.)            [P-65.6.1, p.618; P-61.3.1, p.508;
                                                            P-63.2.4.1, p.543]
```

---

## Step 4: Rules for alkyl substituents (used in Steps 2.3 and 3.4)

```
4.1  Name each branch as an alkyl substituent: tert-butyl for –C(CH3)3;
     otherwise take the longest chain from the attachment atom, give the
     free valence the lowest locant, then break ties with P-45.2. Use the
     "alkyl" or "alkanyl" form as in 3.4.                  [P-29.4.1, p.310; P-29.2, p.301;
                                                            P-29.6.1, p.312]

4.2  Group identical substituents and cite every locant:
     • count = 1 → no multiplier ("mono" is not used)      [P-14.2.1.1.2, p.69]
     • simple substituent → di, tri, tetra, …; use parentheses when it has
       a locant, starts with a multiplying term, or starts with "dec":
       di(propan-2-yl), di(dodecyl), tri(decyl)            [P-16.3.3 (b), p.124–125;
                                                            P-16.3.4 (a),(c),(d), p.125–126]
     • substituted substituent → bis, tris, … with parentheses
                                                           [P-16.3.5 (a), p.126]
     • every locant is cited (2,2-dimethyl)                [P-14.3.3, p.70]
```

---

## Step 5: Alphanumerical order of prefixes (inside each component)

```
5.1  Simple prefixes: alphabetize on the name and ignore di/tri/….
     e.g. 2-ethyl-3,3-dimethyl…                            [P-14.5.1, p.80–81]
5.2  Compound prefixes: the first letter of the complete name.
                                                           [P-14.5.2, p.81]
5.3  Compare Roman letters first, then italics: butyl < tert-butyl.
                                                           [P-14.5.3, p.81]
5.4  Identical letters: the lower locant at the first point of difference
     comes first.                                          [P-14.5.4, p.82]
```

---

## Step 6: Build the name

```
6.1  name := <organyl group from Step 3> + " " + <anion from Step 2>
                                                           [P-65.6.1, p.618; P-65.6.3.3.1, p.622]
6.2  The single space between the two words is required.   [P-16.2.5 (b), p.124]
6.3  Inside each word:
     • Use commas between locants and hyphens between locants and letters.
                                                           [P-16.2.1 (a), p.122; P-16.2.4.1, p.123]
     • Put parentheses around substituent prefixes that contain a locant or
       are compound: 2-(propan-2-yl)butanoate. Nest them ( ) → [ ] → { }.
                                                           [P-16.5.1.1, p.129; P-16.5.1.3, p.130;
                                                            P-16.5.4, p.134]
     • Write the name in lower case.                       [P-16.0, p.122]
     • Do not elide the final vowel of a multiplier: "tetramethyl".
                                                           [P-16.7.2 (e), p.138]
```

---

## Worked examples

**1. CH3–CO–O–CH2CH3**

| Step | Action | Result |
|---|---|---|
| 1 | The acid part is CH3–C*, so R = CH3. R′ = CH2CH3. | |
| 2.0 | R = CH3, so the anion is ethanoate. | ethanoate |
| 3.4 | R′ is ethyl. | ethyl |
| 6 | Assemble the name. | **ethyl ethanoate** (user's choice; the PIN is ethyl acetate, P-65.6.3.2.1, p.620) |

**2. CH3–[CH2]6–CO–O–C(CH3)3**

| Step | Action | Result |
|---|---|---|
| 2.1–2.4 | The chain from C* has 8 C, so the acid is octanoic acid. | octanoate |
| 3.1 | R′ = –C(CH3)3. | tert-butyl |
| 6 | Assemble the name. | **tert-butyl octanoate** (PIN, P-65.6.3.3.1, p.622) |

**3. (CH3)2CH–CH2–CO–O–CH(CH3)2**

| Step | Action | Result |
|---|---|---|
| 2.1 | The longest chain from C* is C*–CH2–CH–CH3, with 4 C. | butane |
| 2.2–2.4 | The methyl is at 3. | 3-methylbutanoate |
| 3.2–3.4 | R′ is CH(CH3)2. Its longest chain has 3 C, with the free valence at 2. | propan-2-yl |
| 6 | Assemble the name. | **propan-2-yl 3-methylbutanoate** |

**4. CH3CH2–CH(CH3)–CO–O–CH2–CH(CH3)2**

| Step | Action | Result |
|---|---|---|
| 2.1 | The longest chain from C* is C*–CH–CH2–CH3, with 4 C, and a methyl at 2. | 2-methylbutanoate |
| 3.2–3.4 | R′ is CH2–CH(CH3)–CH3. Its longest chain has 3 C, with the free valence at 1 and a methyl at 2. | 2-methylpropyl |
| 6 | Assemble the name. | **2-methylpropyl 2-methylbutanoate** |

**5. H–CO–O–CH3**

| Step | Action | Result |
|---|---|---|
| 2.0 | R = H, so the anion is methanoate. | methanoate |
| 3.4 | R′ is methyl. | methyl |
| 6 | Assemble the name. | **methyl methanoate** (user's choice; the PIN is methyl formate) |
