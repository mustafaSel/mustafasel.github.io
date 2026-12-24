# Switching power: buck and boost | 6
> Lower or raise a voltage without turning it into heat.
~ Carrying water with a bucket: you scoop small amounts from a big tank and pour them into another. If you spill nothing, there is no loss. The bucket here is the **inductor**.
## Buck (step-down)
A switch opens and closes, and an inductor and a capacitor take the average.
f: Vout = D × Vin | D: duty cycle, 0 to 1
ex: 5 V from 12 V | D = 5 ÷ 12 | Answer: 42% on, 58% off
## Boost (step-up)
First the switch conducts and fills the inductor with energy. Then the switch cuts the current. The kick of the inductor adds its voltage on top of the input. A power bank that makes 5 V USB from a 3.7 V battery does this.
f: Vout = Vin ÷ (1 − D) | As D grows, the voltage rises
ex: 20 V from 5 V | 1 − D = 5 ÷ 20 = 0.25 | Answer: D = 75%
These formulas are for ideal parts. In a real circuit D is slightly larger to make up for losses.
## Comparison
t: |Linear (7805)|Switching
t: Efficiency|30 to 60%|85 to 95%
t: Noise|Very little|Yes, needs filtering
t: Can it step up?|No|Yes
The type in a phone adapter is a **flyback**: instead of the inductor there is a small transformer that both lowers the voltage and isolates you from the mains. Because the frequency is high (65 kHz and above) the transformer stays tiny.
x: Thinking that stepping up also gives more power. From 5 V 2 A (10 W) you get at most 0.5 A at 20 V, in reality a bit less.
!: The input side of a mains switching supply holds about 325 V DC, even for a while after unplugging. Learn with low-voltage buck and boost modules, do not open adapters.
r: Buck: V × D. Boost: V ÷ (1 − D).; The inductor carries the energy.; High frequency, small parts.
? Buck, 24 V in, D = 0.5. Output? | *12 V | 48 V | 24 V | :Vout = D × Vin = 0.5 × 24.
? Boost, 6 V in, D = 0.5. Output? | 3 V | *12 V | 6 V | :Vout = Vin ÷ (1 − D) = 6 ÷ 0.5.
? How does a power bank make 5 V from 3.7 V? | With a linear regulator | With a voltage divider | *With a boost converter | :A divider and a linear regulator can only go down.
