# Cardápio do Restaurante — Micro Frontends

Projeto acadêmico que demonstra a divisão de uma aplicação em micro frontends
independentes, integrados via **Webpack Module Federation**.

## Estrutura

```
cardapio-restaurante/
├── micro-cardapio/   (porta 3001) - Lista de pratos
├── micro-pedido/     (porta 3002) - Itens do pedido
└── container/        (porta 3000) - Aplicação principal que integra os dois
```

## Por que Webpack puro (sem Next.js)

Este projeto usa Webpack 5 + React "puro" em vez de Next.js de propósito.
O pacote que integrava Module Federation ao Next.js
(`@module-federation/nextjs-mf`) foi colocado em **modo de manutenção pelos
próprios mantenedores do Module Federation**, que anunciaram a
descontinuação (EOL) do suporte a Next.js, com o fim previsto para
meados/final de 2026. Só o Pages Router recebia correções pontuais; o App
Router (padrão do Next.js desde a versão 13.4) nunca chegou a ser suportado.
Por isso, para um cenário estável de Module Federation, o caminho recomendado
hoje é Webpack "puro" (como feito aqui) ou frameworks com integração ativa,
como Modern.js. Mais detalhes na
[issue oficial de deprecação](https://github.com/module-federation/core/issues/3153).

## Como rodar o projeto

Clone o repositório:

```bash
git clone https://github.com/loganpedace/cardapio-restaurante.git
cd cardapio-restaurante
```

### Pré-requisitos

- Node.js 18+ (recomendado 20 LTS)
- npm 9+

### Rodando cada micro

Cada projeto é independente e precisa de `npm install` separado.

#### 1. Micro Cardápio
```bash
cd micro-cardapio
npm install
npm start
```
Acesse **http://localhost:3001** para testar sozinho.

#### 2. Micro Pedido
```bash
cd micro-pedido
npm install
npm start
```
Acesse **http://localhost:3002** para testar sozinho.

#### 3. Container
```bash
cd container
npm install
npm start
```
Acesse **http://localhost:3000**.

> ⚠️ **Ordem importa**: o container carrega os `remoteEntry.js` do cardápio
> (3001) e do pedido (3002) em tempo de execução. Os dois micros precisam
> estar rodando **antes** de abrir o container, senão aparece erro de
> "Loading script failed" no console.

## Como funciona a integração (Module Federation)

Cada micro define no seu `webpack.config.js` um `ModuleFederationPlugin`:

- **micro-cardapio** e **micro-pedido** usam `exposes` para publicar seus
  componentes (`CardapioApp` e `PedidoApp`) como módulos remotos, através de
  um arquivo `remoteEntry.js` gerado no build/dev-server.
- **container** usa `remotes` para apontar para os endereços desses
  `remoteEntry.js` e importa os componentes dinamicamente com
  `React.lazy(() => import('cardapio/CardapioApp'))`, envolvidos em
  `<Suspense>` para exibir um fallback de carregamento.
- Os três projetos declaram `react` e `react-dom` em `shared` com
  `singleton: true`, garantindo que exista **uma única instância** do React
  rodando na página — isso evita o erro clássico "Invalid hook call" que
  acontece quando cada micro carrega sua própria cópia do React.

## Como funciona a comunicação entre os micros

A comunicação é feita por **eventos customizados globais** (`CustomEvent` +
`window.dispatchEvent`/`window.addEventListener`), sem nenhuma dependência
direta entre os dois micros:

1. No **micro-cardapio**, ao clicar em "Adicionar ao pedido", o componente
   dispara:
   ```js
   window.dispatchEvent(new CustomEvent('adicionar-item', { detail: prato }));
   ```
2. No **micro-pedido**, um `useEffect` fica escutando esse evento:
   ```js
   window.addEventListener('adicionar-item', handleNovoItem);
   ```
   e atualiza seu próprio estado local (`useState`) com o novo item.

Como o evento é disparado no objeto `window`, que é compartilhado por toda a
página no navegador, qualquer micro carregado no container consegue escutar,
independente de framework ou stack usada em cada um.

## Testando

1. Suba os 3 projetos (cardápio, pedido, container) nesta ordem.
2. No container (localhost:3000), clique em "Adicionar ao pedido" em
   qualquer prato do cardápio.
3. O item deve aparecer automaticamente na lista do painel "Meu Pedido", ao
   lado, junto com o valor total atualizado.

## Problemas comuns

- **"Loading script failed" / `remoteEntry.js` não encontrado**: o micro
  correspondente (3001 ou 3002) não está rodando. Suba ele primeiro.
- **"Invalid hook call"**: geralmente indica React duplicado. Confirme que
  os três `webpack.config.js` têm `react`/`react-dom` como `shared` com
  `singleton: true` e que as versões de `react`/`react-dom` no
  `package.json` de cada projeto são compatíveis (aqui, todas ^18.2.0).
- **Erros de versão do Node/npm**: use Node 20 LTS. Versões antigas (ex:
  18.20.x) podem gerar avisos do npm e comportamentos inconsistentes com o
  webpack-dev-server.