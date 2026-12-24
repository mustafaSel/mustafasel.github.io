# Resistor color code | 5
> The colored rings on a resistor are a number. Each color is a digit.
@w renk
## How to read a 4-band resistor
1. Turn it so the gold or silver band is on the right.
2. The first two colors are two digits.
3. The third color tells you how many zeros to add.
4. The last band is the tolerance, how far off it may be.
ex: Yellow, violet, red, gold | Yellow 4, violet 7: 47 | Red 2: two zeros | 4700 Ω | Answer: 4.7 kΩ, 5% tolerance
ex: Brown, black, green, gold | Brown 1, black 0: 10 | Green 5: five zeros | 1,000,000 Ω | Answer: 1 MΩ, 5% tolerance
The colors: black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, gray 8, white 9. The middle part is the rainbow, from red to violet. That makes the rest easier to remember.
On 5-band resistors the first **three** bands are digits and the fourth is the number of zeros.
@tool renkkod
## Why is there a 470 but no 500?
Resistors are made in standard values: 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 and these times 10, 100 and so on. With 10% tolerance they cover everything in between. If your answer is 467, you take 470.
r: First two bands are digits, the third is the number of zeros.; Gold 5%, silver 10%, brown 1%.; Pick the nearest standard value, for an LED the next one up.
? How many ohms is brown, black, red? | 100 Ω | *1000 Ω | 102 Ω | :1, 0 and two zeros.
? Brown, black, orange? | 1 kΩ | *10 kΩ | 100 kΩ | :10 and three zeros.
? What does a gold band at the end mean? | Multiply by 5 | 10% tolerance | *5% tolerance | :A 1000 Ω resistor with a gold band is really between 950 and 1050 Ω.
