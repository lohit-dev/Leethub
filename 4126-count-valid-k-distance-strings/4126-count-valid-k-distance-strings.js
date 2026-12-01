/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var countValidStrings = function (n, k) {
    let result = 1
    let mod = 10 ** 9 + 7

    for (let i = 0; i < Math.min(n, k); i++) {
        result = (result * 26) % mod
    }

    for (let i = k; i < n; i++) {
        result = (result * 25) % mod
    }

    return result
};