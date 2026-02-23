// Levenshtein distance calculation
const levenshteinDistance = (str1, str2) => {
    const track = Array(str2.length + 1).fill(null).map(() =>
        Array(str1.length + 1).fill(null));
    for (let i = 0; i <= str1.length; i += 1) {
        track[0][i] = i;
    }
    for (let j = 0; j <= str2.length; j += 1) {
        track[j][0] = j;
    }
    for (let j = 1; j <= str2.length; j += 1) {
        for (let i = 1; i <= str1.length; i += 1) {
            const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
            track[j][i] = Math.min(
                track[j][i - 1] + 1, // deletion
                track[j - 1][i] + 1, // insertion
                track[j - 1][i - 1] + indicator, // substitution
            );
        }
    }
    return track[str2.length][str1.length];
};

// Calculates similarity score between two strings
export const calculateSimilarity = (str1, str2) => {
    if (!str1 || !str2) return 0;
    const longer = str1.length > str2.length ? str1 : str2;
    const shorter = str1.length > str2.length ? str2 : str1;
    const distance = levenshteinDistance(longer.toLowerCase(), shorter.toLowerCase());
    return (longer.length - distance) / longer.length;
};

// Enhanced fuzzy matching algorithm
export const findBestMatch = (spokenName, restaurants) => {
    if (!spokenName || !restaurants?.length) return null;
    
    const normalizedSpoken = spokenName.toLowerCase().trim();
    let bestMatch = null;
    let highestScore = 0;
    
    restaurants.forEach(restaurant => {
        const normalizedRestaurant = restaurant.name.toLowerCase().trim();
        let score = 0;
        
        // Check exact match first
        if (normalizedRestaurant === normalizedSpoken) {
            score = 1;
        } else {
            // Calculate similarity scores
            const fullNameScore = calculateSimilarity(normalizedRestaurant, normalizedSpoken);
            
            // Check word by word similarity
            const spokenWords = normalizedSpoken.split(' ');
            const restaurantWords = normalizedRestaurant.split(' ');
            
            let wordMatchScore = 0;
            spokenWords.forEach(word => {
                if (word.length <= 2) return; // Skip very short words
                
                const bestWordMatch = restaurantWords.reduce((best, rWord) => {
                    const similarity = calculateSimilarity(word, rWord);
                    return similarity > best ? similarity : best;
                }, 0);
                
                wordMatchScore += bestWordMatch;
            });
            
            wordMatchScore = wordMatchScore / spokenWords.length;
            
            // Weighted average of different matching strategies
            score = (fullNameScore * 0.6) + (wordMatchScore * 0.4);
        }
        
        if (score > highestScore) {
            highestScore = score;
            bestMatch = restaurant;
        }
    });
    
    // Only return a match if the score is high enough
    return highestScore > 0.4 ? bestMatch : null;
};