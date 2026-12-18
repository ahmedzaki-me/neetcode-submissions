class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let output = [];
        let n = 1;

        for (let j = 0; j < nums.length; j++) {
            output.push(n);

            n = n * nums[j];
        }

        console.log(output);
        n = 1;
        for (let j = nums.length -1; j >= 0; j--) {
            output[j] = output[j] * n;
            n = n * nums[j];
        }

        console.log(output);

        return output;
    }
}
