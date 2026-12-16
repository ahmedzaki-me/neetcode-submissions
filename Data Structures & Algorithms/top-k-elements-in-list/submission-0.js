class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let numsMap = new Map();
        for (let i = 0; i < nums.length; i++) {
            if (numsMap.has(nums[i])) {
                numsMap.set(nums[i], numsMap.get(nums[i]) + 1);
            } else {
                numsMap.set(nums[i], 1);
            }
        }

        let newArr = [];
        for (let i = 0; i <= nums.length; i++) {
            newArr.push([]);
        }

        numsMap.forEach((value, key) => {
            newArr[value].push(key);
        });
console.log(newArr)
        let output = [];

        for (let i = newArr.length -1; i >= 0 && k > output.length; i--) {
            if (newArr[i].length > 0) {
                output.push(...newArr[i]);
            }
        }

        return output;
    }
}
