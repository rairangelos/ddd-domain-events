# Domain Events (DDD) — Customer

Implementação de **Domain Events** em TypeScript para o agregado `Customer`, com testes unitários em Jest.

## Eventos implementados

### `CustomerCreatedEvent`
Disparado sempre que um novo `Customer` é criado (no construtor da entidade). Executa dois handlers independentes:

| Handler | Saída no console |
|---|---|
| `EnviaConsoleLog1Handler` | `Esse é o primeiro console.log do evento: CustomerCreated` |
| `EnviaConsoleLog2Handler` | `Esse é o segundo console.log do evento: CustomerCreated` |

### `CustomerAddressChangedEvent`
Disparado quando o endereço do cliente é trocado (`customer.changeAddress(address)`). Transporta `id`, `name` e o novo `address`.

| Handler | Saída no console |
|---|---|
| `EnviaConsoleLogHandler` | `Endereço do cliente: {id}, {nome} alterado para: {endereco}` |

## Estrutura

```
src/domain
├── @shared/event
│   ├── event.interface.ts
│   ├── event-handler.interface.ts
│   ├── event-dispatcher.interface.ts
│   ├── event-dispatcher.ts
│   └── event-dispatcher.spec.ts
└── customer
    ├── entity
    │   ├── customer.ts
    │   └── customer.spec.ts
    ├── value-object
    │   └── address.ts
    └── event
        ├── customer-created.event.ts
        ├── customer-created.event.spec.ts
        ├── customer-address-changed.event.ts
        ├── customer-address-changed.event.spec.ts
        └── handler
            ├── envia-console-log1.handler.ts
            ├── envia-console-log2.handler.ts
            └── envia-console-log.handler.ts
```

## Exemplo de uso

```ts
const dispatcher = new EventDispatcher();
dispatcher.register("CustomerCreatedEvent", new EnviaConsoleLog1Handler());
dispatcher.register("CustomerCreatedEvent", new EnviaConsoleLog2Handler());
dispatcher.register("CustomerAddressChangedEvent", new EnviaConsoleLogHandler());

const customer = new Customer("1", "João", dispatcher);
// Esse é o primeiro console.log do evento: CustomerCreated
// Esse é o segundo console.log do evento: CustomerCreated

customer.changeAddress(new Address("Rua A", 123, "50000-000", "Recife"));
// Endereço do cliente: 1, João alterado para: Rua A, 123, 50000-000 Recife
```

## Como rodar os testes

Pré-requisito: Node.js 18 ou superior.

```bash
npm install
npm test
```

Para checar a tipagem/compilação:

```bash
npx tsc --noEmit
```
