class MinStack {
    private min: number = Infinity;
    private stack: number[] = [];

    constructor() {}

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        if (this.stack.length === 0) {
            this.stack.push(0);
            this.min = val;
        } else {
            const diff = val - this.min;
            this.stack.push(diff);
            if (diff < 0) {
                this.min = val;
            }
        }
    }

    /**
     * @return {void}
     */
    pop(): void {
        const diff = this.stack.pop();

        if (diff < 0) {
            this.min = this.min - diff;
        }
    }

    /**
     * @return {number}
     */
    top(): number {
        const diff = this.stack[this.stack.length - 1];

        if (diff < 0) {
            return this.min;
        } else {
            return this.min + diff;
        }
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.min;
    }
}
