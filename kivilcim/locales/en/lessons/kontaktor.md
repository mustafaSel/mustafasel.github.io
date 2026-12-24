# Contactor, latching, star-delta | 6
> The alphabet of the factory: start, stop and a circuit that remembers.
A **contactor** is a heavy-duty relay made for large loads such as motors. When its coil gets voltage it connects all three phases at once.
## Latching
You press Start and let go. How does the motor keep running?
1. You press Start and the contactor pulls in.
2. An **auxiliary contact** on the contactor closes too and opens a second path beside the Start button.
3. You release Start and the current keeps flowing through the auxiliary contact.
4. Press Stop, the path breaks and everything resets.
~ You pushed a door open, went in and now hold it open with your own foot. It stays open until someone moves your foot.
The nice part: if the power fails and comes back, the motor does **not** start by itself. This is very important for safety.
## Star-delta starting
The motor starts in star: each winding sees 230 V instead of 400 V, and the current drawn from the mains drops to **one third**. The starting force drops to one third too, so it suits light starts. When it has sped up, it changes to delta and gives full power. If the star and delta contactors pulled in together there would be a short circuit, so they lock each other out.
ex: A motor draws 60 A when started directly in delta. How much in star? | One third | 60 ÷ 3 | Answer: 20 A
## Protection for the motor
- **Thermal overload relay:** If the motor struggles and draws too much current, it slowly heats up and opens.
- **Motor protection switch:** Overload and short-circuit protection in one.
- **Phase failure relay:** Stops the motor if one phase is lost.
!: These panels carry 400 V. Practice the control logic with a 24 V training set or in a simulator. Real panels are for trained and authorized people.
r: A contactor is a big relay.; Latching is memory made with an auxiliary contact.; In star the starting current drops to one third.
? What makes latching work? | *The contactor's auxiliary contact | A larger fuse | The Stop button | :It keeps the coil fed after you release Start.
? What is star-delta for? | Reversing the motor | *Lowering the starting current | Doubling the speed | :In star the current from the mains is one third.
? What does a thermal relay protect against? | Water | Lightning | *Overload | :A motor that works too hard for too long overheats.
