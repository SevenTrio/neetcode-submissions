class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles: number[], h: number): number {
        let k = 1;
        let maxK = 1_000_000_000;
        let res = maxK;

        while (k <= maxK) {
            const m = k + Math.floor((maxK - k) / 2);

            let hours = 0;
            for (let i = 0; i < piles.length; i++) {
                hours += Math.ceil(piles[i] / m);
            }

            if (hours <= h) {
                res = m;
                maxK = m - 1;
            } else {
                k = m + 1;
            }
        }

        return res;
    }
}
