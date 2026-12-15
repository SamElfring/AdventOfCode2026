export function parse(input: string) {
    return input
        .trim()
        .split("\n")
        .map((x) => x.split(""));
}

export function partOne(input: ReturnType<typeof parse>) {
    const rows = input.length;
    const cols = input[0]?.length ?? 0;
    let squares = 0;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (input[r]?.[c] !== "#") continue;

            const maxSize = Math.min(rows - 1 - r, cols - 1 - c);

            for (let size = 1; size <= maxSize; size++) {
                const topRight = input[r]?.[c + size] === "#";
                const bottomLeft = input[r + size]?.[c] === "#";
                const bottomRight = input[r + size]?.[c + size] === "#";

                if (topRight && bottomLeft && bottomRight) {
                    squares++;
                }
            }
        }
    }

    return squares;
}

export function partTwo(input: ReturnType<typeof parse>) {}
