# Generators and DC machines | 6
> Turn a motor by hand and it becomes a generator. The machine is the same, only the direction of the energy changes.
~ A bicycle takes you uphill when you push the pedals. Going downhill, the wheels could turn the pedals. Same chain, opposite direction.
Take a small toy motor, connect an LED to its ends and spin the shaft quickly. The LED flashes. You have built a power station.
## Parts of a DC machine
- **Stator:** The part that stands still. It makes the magnetic field with magnets or windings.
- **Rotor (armature):** The turning part with the windings.
- **Commutator and brushes:** They swap the connection every half turn. In a motor this keeps it turning, in a generator it makes the output one-way.
## Back EMF: the motor's own brake
A turning motor also works as a generator and creates a voltage against the supply. This is **back EMF**. The faster it turns, the larger it gets.
f: E = k × n | Voltage produced rises with speed (n). k depends on the machine
f: I = (V − E) ÷ R | Current of a DC motor. R: winding resistance
ex: A 12 V motor with 1 Ω winding resistance makes 10 V of back EMF at full speed. The current? | (12 − 10) ÷ 1 | Answer: 2 A
ex: The same motor is stuck and cannot turn. | E = 0 | 12 ÷ 1 | Answer: 12 A! It burns out in a short time.
This is why a jammed motor heats up and why starting current is large.
## AC generators (alternators)
In a power station the magnet turns and the windings stand still. The large current then needs no brushes. The speed sets the frequency.
f: f = p × n ÷ 60 | p: pole pairs, n: speed (rpm)
ex: A generator with 1 pole pair must give 50 Hz. Its speed? | n = 60 × 50 ÷ 1 | Answer: 3000 rpm. A slow water turbine with 30 pole pairs turns at only 100 rpm.
A car's alternator also makes three-phase AC. Diodes inside turn it into DC for the battery.
## Braking that earns energy
When an electric car slows down, the motor becomes a generator and charges the battery. This is **regenerative braking**.
!: Never plug a generator into a wall socket at home. The electricity goes back into the street and can kill a technician who believes the line is dead. Use a transfer switch fitted by an electrician. Run gasoline generators outdoors only: their exhaust contains carbon monoxide, which kills without a smell.
r: Motor and generator are the same machine.; Back EMF limits the current as speed rises.; Speed and pole pairs set the frequency.
? Why does a jammed DC motor draw so much current? | The supply voltage rises | Its winding resistance becomes zero | *There is no back EMF | :E = 0, so only the small winding resistance limits the current.
? What does a commutator do? | *Swaps the winding connection every half turn | Cools the rotor | Raises the voltage like a transformer | :It keeps the force in the same direction.
? Why must a generator never be plugged into a wall socket? | The generator would turn too fast | Sockets only work with DC | *It can kill people working on the line | :The voltage goes out through your meter, and the transformer even steps it up.
