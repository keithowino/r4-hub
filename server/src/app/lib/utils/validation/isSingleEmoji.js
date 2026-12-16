const emojiCharacterRegex =
    /(?:\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20E3)/u;

const graphemeSegmenter = new Intl.Segmenter(undefined, {
    granularity: "grapheme",
});

/**
 * Determines whether a string contains exactly one emoji grapheme.
 *
 * Supports emoji sequences such as:
 * - 🤖
 * - 👨‍💻
 * - 🏳️‍🌈
 * - ❤️
 * - 🇰🇪
 * - 1️⃣
 *
 * @param {string} value
 * @returns {boolean}
 */
const isSingleEmoji = (value) => {
    if (typeof value !== "string" || !value.trim()) {
        return false;
    }

    const graphemes = [...graphemeSegmenter.segment(value)];

    return graphemes.length === 1 && emojiCharacterRegex.test(value);
};

export default isSingleEmoji;
