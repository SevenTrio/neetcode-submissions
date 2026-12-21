/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    maxDepth(root: TreeNode | null): number {
        return this.DFS(root, 0);
    }

    DFS(node: TreeNode | null, curCount: number): number {
        if (!node) {
            return curCount;
        }

        return Math.max(
            this.DFS(node.left, curCount + 1),
            this.DFS(node.right, curCount + 1)
        )
    }
}
