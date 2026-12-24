# PWM: switching on and off fast | 5
> To dim a lamp, do not change the voltage, change how long it stays on.
@w pwm
~ Turn a fan on for a second, off for a second. It seems to turn at half speed. Do this a thousand times a second and nobody notices.
f: Average = Vpeak × duty cycle | Duty cycle: the percentage of time it is on
ex: 12 V, 25% duty cycle | 12 × 0.25 | Answer: 3 V on average
ex: 1000 Hz PWM, 25% duty cycle. How long is it on in each cycle? | T = 1 ÷ 1000 = 1 ms | 1 × 0.25 | Answer: 0.25 ms on, 0.75 ms off
@sim pwm
## Why not dim with a resistor?
A resistor turns the extra into heat. With PWM the switch is either fully on (almost no voltage across it) or fully off (no current through it). Very little heat either way. Phone screens, LED lamps, motor drivers and electric cars all use PWM.
## Which frequency?
- LED: above 200 Hz, so the eye sees no flicker. For cameras, a few kHz.
- Motor: above 20 kHz, so the ear hears no whine.
- Servo motor: 50 Hz. A pulse width of 1 to 2 ms sets the angle.
r: The on-time percentage sets the power.; Very little heat, high efficiency.; The frequency is chosen for eye and ear.
? 5 V with a 60% duty cycle. The average? | 2 V | 5 V | *3 V | :Average = peak × duty cycle = 5 × 0.6.
? What is better about PWM than dimming with a resistor? | *Very little is lost as heat | The voltage stays perfectly smooth | It needs no switch at all | :The switch is either fully on or fully off.
? Why is motor PWM kept above 20 kHz? | So the motor turns 20,000 times a second | So the motor does not burn out | *So people cannot hear it | :Our hearing ends at about 20 kHz.
