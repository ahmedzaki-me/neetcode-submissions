class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let output = "";

        for (const s of strs) {
            output = output + s.length + "#" + s;
        }
        return output;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let i = 0;
        const output = [];

        while (i < str.length) {
            let j = i;
            while (str[j] !== "#") {
                j++;
            }
            const length = parseInt(str.slice(i, j));
            output.push(str.slice(j + 1, j + 1 + length));

            i = j + 1 + length;
        }

        return output;
    }
}
