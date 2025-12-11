# Credit Card Identifier

Pequeno utilitário em Node.js para validar números de cartão de crédito (algoritmo de Luhn) e identificar a bandeira pelo prefixo.

## Estrutura do projeto

- `src/index.js` — função principal `validateCard(number)` que faz:
  - sanitização (remove espaços e símbolos);
  - validação Luhn;
  - identificação de bandeira (Visa, MasterCard, American Express, Discover, Diners Club, JCB, Elo, Hipercard, ou Unknown);
  - retorna um objeto com informações úteis (`sanitized`, `isValid`, `luhnValid`, `brand`, `message`, `iconPath`, `iconPathRelative`).

- `assets/BaseBandeira.png` — imagem base usada como referência para exibir a bandeira (já presente no repositório).
- `assets/README.md` — documentação específica da pasta `assets` (adicionada anteriormente).

## Uso

Recomendado: usar Node.js (versão compatível com `require`).

Executar exemplos incluídos (na raiz do projeto):

```powershell
node "c:\Users\User\Desktop\credit card identifier\src\index.js"
```

Ou importar a função em outro arquivo:

```js
const { validateCard } = require('./src/index.js');
const res = validateCard('4111 1111 1111 1111');
console.log(res);
```

Exemplo de saída:

```
{
  sanitized: '4111111111111111',
  isValid: true,
  luhnValid: true,
  brand: 'Visa',
  message: 'Número válido',
  iconPathRelative: 'assets/BaseBandeira.png',
  iconPath: 'c:\\Users\\User\\Desktop\\credit card identifier\\assets\\BaseBandeira.png'
}
```

## Observações

- A identificação de bandeira usa prefixos comuns e não cobre 100% dos BINs existentes; posso estender as regras se necessário.
- A validação combina checagem de tamanho (13–19 dígitos) e Luhn. Se quiser regras por bandeira (por exemplo Amex = 15 dígitos), posso adicionar.

## Contato / contribuição

Abra um issue/pull request no repositório GitHub: https://github.com/DantasDeveloperr/credit-card-indetifier

---
Arquivo gerado automaticamente pelo assistente para documentação rápida.
