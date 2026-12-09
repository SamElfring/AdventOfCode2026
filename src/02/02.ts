export function parse(input: string) {
    return input.split("");
}

const order = "roygbv";
const maxJump = order.length;

export function partOne(input: ReturnType<typeof parse>) {
    let pos = 0; // starts on red
    let total = 0;

    for (const c of input) {
        const target = order.indexOf(c);
        const d = (((target - pos) % maxJump) + maxJump) % maxJump || maxJump;
        total += d;
        pos = target;
    }

    return total;
}

export function partTwo(input: ReturnType<typeof parse>) {
    const key = (c: string) => (maxJump - order.indexOf(c)) % maxJump; // r=0, v=1, b=2, g=3, y=4, o=5

    const sorted = [...input].sort((a, b) => key(a) - key(b));

    let pos = 0;
    let total = 0;
    for (const c of sorted) {
        const target = order.indexOf(c);
        total += (((target - pos) % maxJump) + maxJump) % maxJump || maxJump;
        pos = target;
    }

    return total;
}
