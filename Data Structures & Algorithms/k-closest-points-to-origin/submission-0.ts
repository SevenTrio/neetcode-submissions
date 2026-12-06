class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points: number[][], k: number): number[][] {
        const minHeap = new MinPriorityQueue((point: number[]) => point[0]);

        for (const [x, y] of points) {
            const dist = x ** 2 + y ** 2;
            minHeap.enqueue([dist, x, y]);
        }

        const res: number[][] = [];
        for (let i = 0; i < k; i++) {
            const [_, x, y]: number[] = minHeap.dequeue();
            res.push([x, y]);
        }

        return res;
    }
}