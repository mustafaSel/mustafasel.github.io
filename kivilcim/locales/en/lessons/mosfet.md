# MOSFET | 5
> A faucet opened by voltage, not by current. The building block of every modern chip.
Its legs: **gate**, **drain**, **source**. The gate is insulated and draws no steady current. It only looks at the voltage on it.
@sim mosfet
~ A BJT is a faucet whose lever you must keep pressing. A MOSFET is like a light switch: once you flip it, holding it takes no effort.
## Why are MOSFETs used for motors and LED strips?
Their resistance when on is very low, for example 0.02 Ω. With 5 A flowing, heat = 25 × 0.02 = 0.5 W. A BJT doing the same job would lose several watts.
ex: A MOSFET with 0.05 Ω carries 4 A. How much heat? | P = I² × R | 16 × 0.05 | Answer: 0.8 W. Without a heatsink a TO-220 package reaches about 75 °C, hot enough to burn. Fit a small heatsink.
## Things to watch
- Gate threshold: if you drive it with 5 V or 3.3 V, choose a **logic level** type (IRLZ44N for 5 V). Models like the IRF540 want 10 V to open fully.
- Put 10 kΩ between gate and ground. Otherwise a floating gate switches on by itself.
- With a coil as load, a protection diode is a must.
- Static electricity can punch through the gate. Touch grounded metal before you touch its legs.
r: It works with voltage, the gate draws no steady current.; Low RDS(on) means little heat.; Do not leave the gate floating.
? What turns a MOSFET on? | Current through the drain | Current into the base | *Gate-to-source voltage | :The gate is insulated, only the voltage counts.
? 10 A flows through an on-resistance of 0.01 Ω. The heat? | 0.1 W | *1 W | 10 W | :P = I² × R = 100 × 0.01.
? Why is the gate tied to ground with 10 kΩ? | *To keep it off when there is no signal | To limit the current of the motor | To make it switch on faster | :A floating gate picks up noise and may switch on by itself.
