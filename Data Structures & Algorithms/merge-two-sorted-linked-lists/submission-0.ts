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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode {
        const result = new ListNode(0);
        let curr = result;
        let node1 = list1;
        let node2 = list2;

        while (node1 && node2) {
            if (node1.val < node2.val) {
                curr.next = node1;
                node1 = node1.next;
            } else {
                curr.next = node2;
                node2 = node2.next;
            }

            curr = curr.next;
        }

        while (node1) {
            curr.next = node1;
            node1 = node1.next;
            curr = curr.next;
        }

        while (node2) {
            curr.next = node2;
            node2 = node2.next;
            curr = curr.next;
        }

        return result.next;
    }
}
