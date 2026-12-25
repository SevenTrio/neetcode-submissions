class MinStack {
    private readonly stack: number[] = [];
    private min: number;

    constructor() {}

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        this.stack.push(val);

        if (this.min === undefined || this.min > val) {
            this.min = val;
        }
    }

    /**
     * @return {void}
     */
    pop(): void {
        const val = this.stack.pop();

        if (val === this.min) {
            this.min = this.findNewMin();
        }
    }

    /**
     * @return {number}
     */
    top(): number {
        return this.stack[this.stack.length - 1];
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.min;
    }

    private findNewMin(): number | undefined {
        let min: number = undefined;

        for (let i = 0; i < this.stack.length; i++) {
            if (min === undefined || min > this.stack[i]) {
                min = this.stack[i];
            }
        }

        return min;
    }
}
