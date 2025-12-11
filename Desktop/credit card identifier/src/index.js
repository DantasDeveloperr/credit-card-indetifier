const path = require('path');

/**
 * Remove todos os caracteres não numéricos
 */
function sanitize(number) {
	return String(number).replace(/\D+/g, '');
}

/**
 * Luhn algorithm to validate card number
 */
function luhnCheck(number) {
	const digits = number.split('').reverse().map(d => parseInt(d, 10));
	let sum = 0;
	for (let i = 0; i < digits.length; i++) {
		let d = digits[i];
		if (i % 2 === 1) {
			d = d * 2;
			if (d > 9) d -= 9;
		}
		sum += d;
	}
	return sum % 10 === 0;
}

/**
 * Identifica a bandeira a partir do número (prefixos comuns)
 * Retorna uma string com a bandeira conhecida ou 'Unknown'
 */
function getBrandFromNumber(number) {
	const rules = [
		{ name: 'Visa', re: /^4/ },
		{ name: 'MasterCard', re: /^(5[1-5]|2[2-7])/ },
		{ name: 'American Express', re: /^3[47]/ },
		{ name: 'Discover', re: /^(6011|65|64[4-9]|622)/ },
		{ name: 'Diners Club', re: /^3(?:0[0-5]|[68])/ },
		{ name: 'JCB', re: /^(35)/ },
		// Common Elo prefixes (not exhaustive)
		{ name: 'Elo', re: /^(4011(78|79)|431274|438935|4576(31|32)|504175|5067|5090|627780|636297|636368)/ },
		// Common Hipercard prefixes
		{ name: 'Hipercard', re: /^(606282|3841|384100|384140)/ },
	];

	for (const r of rules) {
		if (r.re.test(number)) return r.name;
	}
	return 'Unknown';
}

/**
 * validateCard(number)
 * - number: string or number with the card number
 * Returns: { sanitized, isValid, luhnValid, brand, message, iconPath, iconPathRelative }
 */
function validateCard(number) {
	const sanitized = sanitize(number);
	if (!sanitized) {
		return {
			sanitized: '',
			isValid: false,
			luhnValid: false,
			brand: 'Unknown',
			message: 'Nenhum dígito fornecido',
			iconPathRelative: path.join('assets', 'BaseBandeira.png'),
			iconPath: path.join(__dirname, '..', 'assets', 'BaseBandeira.png'),
		};
	}

	const brand = getBrandFromNumber(sanitized);
	// length basic check (accept common lengths 13-19)
	const lengthValid = sanitized.length >= 13 && sanitized.length <= 19;
	const luhnValid = luhnCheck(sanitized);

	const isValid = lengthValid && luhnValid;

	return {
		sanitized,
		isValid,
		luhnValid,
		brand,
		message: isValid ? 'Número válido' : (lengthValid ? 'Falha no Luhn' : 'Tamanho inválido'),
		iconPathRelative: path.join('assets', 'BaseBandeira.png'),
		iconPath: path.join(__dirname, '..', 'assets', 'BaseBandeira.png'),
	};
}

module.exports = { validateCard, getBrandFromNumber };

// Pequeno runner / exemplos quando executado diretamente
if (require.main === module) {
	const examples = [
		{ name: 'Visa (valid)', number: '4111 1111 1111 1111' },
		{ name: 'MasterCard (valid)', number: '5555 5555 5555 4444' },
		{ name: 'Amex (valid)', number: '378282246310005' },
		{ name: 'Discover (invalid Luhn)', number: '6011 0009 9013 9424' },
		{ name: 'Random invalid', number: '1234 5678 9012 3456' },
	];

	for (const ex of examples) {
		const res = validateCard(ex.number);
		console.log(`${ex.name}: ${ex.number}`);
		console.log('  sanitized:', res.sanitized);
		console.log('  brand:', res.brand);
		console.log('  luhnValid:', res.luhnValid);
		console.log('  isValid:', res.isValid);
		console.log('  message:', res.message);
		console.log('  iconPath:', res.iconPath);
		console.log('');
	}
}

