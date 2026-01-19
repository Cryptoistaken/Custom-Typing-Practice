
const smartQuote = '“';
const straightQuote = '"';

console.log(`Smart Quote code: ${smartQuote.charCodeAt(0)}`);
console.log(`Straight Quote code: ${straightQuote.charCodeAt(0)}`);

// Simulate the fix
const normalizeText = (input: string): string => {
    return input
        .replace(/[\u2018\u2019]/g, "'") // Smart single quotes
        .replace(/[\u201C\u201D]/g, '"') // Smart double quotes
        .replace(/[\u2013\u2014]/g, '-') // En-dash and Em-dash
        .replace(/\u2026/g, '...');      // Ellipsis
};

const normalizedSmartQuote = normalizeText(smartQuote);

if (normalizedSmartQuote === straightQuote) {
    console.log("SUCCESS: Smart quote was normalized to straight quote.");
} else {
    console.log("FAILURE: Normalization failed.");
}

const textWithSmartQuote = '“Hello”';
const textWithStraightQuote = '"Hello"';

const normalizedText = normalizeText(textWithSmartQuote);

if (normalizedText === textWithStraightQuote) {
    console.log(`SUCCESS: "${textWithSmartQuote}" became "${normalizedText}"`);
} else {
    console.log("FAILURE: Text normalization failed.");
}
