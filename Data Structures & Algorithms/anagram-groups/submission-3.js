class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
    let strsMap = new Map()
    let output =[]

    for(let i = 0; i < strs.length; i++){

        const sortedStr = strs[i].split("").sort().join("")

        if(strsMap.has(sortedStr)){
          output[strsMap.get(sortedStr)].push(strs[i])
        }
        else{
            strsMap.set(sortedStr,output.length)
            output.push([strs[i]])
        }

    }

    return output;
    }
}
