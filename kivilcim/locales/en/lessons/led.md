# LED | 5
> An LED is a one-way light and it must always be used with a resistor.
An LED is a **diode**: it lets current through only from plus to minus. If you put it in backwards it does not light, and at low voltage it usually survives. Turn it around and it works. A reverse voltage above about 5 V can damage it.
t: Color|Voltage it keeps for itself
t: Red|1.8 to 2.1 V
t: Yellow, green|2 to 2.4 V
t: Blue, white|2.9 to 3.3 V
~ An LED is a door with a threshold. Below the threshold nothing gets through. Above it, the door swings wide open. You need a guard at the door: the resistor.
f: R = (Vsource − Vled) ÷ I | 10 to 20 mA is a good choice for the current
ex: Blue LED on 5 V USB, 10 mA | (5 − 3) ÷ 0.010 | Answer: 200 Ω. Use the standard 220 Ω.
ex: Red LED on a 12 V supply, 15 mA | (12 − 2) ÷ 0.015 = 667 Ω | Next standard value: 680 Ω | Power: 10 × 0.015 = 0.15 W | Answer: 680 Ω, ½ W. The double power margin rule asks for 0.3 W, so ¼ W is too close
@sim led
Select the resistor and take it below 50 Ω. You will see the LED burn out. Parts are free here, in real life they are not.
@tool ledr
@task safeLed
r: Long leg is plus.; A resistor is a must.; Blue and white need about 3 V, red about 2 V.
? An LED is put in backwards. What usually happens? | It shines brighter | It explodes right away | *It does not light | :A diode conducts in one direction only.
? 9 V, red LED (2 V), 20 mA. Which resistor? | *350 Ω | 450 Ω | 35 Ω | :7 ÷ 0.02. Do not forget to subtract the 2 V of the LED.
? Why may a blue LED stay dim on a 3 V battery? | 3 V batteries give alternating current | Blue light needs more time | *Its own threshold is around 3 V | :There is almost no voltage left over to push current.
