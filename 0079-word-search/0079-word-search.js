/**
 * @param {character[][]} board
 * @param {string} word
 * @return {boolean}
 */
var exist = function (board, word) {
    const rows = board.length
    const cols = board[0].length

    const directions = [
        [0, 1],
        [1, 0],
        [-1, 0],
        [0, -1]
    ]

    function dfs(row, col, index) {
        if (index === word.length) return true

        const originalChar = board[row][col]
        board[row][col] = '#'

        for (let direction of directions) {
            const [dr, dc] = direction
            const [newRow, newCol] = [dr + row, dc + col]

            const rowInBound = newRow >= 0 && newRow < rows
            const colInBound = newCol >= 0 && newCol < cols

            if (rowInBound && colInBound) {
                if (board[newRow][newCol] === word[index]) {
                    if (dfs(newRow, newCol, index + 1)) {
                        board[row][col] = originalChar
                        return true
                    }
                }
            }
        }

        board[row][col] = originalChar

        return false
    }

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (word[0] === board[i][j]) {
                if (dfs(i, j, 1)) return true
            }
        }
    }

    return false
};