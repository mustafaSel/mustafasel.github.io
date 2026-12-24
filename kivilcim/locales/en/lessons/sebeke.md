# Earthing (grounding) systems: TT, TN and IT | 6
> Every building is connected to earth, but not in the same way. Two or three letters tell you how.
~ Three ways out of a building in a fire: your own staircase (TT), the staircase shared with the main building (TN), and a building where the first spark cannot start a fire at all (IT).
## Reading the letters
- **First letter, the supply side:** T means the transformer's neutral is connected to earth. I means it is isolated from earth.
- **Second letter, the user side:** T means the building has its own earth electrode. N means the metal cases are connected to the neutral of the transformer.
t: System|How does it work?|Where is it used?
t: TT|The building has its own earth electrode|Many homes in Türkiye, France, Italy
t: TN-S|Earth and neutral come from the transformer on separate wires|Sites with their own transformer, factories
t: TN-C-S|One shared wire (PEN) up to the building, then separated|Buildings in Germany, the UK and Türkiye
t: IT|No direct link to earth, faults are monitored|Operating theaters, some industry
## Why is an RCD vital in TT?
In TT the fault current goes through the soil. Soil has resistance, so the current is small, too small for a circuit breaker.
ex: TT: the total earth resistance is 20 Ω. A phase touches the case. Does a B16 breaker trip at once? | I = 230 ÷ 20 = 11.5 A | A B16 needs up to 5 × 16 = 80 A for instant tripping | Answer: No, it does not trip at all. A 30 mA RCD trips right away.
ex: TN: the total loop resistance is 0.5 Ω. The same fault. | I = 230 ÷ 0.5 = 460 A | 460 is far above 80 A | Answer: The breaker trips instantly.
## How low must the earth resistance be?
f: RA × IΔn ≤ 50 V | RA: earth resistance, IΔn: rating of the RCD. 50 V is the touch voltage limit
ex: With a 300 mA RCD, the highest earth resistance? | 50 ÷ 0.3 | Answer: about 167 Ω. In practice much lower values are aimed for, and regulations or the network company may set the limit.
x: Joining neutral and earth inside a socket to "make an earth". If the neutral breaks, the case of every device becomes live at 230 V. This has killed people.
!: Only a licensed electrician may choose, build or change an earthing system, and it must be measured with a proper instrument. In Türkiye and Europe a water pipe is not an earth electrode. A gas pipe never is, anywhere.
r: TT: own electrode, an RCD is a must.; TN: fault current returns by wire and is large.; IT: the first fault does not cut the power.
? What does the second letter T in "TT" tell you? | The neutral wire is missing | The building has two transformers | *The building has its own earth electrode | :The first T is about the supply, the second about the user.
? Why can a breaker alone not protect you in a TT system? | *The soil keeps the fault current too small | Breakers do not work with soil nearby | TT systems have a lower voltage | :The breaker waits for a large current that never comes. The RCD needs only 30 mA.
? Why do operating theaters use an IT system? | It is the cheapest system | It needs no cables | *A first fault does not cut the power | :The fault is reported and repaired without stopping the operation.
