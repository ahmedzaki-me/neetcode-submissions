class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        for (let i = 0; i < nums.length; i++){
            let targetNum = target - nums[i];
            if (nums.includes(targetNum)){
                if(nums.indexOf(targetNum) != i){
                    return [i, nums.indexOf(targetNum)]
                }
                
            } 
        }
    }
}
