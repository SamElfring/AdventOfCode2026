export function parse(input: string) {
    const [seedLine, startLine, lengthLine] = input.trim().split("\n");

    return {
        seed: seedLine?.split(": ")[1],
        start: Number(startLine?.split(": ")[1]),
        length: Number(lengthLine?.split(": ")[1])
    };
}

function getCharAt(seed: string, pos: number): string {
    let p = pos; // 1-based position

    while (p > seed.length) {
        let currentLen = seed.length;
        let N = 0;

        while (currentLen < p) {
            N++;
            currentLen += N;
        }

        const prevLen = currentLen - N;

        const offset = p - prevLen;

        const end = 2 * N - 1;
        p = end - (offset - 1);
    }

    return seed[p - 1] ?? "";
}

export function partOne(input: ReturnType<typeof parse>) {
    // Old solution, use part twos for faster time
    // let newSeed = input.seed ?? "";

    // for (let N = 1; N < input.start + input.length; N++) {
    //     const idx = N - 1;
    //     let append = newSeed.substring(idx, idx + N);
    //     const reversed = append.split("").reverse().join("");

    //     newSeed += reversed;
    // }

    // return newSeed.substring(input.start - 1, input.start + input.length - 1);

    // Faster solution
    const seed = input.seed ?? "";
    const start = input.start;
    let password = "";

    for (let i = 0; i < input.length; i++) {
        password += getCharAt(seed, start + i);
    }

    return password;
}

export function partTwo(input: ReturnType<typeof parse>) {
    const seed = input.seed ?? "";
    const start = input.start + 100000000000000;
    let password = "";

    for (let i = 0; i < input.length; i++) {
        password += getCharAt(seed, start + i);
    }

    return password;
}
