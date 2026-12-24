# Rectifier: from AC to DC | 6
> Inside a classic adapter there are four steps: shrink, make one-way, smooth, hold steady.
## 1. Half wave
One diode cuts off the negative half of the wave. Simple, but half of the wave is never used.
@sim yarim
## 2. Bridge (full wave)
Four diodes flip the negative half and use it too. Whichever end is plus, current reaches the output from the same direction.
@sim kopru
Close the switch to add the capacitor. The dips between the peaks fill up.
~ The capacitor is the water tank that takes over when the supply stops. The faucet may run in bursts, but you get a steady flow.
f: Ripple ≈ I ÷ (2 × f × C) | For a bridge. I is the load current, f = 50 Hz (60 Hz in the US)
ex: 100 mA load, 1000 µF | 0.1 ÷ (2 × 50 × 0.001) | Answer: 1 V of ripple
ex: A 9 V RMS transformer feeds a bridge. What DC does the capacitor charge to? | Peak: 9 × 1.414 = 12.7 V | Two diodes take 1.4 V | 12.7 − 1.4 | Answer: about 11.3 V
@task smooth
In the last step a **regulator** removes the remaining ripple and gives exactly 5 V.
Modern adapters are light. Instead of a heavy transformer they rectify first and then use a **switching** circuit that opens and closes tens of thousands of times a second. We will meet it in the advanced part.
!: Never try rectifying wall socket voltage at home. The capacitor stays at 325 V, and that kills. Use a ready-made low-voltage adapter.
r: Transformer, bridge, capacitor, regulator.; A bridge uses both halves and loses two diode drops (about 1.4 V).; Large capacitor, small ripple.
? How many diodes are in a bridge rectifier? | 1 | 2 | *4 | :Two of them conduct at any moment.
? What is the capacitor for? | *Smoothing the wave | Raising the average voltage without limit | Changing the direction of the current | :It fills at the peaks and feeds the load in between.
? The load current increases. The ripple: | *Increases | Decreases | Stays the same | :The bucket empties faster.
