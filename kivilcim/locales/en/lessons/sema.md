# Reading a circuit diagram | 5
> A circuit diagram is the map of electronics. It shows symbols, not pictures of the parts.
~ It is like a metro map. It does not show real distances, it shows what is connected to what.
@w sembol
## Rules for reading
- A straight line is a wire. Its length and bends do not matter.
- If two lines cross and there **is a dot**, they are connected. No dot means one simply passes over the other.
- The plus supply is usually at the top, ground (GND) at the bottom.
- Signals come in on the left and go out on the right.
- Two points with the same name (two GNDs, for example) are connected even if no line is drawn between them.
## Letters
t: Letter|Part
t: R|Resistor
t: C|Capacitor
t: L|Inductor (coil)
t: D|Diode, LED
t: Q|Transistor
t: U or IC|Chip (integrated circuit)
t: S or SW|Switch
The numbers in R1, R2, R3 are only there to tell the parts apart.
r: In a diagram, connections matter, distance does not.; A dot at a crossing means connected, no dot means not.; All GNDs are the same point.
? Two wires cross in a diagram with no dot. Are they connected? | *No | Yes | Only if they are the same color | :A dot means a connection.
? Which part does the letter Q stand for? | Resistor | *Transistor | Capacitor | :R is a resistor, C is a capacitor, Q is a transistor.
? What does the length of a wire in a diagram tell you? | *Nothing | The real cable length | The resistance of the wire | :Lines are drawn long or short only to keep the diagram tidy.
