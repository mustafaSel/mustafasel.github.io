# Clock and counters | 5
> The clock signal is the conductor of the orchestra. Everyone moves to its beat.
The clock is a regular 0-1-0-1 wave. A 3 GHz processor has 3 billion beats a second. It usually comes from a **quartz crystal**, which vibrates very steadily when you give it electricity. In a wristwatch it is 32,768 Hz. Why such an odd number? Because it is 2 to the power of 15. Halve it 15 times and you get exactly **1 second**.
## Counter
A flip-flop that flips on every beat halves the frequency. Chain them and they count in binary: 000, 001, 010, 011...
~ The mileage counter in a car: when the right wheel makes a full turn, it moves the one on its left by one.
ex: How far can 4 flip-flops count? | 2 × 2 × 2 × 2 = 16 states | Answer: From 0 to 15
ex: How many flip-flops do you need to count to 59? | 2⁵ = 32, not enough | 2⁶ = 64, enough | Answer: 6
Where are counters? Digital clocks, frequency meters, elevators, stopwatches, making PWM.
## Synchronous design
In a good design all flip-flops are connected to the **same** clock. The gates in between must finish their work before the next beat. This is what limits the speed of a processor.
r: The clock sets the rhythm.; Each flip-flop halves the frequency.; n flip-flops count 2ⁿ states.
? How many states can 3 flip-flops count? | 3 | 6 | *8 | :2³ = 8. Each flip-flop doubles the number of states.
? What is the frequency of a wristwatch crystal? | 50 Hz | *32,768 Hz | 1,000,000 Hz | :2¹⁵, so halving it 15 times gives 1 Hz.
? What does one flip-flop turn 1000 Hz into? | *500 Hz | 2000 Hz | 100 Hz | :It flips on every beat, so a full cycle takes two beats.
