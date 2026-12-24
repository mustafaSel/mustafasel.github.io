# A circuit that adds | 5
> Connect a few gates the right way and your circuit does math.
Binary has only four additions: 0+0=0, 0+1=1, 1+0=1, 1+1=**10**. In the last one the sum is 0 and the carry is 1.
Look at the table: the "sum" column is the same as **XOR**, and the "carry" column is the same as **AND**!
@sim toplayici
This is called a **half adder**. One that also adds the carry from the previous place is a **full adder**: two half adders and an OR.
~ Like building blocks: transistors make gates, gates make adders, 64 adders make the arithmetic of a 64-bit processor. Big things are small things stacked up.
ex: Add 0110 and 0011 (6 + 3) | Rightmost: 0 + 1 = 1 | 1 + 1 = 10, write 0, carry 1 | 1 + 0 + 1 = 10, write 0, carry 1 | 0 + 0 + 1 = 1 | Answer: 1001 = 9
## What about subtraction?
The same circuit! Flip all the bits of the number, add 1, then add. This is called **two's complement**.
ex: 5 − 3, 4 bits | 3 = 0011 → flipped 1100 → +1 = 1101 | 0101 + 1101 = 1 0010 | Throw away the extra 1 at the front | Answer: 0010 = 2
r: Sum is XOR, carry is AND.; A full adder takes the carry too.; Subtraction is flipping and adding.
? In a half adder, what is the "sum" output for 1 + 1? | *0 | 1 | 2 | :1 + 1 = 10. The sum is 0 and the carry is 1.
? Which gate makes the carry output? | *AND | OR | XOR | :There is a carry only when both are 1.
? What is different about a full adder? | It can only add equal numbers | It works with decimal numbers | *It also takes the carry from the previous place | :That is what lets you chain them for longer numbers.
