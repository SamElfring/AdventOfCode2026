export function parse(input: string) {
    return input
        .trim()
        .split(" ")
        .map((x) => x.slice(1, -1));
}

function press(screen: string, part: string) {
    if (part.indexOf("->") > 0) {
        const first = part.split("->")[0] ?? "";
        const second = part.split("->")[1] ?? "";

        return Number(screen.split(first).join(second)).toString();
    }

    if (part === "oct") {
        return Number(screen).toString(8);
    }

    if (part === "bksp") {
        return Number(screen.slice(0, -1)).toString();
    }

    if (part[0] === "*") {
        const amount = Number(part.slice(1));
        return (Number(screen) * amount).toString();
    }

    if (part[0] === "/") {
        const amount = Number(part.slice(1));
        return Math.floor(Number(screen) / amount).toString();
    }

    return Number(screen + part).toString();
}

export function partOne(input: ReturnType<typeof parse>) {
    const found = new Set(["0"]);
    let screens = ["0"];

    for (let i = 0; i < 3; i++) {
        const next: string[] = [];

        for (const screen of screens) {
            for (const part of input) {
                const result = press(screen, part);
                next.push(result);
                found.add(result);
            }
        }

        screens = next;
    }

    let sum = 0;
    for (const value of found) sum += Number(value);

    return sum;
}

export function partTwo(input: ReturnType<typeof parse>) {
    const found = new Set(["0"]);

    for (const screen of found) {
        for (const part of input) {
            const result = press(screen, part);
            if (result.length > 4) continue;

            found.add(result);
        }
    }

    let sum = 0;
    for (const value of found) sum += Number(value);

    return sum;
}
