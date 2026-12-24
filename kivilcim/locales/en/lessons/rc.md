# RC: how long it takes to fill | 5
> A resistor and a capacitor make an electronic hourglass.
Fill a bucket with a thin hose and it takes a long time. How thin the hose is: R. How big the bucket is: C.
f: τ = R × C | Time constant (seconds). In this time it fills to about 63%
@w rc
t: Time|How full
t: 1τ|63%
t: 2τ|86%
t: 3τ|95%
t: 5τ|99% (counted as full)
Why does it slow down toward the end? As the bucket fills, its own pressure pushes back against the incoming water. The difference shrinks, so the current shrinks.
@sim rc
ex: R = 10 kΩ, C = 100 µF | 10,000 × 0.0001 | τ = 1 second | Answer: Counted as full after 5 seconds
@tool rc
@task twoSeconds
r: τ = R × C.; After 5τ it counts as full.; This is the basis of timers.
? 1 MΩ and 1 µF: what is τ? | *1 s | 1 ms | 1000 s | :10⁶ × 10⁻⁶.
? How full is the capacitor after 1τ? | 50% | *63% | 100% | :Each τ closes 63% of the remaining gap. That is why it never quite reaches 100%.
? How do you get a longer delay? | Raise the voltage | Make both smaller | *Make R or C larger | :Voltage changes the level it reaches, not the time.
