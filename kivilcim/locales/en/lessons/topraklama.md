# Earthing (grounding) and the residual current device | 5
> Two protections that think of you before the fuse does.
Inside a washing machine the phase wire has worn through and touches the metal case. What happens?
- **Without earth:** The case is at 230 V. Whoever touches it sends the current through their own body into the earth.
- **With earth:** The current flows easily through the green-yellow wire. The case stays at a low voltage and the protection cuts the power.
## Residual current device (RCD)
It compares the current going out on the phase with the current coming back on the neutral. If they differ, the missing part is leaking somewhere, perhaps **through a person**. A 30 mA RCD then cuts the power in a tiny part of a second (in under 0.3 s, in practice faster).
~ A counter at a shop door. 100 people went in, 99 came out. Alarm!
ex: The phase carries 6.00 A out and 5.96 A returns on the neutral. Does a 30 mA RCD trip? | Difference: 6.00 − 5.96 = 0.04 A | 0.04 A = 40 mA | Answer: Yes, 40 mA is more than 30 mA.
t: Protection|What does it protect?
t: Circuit breaker|The cable, from overload and short circuit
t: 30 mA RCD|People
t: 300 mA RCD|The building, from fire
It has a button marked **T** (test). Press it at the intervals the manufacturer recommends (often monthly or every six months). It must trip. If it does not, it is broken.
x: "I have a circuit breaker, I can't get a shock." The breaker trips only above 16 A, but 0.03 A can kill you. It is the RCD that protects people.
x: "I have an RCD, nothing can happen to me." If you touch phase and neutral at the same time, the current goes out and comes back normally. The RCD sees no difference and does not trip.
!: An RCD does not prevent the shock, it cuts it short. It is a last line of defense, not permission to touch live parts.
r: Earth gives a fault a safe path.; An RCD compares what goes out with what comes back.; 30 mA to protect people.
? Which rating protects human life? | *30 mA | 300 mA | 16 A | :300 mA is for fire, 16 A is for the cable.
? What does an RCD compare? | The current now and an hour ago | The voltage of two sockets | *Current out on phase and back on neutral | :Any difference means a leak.
? You press the T button and the RCD does not trip. | *It is faulty and must be replaced | It is extra strong | That is normal if nothing is plugged in | :The button creates an artificial leak. A healthy device must trip.
