# Reactance and impedance | 6
> In AC, capacitors and coils also make things difficult, but how difficult depends on the frequency.
~ Think of pushing a heavy swing. Slowly is easy, but try to push it very fast and it cannot keep up. A coil dislikes fast change, a capacitor dislikes slow change.
f: XL = 2π × f × L | Coil: harder as frequency rises
f: XC = 1 ÷ (2π × f × C) | Capacitor: easier as frequency rises
This difficulty is called **reactance**, and its unit is also the ohm. The difference from resistance: it makes no heat, it takes energy and gives it back.
ex: Reactance of a 10 µF capacitor at 50 Hz? | 2π × 50 × 0.00001 = 0.00314 | 1 ÷ 0.00314 | Answer: about 318 Ω
**Impedance (Z)** is resistance and reactance combined. They do not simply add, they add like the sides of a right triangle:
f: Z = √(R² + X²) | X = XL − XC
ex: R = 30 Ω in series with a coil reactance of 40 Ω | √(900 + 1600) = √2500 | Answer: 50 Ω (not 70!)
Why a right angle? In a coil the current comes **after** the voltage, by a quarter turn. In a capacitor it comes **before** it. They do not peak at the same moment, so you cannot simply add them.
@w faz
r: Coils hold back high frequency, capacitors hold back low frequency.; Z = √(R² + X²).; Reactance makes no heat.
? Frequency goes up. A capacitor's reactance: | Goes up | *Goes down | Stays the same | :f is in the bottom of the formula, so XC shrinks.
? R = 6 Ω and X = 8 Ω in series. Z? | 14 Ω | *10 Ω | 2 Ω | :√(36 + 64) = √100. They do not simply add.
? In a coil, how is the current timed against the voltage? | *It comes later | It comes earlier | They peak together | :A coil resists change, so its current falls behind by a quarter turn.
