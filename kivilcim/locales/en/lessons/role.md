# Relay | 4
> A relay is a big switch pressed by a small current.
Inside is an electromagnet and a metal tongue. You give the coil 5 V, the magnet pulls the tongue, and the tongue closes a contact in a separate circuit.
@sim role
~ You cannot move an elephant, but you can call out to its keeper. A small signal, a big job.
## Its pins
- **Coil (2 pins):** The small control current.
- **COM:** The common pin.
- **NO:** Normally open. Connects when the coil is on.
- **NC:** Normally closed. Disconnects when the coil is on.
The best part: the two circuits **never touch**. The 230 V side does not mix with the 5 V side.
ex: A 5 V relay coil has a resistance of 70 Ω. Can an Arduino pin (20 mA) drive it? | I = 5 ÷ 70 = 0.071 A | 71 mA is much more than 20 mA | Answer: No. Use a transistor and a protection diode.
## Its weak points
It is slow (about 10 ms), it clicks, and its contacts wear out over time. For fast switching you use a transistor, a MOSFET or a solid state relay (SSR).
!: Connecting mains to the contact side takes knowledge and authorization. While you are learning, use a 12 V lamp.
r: The coil pulls, the contact closes.; NO closes when it works, NC opens when it works.; The two circuits are electrically separate.
? What is the biggest benefit of a relay? | *A small signal switches a separate, large circuit | It raises the voltage of the load | It stores energy for a power cut | :Control side and load side do not touch.
? What does NO mean? | Never operates | *Normally open | Neutral output | :The contact is open while the relay rests and closes when the coil is on.
? Is a relay suitable for switching 1000 times per second? | Yes, if the coil voltage is high enough | Yes, that is what it is for | *No, it is too slow | :It needs about 10 ms per move. 1000 times a second leaves only 1 ms.
