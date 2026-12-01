/**
 * @param {number[]} nums
 * @return {number}
 */
var countDominantElements = function (nums) {
    if (nums.length === 1) return 1;

    let count = 0;
    for (let i = 0; i < nums.length; i++) {
        // First element
        if (i === 0) {
            if (nums[i] >= nums[i + 1]) {
                count++;
            }
        }

        // Last element
        else if (i === nums.length - 1) {
            if (nums[i] >= nums[i - 1]) {
                count++;
            }
        }

        // Middle elements
        else {
            let average = (nums[i - 1] + nums[i + 1]) / 2;

            if (nums[i] >= average) {
                count++;
            }
        }
    }

    return count;
};