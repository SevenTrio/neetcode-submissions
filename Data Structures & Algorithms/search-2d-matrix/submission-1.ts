class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        let l = 0;
        let r = matrix.length - 1;

        let rowIndex = -1;

        while (l <= r) {
            const m = l + Math.floor((r - l) / 2);
            const first = matrix[m][0];
            const last = matrix[m][matrix[m].length - 1];

            if (first <= target && last >= target) {
                rowIndex = m;
                break;
            } else if (first > target) {
                r = m - 1;
            } else if (last < target) {
                l = m + 1;
            }
        }

        if (rowIndex === -1) {
            return false;
        }

        l = 0;
        r = matrix[rowIndex].length - 1;

        while (l <= r) {
            const m = l + Math.floor((r - l) / 2);

            if (matrix[rowIndex][m] > target) {
                r = m - 1;
            } else if (matrix[rowIndex][m] < target) {
                l = m + 1;
            } else {
                return true;
            }
        }

        return false;
    }
}
