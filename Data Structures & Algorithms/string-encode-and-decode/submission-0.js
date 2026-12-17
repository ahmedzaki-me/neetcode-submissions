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

        console.log(output);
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
            output.push(str.slice(j + 1, j + 1+  length));
            console.log("length= ", length);

            console.log("i= ", i);
            console.log("j= ", j);

            i = j + 1 + length;
        }

        console.log(output);
        return output;
    }
}
