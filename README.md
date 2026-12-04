# Domain Events (DDD): Customer

Desafio Full Cycle de **Domain Events**, implementado sobre o repositório do curso [devfullcycle/fc-ddd-patterns](https://github.com/devfullcycle/fc-ddd-patterns).

## Como rodar os testes

Pré-requisito: Node.js (testado com a versão 20).

```bash
npm install
npm test
```

O `npm test` checa a tipagem (`tsc --noEmit`) e depois executa todos os testes com Jest. Os testes de repositório usam SQLite em memória, então não é preciso subir banco de dados.

Para rodar só os testes dos eventos de Customer:

```bash
npx jest src/domain/customer/event
```

Sem Node instalado, usando Docker:

```bash
docker run --rm -v "$(pwd):/app" -w /app node:20 sh -c "npm install && npm test"
```

## Eventos implementados

| Evento | Gatilho | Handler | Saída no console |
|---|---|---|---|
| `CustomerCreatedEvent` | Criação de um `Customer` | `EnviaConsoleLog1Handler` | `Esse é o primeiro console.log do evento: CustomerCreated` |
| `CustomerCreatedEvent` | Criação de um `Customer` | `EnviaConsoleLog2Handler` | `Esse é o segundo console.log do evento: CustomerCreated` |
| `CustomerAddressChangedEvent` | Troca do endereço do `Customer` | `EnviaConsoleLogHandler` | `Endereço do cliente: {id}, {nome} alterado para: {endereco}` |

O `CustomerAddressChangedEvent` transporta `id`, `name` e `address` (o novo endereço).

## O que foi adicionado à base do curso

```
src/domain/customer
├── entity/customer.ts                          (alterado: dispara os eventos)
├── factory/customer.factory.ts                 (alterado: aceita o event dispatcher)
└── event                                       (novo)
    ├── customer-created.event.ts
    ├── customer-created.event.spec.ts
    ├── customer-address-changed.event.ts
    ├── customer-address-changed.event.spec.ts
    └── handler
        ├── envia-console-log1.handler.ts
        ├── envia-console-log2.handler.ts
        └── envia-console-log.handler.ts
```

O `eventDispatcher` é um parâmetro opcional do `Customer`. Sem ele nenhum evento é disparado, e por isso os repositórios podem reconstruir clientes do banco sem publicar eventos de criação.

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
