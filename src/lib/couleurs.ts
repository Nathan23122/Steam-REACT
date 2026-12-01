
// Fonction générée avec l'ia;
// elle renvoie toujours le même nombre pour une même chaine donnée.
export const hashFromString = (chaine: string): number => {
	let hash = 0x811c9dc5; // offset basis FNV
	for (let i = 0; i < chaine.length; i++) {
	    hash ^= chaine.charCodeAt(i);
	    // Multiplication par le nombre premier FNV (16777619) en arithmétique 32 bits
	    hash = Math.imul(hash, 0x01000193);
	}
	// Entier non signé sur 32 bits
	return hash >>> 0;
};
