# Documentação da aplicação - assets

Este arquivo documenta o propósito dos assets e fornece instruções rápidas sobre como usar a função de validação de cartões implementada no projeto.

## Estrutura relevante
- `assets/BaseBandeira.png` — imagem base (ícone/background) usada como referência para exibir a bandeira do cartão.

## Função principal

A aplicação implementa a função `validateCard(number)` em `src/index.js`.

Assinatura:

- `validateCard(number)` — recebe uma string ou número com o dígitos do cartão (pode conter espaços/traços). Retorna um objeto com as seguintes propriedades:
  - `sanitized` — string apenas com dígitos
  - `isValid` — booleano (checa tamanho básico e Luhn)
  - `luhnValid` — booleano (resultado do algoritmo de Luhn)
  - `brand` — string com a bandeira detectada (Visa, MasterCard, American Express, Discover, Diners Club, JCB, Elo, Hipercard, ou Unknown)
  - `message` — texto curto explicando o estado
  - `iconPathRelative` — caminho relativo sugerido para `assets/BaseBandeira.png`
  - `iconPath` — caminho absoluto calculado a partir do arquivo

Exemplo de uso (Node):

```js
const { validateCard } = require('../src/index.js');
const res = validateCard('4111 1111 1111 1111');
console.log(res);
```

## Como rodar os exemplos incluídos

No terminal (na raiz do projeto):

```powershell
node "c:\Users\User\Desktop\credit card identifier\src\index.js"
```

Isso executa alguns exemplos e imprime os resultados no console.

## Git / Subir para o GitHub

Eu posso commitar este arquivo e tentar subir as alterações para o seu repositório remoto no GitHub, mas preciso de um remote configurado e de credenciais (token/SSH) já configuradas na sua máquina.

Passos que vou tentar automaticamente:

1. `git add assets/README.md`
2. `git commit -m "docs: adicionar documentação dos assets e uso da validateCard"`
3. `git push` (se existir remote configurado e credenciais válidas)

Se o push falhar por falta de remote ou credenciais, execute um destes comandos (substitua `<URL-do-repo>` e escolha HTTPS ou SSH):

```powershell
# adicionar remote (HTTPS)
git remote add origin https://github.com/<usuario>/<repo>.git
git push -u origin main

# ou (SSH)
git remote add origin git@github.com:<usuario>/<repo>.git
git push -u origin main
```

Observação: se o branch principal do seu repositório for `master` em vez de `main`, substitua `main` por `master` nos comandos acima.

## Próximos passos (opcional)

- Expandir as regras de BIN para suportar todos os ranges do Elo/Hipercard.
- Criar testes unitários (`jest`/`mocha`) para `validateCard`.
- Implementar detecção visual do campo dentro de `BaseBandeira.png` (visão computacional) — requer escolha de tecnologia (Node OpenCV ou Python OpenCV).

---
Arquivo gerado automaticamente pelo assistente.
