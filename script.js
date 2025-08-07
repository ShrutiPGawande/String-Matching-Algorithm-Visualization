// Naive String Matching Algorithm
function runNaive() {
    const text = document.getElementById('text-input').value;
    const pattern = document.getElementById('pattern-input').value;
    const n = text.length;
    const m = pattern.length;
    let output = "";

    if (m === 0 || n === 0) {
        alert("Please enter both text and pattern!");
        return;
    }

    let i = 0; // Initialize the main index for text
    while (i <= n - m) {
        let j;
        for (j = 0; j < m; j++) {
            if (text[i + j] !== pattern[j]) {
                break; // Break if characters don't match
            }
        }

        if (j === m) {
            // Match found, highlight it
            output += `<span class="match">${text.substr(i, m)}</span>`;
            i += m; // Move the index past the current match
        } else {
            // No match, add the current character
            output += `<span>${text[i]}</span>`;
            i++; // Increment the index by 1
        }
    }

    // Add any remaining characters after the last match
    output += text.substr(i);

    document.getElementById('visualization').innerHTML = output;
}

// Rabin-Karp String Matching Algorithm
function runRabinKarp() {
    const text = document.getElementById('text-input').value;
    const pattern = document.getElementById('pattern-input').value;
    const n = text.length;
    const m = pattern.length;
    const prime = 101; // A prime number used in hashing
    const d = 256; // ASCII character set size
    let output = "";

    if (m === 0 || n === 0) {
        alert("Please enter both text and pattern!");
        return;
    }

    let patternHash = 0, textHash = 0, h = 1;

    // The value of h would be "pow(d, M-1) % prime"
    for (let i = 0; i < m - 1; i++) {
        h = (h * d) % prime;
    }

    // Calculate hash for the pattern and the first window of text
    for (let i = 0; i < m; i++) {
        patternHash = (d * patternHash + pattern.charCodeAt(i)) % prime;
        textHash = (d * textHash + text.charCodeAt(i)) % prime;
    }

    for (let i = 0; i <= n - m; i++) {
        // If the hash values match, check for character match
        if (patternHash === textHash) {
            let match = true;
            for (let j = 0; j < m; j++) {
                if (text[i + j] !== pattern[j]) {
                    match = false;
                    break;
                }
            }

            if (match) {
                // Highlight matched pattern
                output += `<span class="match">${text.substr(i, m)}</span>`;
                i += m - 1; // Move to next window after the match
            } else {
                output += `<span>${text[i]}</span>`;
            }
        } else {
            output += `<span>${text[i]}</span>`;
        }

        // Recalculate hash for the next window of text
        if (i < n - m) {
            textHash = (d * (textHash - text.charCodeAt(i) * h) + text.charCodeAt(i + m)) % prime;

            // Handle negative hash values by converting them to positive
            if (textHash < 0) {
                textHash = (textHash + prime);
            }
        }
    }

    // Add any remaining characters after the last processed window
    output += text.substr(n - m + 1);

    document.getElementById('visualization').innerHTML = output;
}
