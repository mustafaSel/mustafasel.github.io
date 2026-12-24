# Boolean algebra and Karnaugh maps | 7
> The fewer gates you use, the cheaper, faster and more reliable your circuit is. Here is how to simplify it.
In logic, AND is written like multiplying (A·B) and OR like adding (A + B). A line or a stroke means NOT: A′ is "not A".
~ "If it rains and I am outside, or it rains and I am not outside, I get my umbrella." Outside or not makes no difference. Shorter: "If it rains, I get my umbrella."
## Rules worth knowing
t: Rule|In words
t: A·1 = A, A + 0 = A|These change nothing
t: A·0 = 0, A + 1 = 1|These decide everything
t: A + A′ = 1|One of the two is always true
t: A·B + A·B′ = A|B drops out, as in the umbrella
t: (A·B)′ = A′ + B′|De Morgan: the line breaks, AND becomes OR
t: (A + B)′ = A′·B′|De Morgan: the line breaks, OR becomes AND
ex: Simplify A·B + A·B′ + A′·B | First two: A·(B + B′) = A | A + A′·B = A + B | Answer: A + B. A single OR gate!
## The Karnaugh map: simplifying by eye
Write the truth table into a square. Neighboring boxes must differ in only one variable, so the order is 00, 01, 11, 10.
t: AB \ C|0|1
t: 00|0|0
t: 01|0|1
t: 11|1|1
t: 10|0|1
1. Circle neighboring 1s in groups of 1, 2, 4 or 8. Make the groups as large as you can.
2. A box may be in more than one group. The edges count as neighbors too.
3. In each group, drop the variable that changes and keep the ones that stay the same.
4. Join the groups with OR.
ex: Read the map above. | Row 11 is full: A = 1, B = 1, C changes: A·B | C = 1, rows 01 and 11: B·C | C = 1, rows 11 and 10: A·C | Answer: A·B + B·C + A·C. This is a majority vote: 1 if at least two inputs are 1.
@sim kapilar
x: Ordering the rows 00, 01, 10, 11. Between 01 and 10 two variables change at once, so the neighbors are wrong and so is the answer.
r: If A·B + A·B′ then only A is left.; De Morgan turns AND into OR.; In a Karnaugh map look for the largest groups.
? What does A + A′ equal? | 0 | *1 | A | :Something is either true or not true. One of them always holds.
? What does (A·B)′ equal by De Morgan? | A′·B′ | *A′ + B′ | A + B | :The line breaks and AND turns into OR.
? In a Karnaugh map, what order do the rows follow? | 00, 01, 10, 11 | *00, 01, 11, 10 | 11, 10, 01, 00 in any order | :Each step may change only one variable.
