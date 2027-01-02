class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        for (let i = 0; i < nums.length; i++){
            var index = i

            for (let j = i + 1; j < nums.length; j++){
                if (nums[j] < nums[index]){
                    index = j
                }
            }

            if (index !== i){
                [nums[i], nums[index]] = [nums[index], nums[i]]
            }
        }

        let arr = []

        for (let i = 0; i < nums.length; i++){
            if (i > 0 && nums[i] == nums[i - 1]){
                continue
            }

            let left = i + 1
            let right = nums.length - 1
            let target = -(nums[i])

            while (left < right){
                if (nums[left] + nums[right] + nums[i] == 0){
                    arr.push([nums[i], nums[left], nums[right]])
                    left++
                    right--

                    while (left < right && nums[left] == nums[left - 1]){
                        left++
                    }
                    while (left < right && nums[right] == nums[right + 1]){
                        right--
                    }
                }
                else if (nums[left] + nums[right] < target){
                    left++
                }
                else {
                    right--
                }
            }
        }
        return arr
    }
}