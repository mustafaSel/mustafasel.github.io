# Motors | 6
> One magnet chases another and the shaft turns.
t: Motor|How does it work?|Where?
t: Brushed DC|Brushes switch the current in turn|Toys, wipers
t: Brushless (BLDC)|Electronics does the switching|Drones, electric cars, fans
t: Stepper|Turns step by step|3D printers
t: Servo|Goes to the angle you tell it|Robot arms
t: Induction (AC)|A rotating field drags the rotor along|Factories, pumps, elevators
@sim hkopru
Swap the two ends and the motor turns the other way. This circuit of four switches is called an **H-bridge** (ready-made chips include the L298N and TB6612).
## The induction motor
Three phases make a rotating magnetic field in the windings. The rotor runs after it but always lags a little. This lag is called **slip**. If it caught up, no field lines would be cut and there would be no force.
f: ns = 60 × f ÷ p | Speed of the field (rpm). f: frequency, p: number of pole pairs
ex: 50 Hz, 2 pole pairs | 60 × 50 ÷ 2 | Answer: 1500 rpm. Under load the motor turns at about 1450
ex: What is the slip of that motor in percent? | (1500 − 1450) ÷ 1500 | 0.033 × 100 | Answer: about 3.3%
The modern way to change speed is to change the frequency: a **variable frequency drive (inverter)**. That is also the "inverter" written on air conditioners.
A motor connected directly draws **5 to 8 times** its normal current when it starts. That is why the lights dim for a moment.
!: Do not touch or open a motor that is connected to mains. It can start without warning, it catches sleeves and hair, and its capacitor can give a shock after it is switched off.
r: In a DC motor swap the ends to change direction.; ns = 60f/p.; Starting current is very high.
? 50 Hz, 1 pole pair. The speed of the field? | 1500 | *3000 | 1000 | :ns = 60 × f ÷ p = 60 × 50 ÷ 1.
? Which motor is used in a 3D printer? | Induction | *Stepper | Universal | :It moves in exact steps, so the position is always known.
? What is slip in an induction motor? | *The rotor lagging behind the rotating field | The belt sliding on its pulley | The shaft bending under load | :Without the lag there would be no force.
