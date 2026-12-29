class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let result_encode = JSON.stringify(strs)
        return result_encode
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let result_decode = JSON.parse(str)
        return result_decode
    }
}
