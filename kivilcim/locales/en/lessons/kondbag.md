# Capacitors and coils in series and parallel | 5
> Coils add up like resistors. Capacitors do exactly the opposite.
## Capacitors in parallel
Put two buckets side by side and join them at the bottom: you can hold more water. Capacitances simply add.
f: C total = C1 + C2 | In parallel, capacitors add up
ex: 100 µF and 220 µF in parallel | 100 + 220 | Answer: 320 µF
## Capacitors in series
In series the plates end up further apart, and the result gets smaller. The formula is the one you know from parallel resistors.
f: C = (C1 × C2) ÷ (C1 + C2) | In series, the result is smaller than the smallest one
ex: Two 100 µF capacitors in series | (100 × 100) ÷ (100 + 100) | 10,000 ÷ 200 | Answer: 50 µF
So why would anyone do that? Because they share the voltage. Two equal 16 V capacitors in series can work at up to about 32 V. In practice a balancing resistor is placed across each one, otherwise the sharing is unequal.
~ Parallel is widening a bucket. Series is stacking two thin walls: it stands up to more pressure but holds less.
## Coils
f: L series = L1 + L2 | Coils behave like resistors, as long as they do not affect each other
f: L parallel = (L1 × L2) ÷ (L1 + L2) | Smaller than the smallest one
ex: 10 mH and 15 mH in series, then in parallel | Series: 10 + 15 = 25 mH | Parallel: 150 ÷ 25 = 6 mH | Answer: 25 mH and 6 mH
t: Part|In series|In parallel
t: Resistor|Adds up|Gets smaller
t: Inductor|Adds up|Gets smaller
t: Capacitor|Gets smaller|Adds up
## A trick you will use often
Many circuits put a large and a small capacitor side by side, for example 100 µF and 100 nF. The large one handles slow changes, the small one handles very fast ones.
x: Connecting two capacitors charged to different voltages directly in parallel. A very large current flows for a moment and sparks. Discharge them first.
r: Capacitors add up in parallel.; In series they get smaller but share the voltage.; Coils follow the same rules as resistors.
? Two 10 µF capacitors in parallel give: | 5 µF | 10 µF | *20 µF | :In parallel, capacitances add.
? Two 10 µF capacitors in series give: | *5 µF | 10 µF | 20 µF | :For two equal ones in series, half.
? Why would you put capacitors in series? | To get more capacitance | *To withstand a higher voltage | To make them charge more slowly | :They share the voltage. The price is a smaller capacitance.
