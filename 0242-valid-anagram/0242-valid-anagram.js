/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function (s, t) {
    // let hashmap = {}
    // if (s.length !== t.length) return false

    // for (let i = 0; i < s.length; i++) {
    //     hashmap[s[i]] = (hashmap[s[i]] || 0) + 1
    // }

    // for (let i = 0; i < t.length; i++) {
    //     if (!hashmap[t[i]]) return false

    //     hashmap[t[i]] = hashmap[t[i]] - 1
    //     if (hashmap[t[i]] === 0) {
    //         delete hashmap[t[i]]
    //     }
    // }

    // return Object.keys(hashmap).length === 0

    let s_hashmap = {}
    let t_hashmap = {}
    
    if (s.length !== t.length) return false

    for (let i = 0; i < s.length; i++) {
        s_hashmap[s[i]] = (s_hashmap[s[i]] || 0) + 1
        t_hashmap[t[i]] = (t_hashmap[t[i]] || 0) + 1
    }

    for (let i = 0; i < t.length; i++) {
        if (s_hashmap[s[i]] !== t_hashmap[s[i]]) {
            return false
        }
    }

    return true
};