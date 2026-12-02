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

        let maxUnsatisfied = 0;
        let maxUnsatisfiedL = 0;
        let maxUnsatisfiedR = 0;

        let currentUnsatisfiedMax = 0;

        while (R < customers.length) {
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
                maxUnsatisfiedL = L;
                maxUnsatisfiedR = R;
            }

            R++;
        }

        let maxSatisfied = 0;

        for (let i = 0; i < customers.length; i++) {
            if (!grumpy[i] || (i >= maxUnsatisfiedL && i <= maxUnsatisfiedR)) {
                maxSatisfied += customers[i];
            }
        }

        return maxSatisfied;
    }
}
