/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function (nums) {
    //     for (let i = 0; i < nums.length; i++) {
    //         if (nums[i] === 0) {
    //             let j = i + 1

    //             while (j < nums.length && nums[j] === 0) {
    //                 j++
    //             }

    //             if (j < nums.length) {
    //                 [nums[i], nums[j]] = [nums[j], nums[i]]
    //             }
    //         }
    //     }

    //     return nums

    let j = 0

    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== 0) {
            [nums[i], nums[j]] = [nums[j], nums[i]]
            j++
        }
    }

    return nums
};