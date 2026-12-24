# Comparator and Schmitt trigger | 5
> A circuit that answers "which one is bigger?" with yes or no.
Leave an op-amp without feedback and it becomes a referee: if the + input is larger the output goes to the ceiling, if the − input is larger it goes to the floor.
@sim termostat
The left side gives a voltage that depends on temperature, the potentiometer sets the limit. Thermostats, low battery warnings and automatic watering all work this way.
## The indecision problem
When the temperature is exactly at the limit, tiny noise makes the output flick on and off like mad.
~ If an air conditioner switched on at 24 degrees and off at 24 degrees, it would click ten times a second. If it switches on at 25 and off at 23, the problem is gone.
This pair of limits is called **hysteresis**, and the circuit is a **Schmitt trigger**. It is made by feeding a little of the output back to the + input through a resistor (positive feedback).
ex: A comparator runs on 5 V. The − input gets 2.5 V from a divider, the sensor gives 2.7 V to the + input. The output? | Compare: 2.7 is larger than 2.5 | The + side wins | Answer: High
A ready-made comparator chip, the **LM393**, is faster than an op-amp. Its output is open collector, so it needs a resistor up to plus (a pull-up).
r: A comparator races two voltages.; Hysteresis stops the chatter.; The LM393 output needs a pull-up resistor.
? + input 3 V, − input 2 V. The output? | 1 V | Low | *High | :The + input is larger. A comparator does not subtract, it decides.
? What is hysteresis good for? | *It stops chatter at the limit | It raises the gain | It stores energy for later | :Switching on and off at two different levels leaves noise no chance.
? What stops a fridge motor from clicking on and off all the time? | A fuse with a higher rating | A thicker mains cable | *Different on and off temperatures | :That is hysteresis at work.
