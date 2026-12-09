export function parse(input: string) {
    const a = input.split('\n').map(n => parseInt(n));

    const counts = new Map<number, number>();

    for (const n of a) {
        counts.set(n, (counts.get(n) ?? 0) + 1);
    }

    return counts;
}

export function partOne(input: ReturnType<typeof parse>) {
    return [...input]
        .sort(([, a], [, b]) => b - a)
        .slice(0, 3)
        .reduce((product, [value]) => product * value, 1);
}

export function partTwo(input: ReturnType<typeof parse>) {
    return [...input]
        .sort(([, a], [, b]) => a - b)
        .slice(0, 3)
        .reduce((product, [value]) => product * value, 1);
}
