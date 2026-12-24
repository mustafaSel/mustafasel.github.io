# PLC and automation | 5
> A PLC is the factory's Arduino, built to stand dust, vibration and heat.
In the past hundreds of relays were wired together. One small change meant taking the whole panel apart. With a PLC you change the connections **in the program**.
## How it works
1. Read the inputs (button, sensor).
2. Run the program from start to end.
3. Write the outputs (contactor, valve, lamp).
4. Go back to the start. One round every few milliseconds.
## Ladder language
It looks like a relay diagram so that electricians could learn it easily:
c: |--[ START ]--+--[/ STOP ]--( MOTOR )--|
c: |             |                        |
c: |--[ MOTOR ]--+                        |
[ ] is a contact, [/ ] an inverted contact, ( ) an output. Recognize it? This is latching, exactly.
~ Contacts in series are AND, contacts in parallel are OR. You already know logic gates.
## The layers of automation
Sensors and motors → PLC → operator screen (**HMI**) → **SCADA**, which watches the whole factory.
In industry an analog signal is mostly carried as **4 to 20 mA**. Why start at 4 and not 0? If you read 0 mA, you know the cable is **broken**.
ex: A 4 to 20 mA sensor measures 0 to 100 °C. You read 12 mA. The temperature? | (12 − 4) ÷ (20 − 4) = 0.5 | 0.5 × 100 | Answer: 50 °C
!: An emergency stop is never left to the program alone. It cuts the energy physically, through a safety relay.
r: Read, process, write, repeat.; Series = AND, parallel = OR.; With 4 to 20 mA, 0 means a broken cable.
? Two parallel contacts in ladder are which logic? | AND | *OR | NOT | :Either path lets the signal through.
? You read 0 mA on a 4 to 20 mA line. What does it mean? | *The cable is broken | The temperature is zero | The sensor is at its midpoint | :A healthy sensor always sends at least 4 mA.
? What is the advantage of a PLC over relays? | It switches larger currents by itself | It needs no electricity | *You change it by program, without rewiring | :New logic is only a download away.
