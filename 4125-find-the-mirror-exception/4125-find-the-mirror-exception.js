/**
 * @param {number[]} nums
 * @return {number}
 */
var findMirrorException = function (nums) {
    let map = new Set(nums);
    console.log(map)

    for (let i = 0; i < nums.length; i++) {
        let num = Number(String(nums[i]).split("").reverse().join(""))
        if (!map.has(num)) {
            return nums[i]
        }
    }

    return -1
}
