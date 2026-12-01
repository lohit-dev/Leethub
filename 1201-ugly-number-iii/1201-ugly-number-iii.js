/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var nthUglyNumber = function (n, a, b, c) {
    // let lcmValue = lcm(a, b, c)
    // let count = 0

    // for (let i = 1; i < lcmValue; i++) {
    //     if (i % a === 0 || i % b === 0 || i % c === 0) {
    //         count++
    //         if (count === n) {
    //             return i
    //         }
    //     }
    // }
    let upperBound = n * Math.min(a, b, c);

    let left = 1;
    let right = upperBound;

    while (left < right) {
        let middle = Math.floor((left + right) / 2);

        let multiplesOfA = Math.floor(middle / a);
        let multiplesOfB = Math.floor(middle / b);
        let multiplesOfC = Math.floor(middle / c);

        let multiplesOfAB = Math.floor(middle / lcm(a, b));
        let multiplesOfAC = Math.floor(middle / lcm(a, c));
        let multiplesOfBC = Math.floor(middle / lcm(b, c));

        let multiplesOfABC = Math.floor(middle / lcm(lcm(a, b), c));

        let totalUglyNumbers =
            multiplesOfA + multiplesOfB + multiplesOfC + multiplesOfABC
            - (multiplesOfAB + multiplesOfAC + multiplesOfBC);

        if (totalUglyNumbers >= n) {
            right = middle;
        } else {
            left = middle + 1;
        }
    }

    return left;
};

function lcm(a, b) {
    return (a * b) / gcd(a, b)

    // let first = (a * b) / gcd(a, b)
    // return (first * c) / gcd(first, c)
}

function gcd(a, b) {
    if (b === 0) return a
    return gcd(b, a % b)
}