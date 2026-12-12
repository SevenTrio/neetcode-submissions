class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {
        let l = 0;
        let r = nums.length - 1;

        let res = nums[0];

        while (l <= r) {
            const m = l + Math.floor((r - l) / 2);

            res = Math.min(res, nums[m]);

            if (nums[m] < nums[r]) {
                r = m - 1;
            } else {
                l = m + 1;
            }
        }

        return res;
    }
}
