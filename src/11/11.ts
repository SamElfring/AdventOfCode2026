export function parse(input: string) {
    return input.split("\n").map((x) => x.slice(6));
}

export function partOne(input: ReturnType<typeof parse>) {
    let acc = 2026;

    for (let equation of input) {
        const parts = equation.trim().split(" ");

        let expression = "";

        for (let i: number = 0; i < parts.length; i++) {
            const token = parts[i];

            if (token === undefined || token === "" || token === "acc")
                continue;

            if (token === "+" || token === "-") {
                expression = token;
                continue;
            }

            const num = Number(token);

            const ifAt = parts.indexOf("if", i);
            if (ifAt !== -1) {
                const operator = parts[ifAt + 2]; // `<` or `>`
                const bound = Number(parts[ifAt + 3]);

                if (operator == "<" && acc >= bound) break;
                if (operator == ">" && acc <= bound) break;
            }

            if (expression === "+") acc += num;
            else if (expression === "-") acc -= num;
            else acc = num - acc; // no operator seen yet: `N - acc`

            break;
        }
    }

    return acc;
}
export function partTwo(input: ReturnType<typeof parse>) {}
