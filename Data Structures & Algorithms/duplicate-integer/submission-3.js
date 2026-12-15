class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    
    hasDuplicate(nums) { 
      const hashSet = new Set()
        for (const n of nums)
        {
            if(hashSet.has(n)) return true
            hashSet.add(n)
        }
    return false
    
    /*
        const sortedNums = nums.sort()
        for(let i = 0; i < sortedNums.length; i++){
            if(sortedNums[i] == sortedNums[i+1]) return true
        }
     return false
    */
    }
}
