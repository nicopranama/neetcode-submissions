class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let arr = []
        let prefix = 1
        for (let i = 0; i < nums.length; i++){
            if (i == 0){
                arr.push(prefix)
            } else {
                prefix *= nums[i - 1]
                arr.push(prefix)
            }
        }

        let suffix = 1
        for (let j = nums.length - 1; j >= 0; j--){
            if (j == nums.length - 1){
                arr[j] = arr[j] * suffix
            } else {
                suffix *= nums[j + 1]
                arr[j] = arr[j] * suffix
            }
        }

        return arr
    }
}
