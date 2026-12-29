class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let map = new Map()
        let arr = []
        let result = []
        for (let i = 0; i < nums.length; i++){
            map.set(nums[i], (map.get(nums[i]) || 0) + 1)
        }
        for (const [key, value] of map){
            arr.push(map.get(key))
        }

        arr.sort((a, b) => b - a)
        for (let j = 0; j < k; j++){
            for (const [key, value] of map){
                if (arr[j] == value){
                    result.push(key)
                }
            }
        }
        const final_res = [...new Set(result)]
        return final_res
    }
}
