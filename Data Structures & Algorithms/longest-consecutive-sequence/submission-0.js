class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let nums_sort = nums.sort((a, b) => a - b)
        let set = new Set(nums_sort)
        let arr = [...set]
        
        let map = new Map()
        let counter = 1

        for (let i = 0; i < arr.length; i++){
            if (i == arr.length - 1){
                if (map.has(counter)){
                    map.get(counter).push(arr[i])
                } else {
                    map.set(counter, [arr[i]])
                }
            } else if (arr[i + 1] - arr[i] == 1){
                if (map.has(counter)){
                    map.get(counter).push(arr[i])
                } else {
                    map.set(counter, [arr[i]])
                }
            } else {
                if (map.has(counter)){
                    map.get(counter).push(arr[i])
                } else {
                    map.set(counter, [arr[i]])
                }
                counter++
            }
        }

        let len = 0
        for (const value of map.values()){
            if (value.length > len){
                len = value.length
            }
        }
        return len
    }
}
