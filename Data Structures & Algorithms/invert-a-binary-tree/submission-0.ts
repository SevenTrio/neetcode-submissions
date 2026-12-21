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
     * @return {TreeNode}
     */
    invertTree(root: TreeNode | null): TreeNode {
        this.DFS(root);

        return root;
    }

    DFS(root: TreeNode) {
        if (!root) {
            return;
        }

        const temp = root.left;
        root.left = root.right;
        root.right = temp;

        this.DFS(root.left);
        this.DFS(root.right);
    }
}
