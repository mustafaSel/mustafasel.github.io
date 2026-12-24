# Relay, SSR or MOSFET? | 6
> Several parts can switch a load. Which one you need depends on the load, the speed and the isolation.
~ Going to the shop, moving house, racing: a bicycle, a truck, a sports car. None of them is "the best". The right one depends on the job.
t: |BJT / MOSFET|Relay|SSR (triac type)
t: Load|DC|AC and DC|Usually AC only
t: Speed|Very fast|Slow (10 ms)|One half cycle (up to 10 ms at 50 Hz)
t: Isolation|No|Yes|Yes
t: Sound|Silent|Clicks|Silent
t: Loss when on|Small|Almost none|About 1 to 1.5 V, so it heats up
t: Lifetime|Very long|Contacts wear|Very long
@sim role
## The optocoupler: talking with light
Inside is an LED on one side and a light-sensitive transistor on the other. No wire connects the two sides, only light. The PC817 is a common one.
~ Two people in separate rooms signal through a window with a flashlight. They understand each other, but cannot touch.
An SSR has this same trick inside: your 5 V lights a small LED, and on the other side a **triac** switches the AC.
ex: An SSR carries 10 A and drops 1.2 V. How much heat? | P = V × I | 1.2 × 10 | Answer: 12 W. It needs a large heatsink.
ex: A relay contact of 0.05 Ω carries the same 10 A. | P = I² × R | 100 × 0.05 | Answer: 5 W at this value. A healthy contact is far lower, a worn one is higher.
## Quick choice
- LED strip, small DC motor, PWM: **MOSFET**.
- A few switchings a day, any kind of load, isolation: **relay**.
- Heater control many times a minute, silent: **SSR**.
x: Using a triac SSR for a DC load. A triac switches off only when the current drops to zero. DC never does that, so once it is on it stays on. For DC you need a DC-type SSR.
!: An SSR leaks a small current even when it is off, so the load side is never truly dead. When SSRs fail, they mostly fail in the ON position. Never rely on one alone to make something safe, and leave mains connections to an electrician.
r: DC and speed: MOSFET.; Isolation and rare switching: relay.; AC, silent and frequent: SSR with a heatsink.
? An LED strip will be dimmed with PWM. Which switch? | Relay | *MOSFET | Triac SSR | :Only a MOSFET is fast enough and suits DC.
? How does the signal cross an optocoupler? | *As light | As a magnetic field | Through a thin wire | :One LED, one light sensor, nothing electrical in between.
? Why must an SSR not be trusted as a safety switch? | It only works above 1000 V | It switches too fast for the eye | *It leaks when off and can fail in the on position | :For safety you need a physical disconnection.
