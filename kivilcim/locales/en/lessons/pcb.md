# Circuit board (PCB) design | 6
> Turning the circuit on your breadboard into a real product.
## Steps
1. Draw the schematic. The free program **KiCad** is excellent for this.
2. Give every part its real footprint.
3. Place the parts. This is 80% of the job.
4. Draw the tracks.
5. Run the design rule check (DRC).
6. Send the Gerber files to the manufacturer.
## Golden rules
- Connectors at the edge, parts that work together side by side.
- A 100 nF capacitor as **close as possible** to the supply pin of the chip.
- Make one whole layer **ground**. Current wants to return right underneath the way it came, so do not cut its path.
- Power tracks wide, signal tracks thin. For 1 A on an outer layer about 0.5 mm, more is better.
- Keep high-current loops (a buck circuit) tiny, otherwise they become an antenna.
- Leave a wide gap between mains voltage and low voltage (standards give it in mm). Leave mains boards to experienced designers.
~ Like planning a town. First put the buildings (parts) in the right place. The roads then become easy.
ex: A track has 0.05 Ω and carries 2 A. How much voltage is lost and how much heat is made? | V = 2 × 0.05 = 0.1 V | P = 4 × 0.05 | Answer: 0.1 V and 0.2 W. Make it wider.
## Before you send it
Print it at 1:1 and put the parts on the paper. A wrong footprint is the most common mistake. Leave test points, you will certainly measure something on the first board.
r: Placement is everything.; An unbroken ground layer.; Check with a 1:1 printout.
? Where does the 100 nF go? | At the corner of the board | *Right next to the chip's supply pin | Next to the connector | :Every extra millimeter of track makes it slower.
? What is the most important step in PCB design? | *Placing the parts | Choosing the color of the board | Making all tracks equally wide | :With good placement the tracks almost draw themselves.
? What does the DRC do? | Tests whether the circuit idea works | Solders the board | *Checks the design rules | :It finds tracks that are too close, too thin or not connected.
