class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let char = 
s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase()
        let split = char.split("")
        for (let i = 0; i < split.length; i++){
            for (let j = split.length - i - 1; j > split.length - i - 2; j--){
                if (split[i] != split[j]){
                    return false
                }
            }
        }
        return true
    }
}
