class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = new Map()
        let result = []
        for (let i = 0; i < strs.length; i++){
            let word = strs[i].split('').sort().join('')
            if (map.has(word)){
                map.get(word).push(strs[i])
            } else {
                map.set(word, [strs[i]])
            }
        }

        for (const value of map.values()){
            result.push(value)
        }
        return result
    }
}
