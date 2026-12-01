/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function (s, t) {
    let hashmap = {}
    if (s.length !== t.length) return false

    for (let i = 0; i < s.length; i++) {
        hashmap[s[i]] = (hashmap[s[i]] || 0) + 1
    }

    for (let i = 0; i < t.length; i++) {
        if (!hashmap[t[i]]) return false

        hashmap[t[i]] = hashmap[t[i]] - 1
        if (hashmap[t[i]] === 0) {
            delete hashmap[t[i]]
        }
    }

    return Object.keys(hashmap).length === 0
};