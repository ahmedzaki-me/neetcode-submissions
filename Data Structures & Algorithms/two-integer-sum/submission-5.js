class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const seen = new Map(); 

        for (let i = 0; i < nums.length; i++) {
            const needed = target - nums[i];
            if (seen.has(needed)) {
                return [seen.get(needed), i];
            }
            seen.set(nums[i], i);

        }

      /*   for (let i = 0; i < nums.length; i++){
            let targetNum = target - nums[i];

            if (nums.includes(targetNum)){
                let targetIndex = nums.indexOf(targetNum)
                if(targetIndex != i){
                    return [i, targetIndex]
                }
                
            } 
        }
    */
    
    }  
}
