class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        let map = new Map()

        for (let row = 0; row < board.length; row++){
            let set_row = new Set()
            for (let i = 0; i < board[row].length; i++){
                if (board[row][i] == "."){
                    continue
                }
                if (set_row.has(board[row][i])){
                    return false
                }
                set_row.add(board[row][i])
            }
        }

        for (let column = 0; column < board.length; column++){
            for (let j = 0; j < board[column].length; j++){
                if (column == 0){
                    let set_column = new Set()
                    if (board[column][j] == "."){
                        map.set(j, set_column)
                        continue
                    }
                    map.set(j, set_column.add(board[column][j]))
                } else {
                    if (map.get(j).has(board[column][j])){
                        return false
                    }
                    if (board[column][j] == "."){
                        continue
                    }
                    map.get(j).add(board[column][j])
                }
            }
        }

        map.clear()

        for (let r = 0; r < 9; r += 3){
            for (let c = 0; c < 9; c += 3){
                var set = new Set()
                for (let k = r; k < r + 3; k++){
                    for (let l = c; l < c + 3; l++){
                        if (board[k][l] == '.'){
                            continue
                        }
                        if (set.has(board[k][l])){
                            return false
                        }
                        set.add(board[k][l])
                    }
                }
            }
        }
        return true
    }
}
