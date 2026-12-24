# Control and PID | 6
> Look at the target, measure the difference, correct. Keep doing it.
~ Adjusting the shower. If it is cold you open the hot water (as much as the difference). If it is still a bit cold you open it a little more (the difference that has built up). If it starts to heat up fast you pull your hand back (the trend).
- **P (proportional):** The larger the difference, the harder you push. Alone it may never quite reach the target.
- **I (integral):** If a small difference lasts long, it collects it and goes after it. It removes the remaining error.
- **D (derivative):** If you are closing in too fast, it brakes. It reduces overshoot.
f: Output = Kp × e + Ki × ∫e dt + Kd × de/dt | e: the difference between target and measurement
ex: Target 60 °C, measured 50 °C, Kp = 4. The P part of the output? | e = 60 − 50 = 10 | 4 × 10 | Answer: 40 (for example 40% heater power)
@w pid
## Tuning by hand
1. Ki and Kd at zero. Raise Kp until it begins to swing slightly, then back off a little.
2. Raise Ki bit by bit until the lasting error closes.
3. If it overshoots, add Kd. With noisy measurements keep D small.
c: float e = target - measured;
c: sum += e * dt;
c: float slope = (e - previous) / dt;
c: output = Kp*e + Ki*sum + Kd*slope;
c: previous = e;
When the output hits its limit, stop adding to the sum (**anti-windup**). Otherwise the system shoots past the target and takes a long time to come back.
Where is it? Drone balance, ovens, 3D printers, the cruise control of a car.
r: P looks at now, I at the past, D at the future.; First P, then I, D last.; Limit the integral.
? Which term removes a small lasting error? | P | *I | D | :It adds up the error over time until it is gone.
? Which term reduces overshoot? | P | I | *D | :It looks at how fast you are approaching and brakes.
? What happens if Kp is far too large? | *The system swings back and forth | The system stops reacting | The error disappears at once | :It overcorrects every time, first one way, then the other.
