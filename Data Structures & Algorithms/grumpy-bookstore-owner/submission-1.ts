class Solution {
    /**
     * @param {number[]} customers
     * @param {number[]} grumpy
     * @param {number} minutes
     * @return {number}
     */
    maxSatisfied(customers: number[], grumpy: number[], minutes: number): number {
        let L = 0;
        let R = 0;

        let maxSatisfied = 0;
        let maxUnsatisfied = 0;

        let currentUnsatisfiedMax = 0;

        while (R < customers.length) {
            if (!grumpy[R]) {
                maxSatisfied += customers[R];
            }

            if (R >= minutes) {
                if (grumpy[L]) {
                    currentUnsatisfiedMax -= customers[L];
                }

                L++;
            }

            if (grumpy[R]) {
                currentUnsatisfiedMax += customers[R];
            }

            if (currentUnsatisfiedMax > maxUnsatisfied) {
                maxUnsatisfied = currentUnsatisfiedMax;
            }

            R++;
        }

        return maxSatisfied + maxUnsatisfied;
    }
}
