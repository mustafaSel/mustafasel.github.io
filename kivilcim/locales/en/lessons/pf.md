# Power factor | 5
> It tells you how much of the power you draw from the grid does useful work.
~ Think of a frothy milkshake: the liquid is what you want, the froth only takes up space. You need a glass big enough for both. The froth is **reactive power**.
t: Power|Symbol|Unit|Meaning
t: Active|P|W|The part that does work
t: Reactive|Q|VAr|Goes back and forth, does no work
t: Apparent|S|VA|The total going through the cable
f: P = V × I × cos φ | cos φ = power factor, between 0 and 1
@w faz
Open up the phase with the slider: part of the power curve drops below zero. That part is energy going back to the grid.
Motors and transformers contain coils. They delay the current, so cos φ falls. For the same work, more current flows through the cable and heats it for nothing. That is why businesses above a certain size pay a **penalty** if they draw too much reactive energy.
## Power factor correction
A coil delays, a capacitor brings forward. Add capacitors of the right size to the site and the two cancel out. This is what the power factor correction panel in a factory does.
ex: 230 V, 10 A, cos φ = 0.8 | 230 × 10 × 0.8 | Answer: 1840 W of work, but the cable carries 2300 VA
ex: How much is the reactive power in the same example? | Q = √(S² − P²) | √(2300² − 1840²) | Answer: 1380 VAr
!: Correction panels carry 400 V, and their capacitors stay charged after switch-off. Only authorized people open them.
r: P = V × I × cos φ.; Low cos φ means cables heated for nothing.; It is corrected with capacitors.
? What does cos φ = 1 mean? | *All the power drawn does useful work | No power is being drawn | The circuit has a short | :Voltage and current rise and fall together, nothing flows back.
? What is mostly used for power factor correction? | Batteries | Diodes | *Capacitors | :Coils delay the current, capacitors bring it forward.
? What is the unit of apparent power? | W | *VA | VAr | :W is for active, VAr for reactive power.
