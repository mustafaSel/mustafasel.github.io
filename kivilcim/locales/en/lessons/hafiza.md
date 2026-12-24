# Memory: latch and flip-flop | 6
> Wrap two gates around each other and the circuit starts to remember.
@sim sr
Set the upper input to 0, then back to 1. The output stayed at 1. Do the same with the lower input and it goes back to 0. The circuit does not forget the **last order**.
~ A light switch: you press it, take your hand away, and it stays where it is.
## D flip-flop
The most used memory cell. "The moment the clock rises, copy the value at the input and hold it until the next clock."
~ A camera. It captures whatever is there the moment you press the button. People move afterwards, but the photo does not change.
Eight side by side store 1 byte (a **register**). Connect them so the data moves along and you get a **shift register**: with a 74HC595 you drive 8 LEDs from 3 pins.
ex: How many flip-flops do you need to store 4 bytes? | 1 byte = 8 bits | 4 × 8 | Answer: 32 flip-flops
## Kinds of memory
t: Type|How does it store?|When power is lost
t: SRAM|Latch (6 transistors)|Forgets, very fast
t: DRAM|Tiny capacitor|Forgets, must be refreshed all the time
t: Flash (USB stick, SSD)|Trapped electrons|Remembers
r: Feedback creates memory.; A D flip-flop takes a photo at the clock edge.; Flash remembers without power.
? When does a D flip-flop copy its input? | *At the edge of the clock | All the time while powered | Only at power-on | :Between two edges the input may change as it likes.
? Which one remembers when power is lost? | SRAM | DRAM | *Flash | :Its electrons are trapped in an insulated spot.
? How many flip-flops store 1 byte? | 1 | *8 | 256 | :One flip-flop holds one bit.
