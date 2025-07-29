export class NumberUtility {
    /**
     * Генерирует случайное целое число в заданном диапазоне.
     *
     * @param {number} fromInclusive - Нижняя граница диапазона (включительно).
     * @param {number} toExclusive - Верхняя граница диапазона (не включается).
     * @returns {number} Случайное целое число в диапазоне [fromInclusive, toExclusive).
     * @throws {Error} Если аргументы не являются числами или `fromInclusive >= toExclusive`.
     *
     * @example
     * const util = new NumberUtility();
     * util.getRandomIntegerValue(5, 10); // Возможные значения: 5, 6, 7, 8, 9
     */
    getRandomIntegerValue(fromInclusive, toExclusive) {
        if (typeof fromInclusive !== "number" || typeof toExclusive !== "number") {
            throw new Error("Arguments must be a number.");
        }
        if (fromInclusive >= toExclusive) {
            throw new Error("toExclusive must be greater than fromInclusive.");
        }
        return Math.floor(Math.random() * (toExclusive - fromInclusive) + fromInclusive);
    }
}

