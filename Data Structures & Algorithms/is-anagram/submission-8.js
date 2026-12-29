class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const map = new Map()
        const obj1 = s.split("")
        const obj2 = t.split("")

        if (obj1.length != obj2.length){
            return false
        }
        for (let i = 0; i < obj1.length; i++){
            map.set(obj1[i], (map.get(obj1[i]) || 0) + 1)
        }

        for (let j = 0; j < obj2.length; j++){
            if (!map.get(obj2[j])){
                return false
            }
            if (map.get(obj2[j])){
                map.set(obj2[j], (map.get(obj2[j]) - 1))
            }
        }

        for (const value of map.values()){
            if (value > 0){
                return false
            }
        }
        return true
    }
}
