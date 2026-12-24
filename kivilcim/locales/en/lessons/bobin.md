# Inductor (coil) | 5
> An inductor is a wound-up wire. It does not like its current to change suddenly.
~ Think of a heavy flywheel. It is hard to get turning, but once it turns it is hard to stop. The current in a coil behaves the same way. Its unit is the **henry (H)**.
@sim rl
Close the switch: the current rises slowly. A coil is the sibling of the capacitor, but the opposite one:
t: |Capacitor|Inductor
t: What will not change suddenly?|Voltage|Current
t: Where is the energy kept?|Electric field|Magnetic field
t: Under steady DC it ends up as|An open circuit (no current)|A plain wire
f: τ = L ÷ R | Time constant in an RL circuit
ex: L = 20 H, R = 20 Ω, as in the circuit above | 20 ÷ 20 | Answer: τ = 1 second
## The coil kicks back
Cut the current of a coil suddenly and it says "no, I will keep flowing" and produces hundreds of volts. This is why a contactor sparks and why transistors die. The fix: put a **diode** across the coil, pointing the opposite way. The current circles through the diode and fades out. A car's spark plug uses this kick on purpose.
r: An inductor resists changes in current.; It stores energy in a magnetic field.; If there is a coil, put a protection diode next to it.
? A coil resists a sudden change of what? | *Current | Voltage | Temperature | :Like a flywheel: hard to start, hard to stop.
? Why is a diode put across a relay coil? | To make the relay switch faster | *To absorb the voltage spike when the current is cut | To let the relay run on AC | :Without it, the spike can destroy the transistor driving the coil.
? An ideal coil has had steady DC for a long time. What does it act like? | A battery | An open circuit | *A plain wire | :Nothing changes any more, so there is nothing to resist.
