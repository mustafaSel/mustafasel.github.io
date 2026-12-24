# Phasors and complex numbers, gently | 7
> A phasor is an arrow that shows two things about a wave: how big it is and how far ahead or behind it is.
Adding two waves point by point is tiring work. Adding two arrows is easy. That is the whole trick.
~ Tell someone "walk 3 steps east, then 4 steps north". They end up 5 steps away, not 7. Direction counts. AC values also have a direction, and we call it **phase**.
@w faz
## Drawing the arrow
- The length of the arrow is the size of the wave.
- The angle of the arrow is its timing. Resistance points right (0°).
- A coil points straight up (+90°).
- A capacitor points straight down (−90°).
## Where does j come from?
We need a short way to say "turn a quarter turn left". Engineers write **j** for it. That is all. Turn twice and you face backwards, so j × j = −1. In math books the same thing is called i. In electronics i is already used for current.
f: Z = R + jX | R points right, X points up (coil) or down (capacitor)
f: \|Z\| = √(R² + X²) and tan φ = X ÷ R | Length and angle of the arrow
ex: R = 30 Ω, XL = 40 Ω in series. Write Z and find its size and angle. | Z = 30 + j40 | Size: √(900 + 1600) = 50 Ω | Angle: tan φ = 40 ÷ 30, so φ ≈ 53° | Answer: 50 Ω, 53°. Current lags voltage by 53°.
ex: The same circuit on 100 V AC. What is the current and the voltage on each part? | I = 100 ÷ 50 = 2 A | On R: 2 × 30 = 60 V | On L: 2 × 40 = 80 V | Check: √(60² + 80²) = 100 V | Answer: 2 A, 60 V and 80 V
See that? 60 + 80 is not 100, but the arrows still close the triangle. Kirchhoff's rule is still true, only with arrows.
## Adding and multiplying
- **To add:** Add right parts together and up parts together. (30 + j40) + (10 − j10) = 40 + j30.
- **To multiply:** Multiply the sizes, add the angles.
- **To divide:** Divide the sizes, subtract the angles.
ex: R = 40 Ω, XL = 50 Ω, XC = 20 Ω in series | Z = 40 + j50 − j20 = 40 + j30 | √(1600 + 900) | Answer: Size 50 Ω, angle about 37°
x: Adding voltages measured in AC with plain addition. The multimeter only shows the length of the arrow, not its direction.
r: A phasor is size plus angle.; j means "turn a quarter turn".; Coil is +j, capacitor is −j.
? What does multiplying by j do to an arrow? | Makes it disappear | Makes it twice as long | *Turns it a quarter turn | :90 degrees to the left, the length stays the same.
? Z = 6 + j8. What is the size of Z? | 14 Ω | *10 Ω | 2 Ω | :The length of the arrow: √(36 + 64) = √100.
? In the impedance of a capacitor, the reactance is written as: | +jXC | *−jXC | XC with no j | :A capacitor's arrow points down.
