# Cable size and voltage drop | 5
> A thin cable brings two troubles: it heats up and it loses volts along the way.
~ At the end of a long thin hose, water only dribbles. At the end of a long thin cable, a lamp is dim.
f: ΔV = 2 × L × I × ρ ÷ A | L: one-way length (m), A: cross-section (mm²), for copper ρ ≈ 0.0175
The 2 at the front is there because the current goes and comes back.
ex: 20 m, 10 A, 2.5 mm² copper | 2 × 20 × 10 × 0.0175 ÷ 2.5 | Answer: 2.8 V. That is 1.2% of 230 V, no problem.
ex: The same cable, but for a 12 V LED strip | It still loses 2.8 V | 12 − 2.8 = 9.2 V | Answer: 23% lost. The LEDs are dim!
This is why thick cable matters at low voltage. In RVs, cars and solar systems the cables are thick.
@tool kablo
The calculator gives two results: a cold cable (20 °C, ρ = 0.0175) and a hot cable at full load (standard design value, ρ = 0.0225). The second is about 29% higher: the standard takes 0.018 for 20 °C and multiplies it by 1.25. Real copper at 70 °C has about 20% more resistance, so the result is on the safe side. Use the hot value when you choose a size.
## Three questions when choosing a size
1. Can it carry the current without overheating?
2. Is the voltage drop acceptable? (Usually 3% to 5%)
3. Is the fuse no larger than the limit of the cable?
x: Running a heater from a cable reel that is still wound up. A wound cable cannot cool and melts. Unroll it completely.
!: Cables in walls are chosen by the electrician according to the regulations. A cable that is too thin burns inside the wall where nobody sees it.
r: Long, thin, high current = large drop.; At low voltage the drop hurts more.; Unroll cable reels before use.
? The cross-section doubles. The voltage drop: | Stays the same | Doubles | *Halves | :A is in the bottom of the formula.
? Why does thick cable matter in a 12 V system? | *A few lost volts are a large share of 12 V | 12 V is more dangerous than 230 V | Thin cable does not conduct at 12 V | :2.8 V is 1% of 230 V but 23% of 12 V.
? Where does the 2 in the formula come from? | A safety margin | Two phases | *The wire out and the wire back | :Current uses the length of the cable twice.
