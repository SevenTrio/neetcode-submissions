/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head: ListNode | null): ListNode | null {
        if (!head) {
            return null;
        }

        let prev: ListNode = head;
        let node = prev.next;
        prev.next = null;

        while (node) {
            const next = node.next;
            node.next = prev;
            prev = node;
            node = next;
        }

        return prev;
    }
}
