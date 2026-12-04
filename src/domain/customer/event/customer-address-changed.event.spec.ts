import EventDispatcher from "../../@shared/event/event-dispatcher";
import Customer from "../entity/customer";
import CustomerFactory from "../factory/customer.factory";
import Address from "../value-object/address";
import CustomerAddressChangedEvent from "./customer-address-changed.event";
import EnviaConsoleLogHandler from "./handler/envia-console-log.handler";

describe("CustomerAddressChanged domain event", () => {
  let logSpy: jest.SpyInstance;

  beforeEach(() => {
    logSpy = jest.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  it("should register the handler for CustomerAddressChangedEvent", () => {
    const dispatcher = new EventDispatcher();
    const handler = new EnviaConsoleLogHandler();

    dispatcher.register("CustomerAddressChangedEvent", handler);

    expect(dispatcher.getEventHandlers["CustomerAddressChangedEvent"]).toEqual([handler]);
  });

  it("should fire the event with id, name and new address when address changes", () => {
    const dispatcher = new EventDispatcher();
    const handler = new EnviaConsoleLogHandler();
    const handleSpy = jest.spyOn(handler, "handle");
    dispatcher.register("CustomerAddressChangedEvent", handler);

    const customer = new Customer("c1", "Customer 1", dispatcher);
    const address = new Address("Rua A", 123, "12345-678", "Recife");
    customer.changeAddress(address);

    expect(handleSpy).toHaveBeenCalledTimes(1);
    const event = handleSpy.mock.calls[0][0];
    expect(event).toBeInstanceOf(CustomerAddressChangedEvent);
    expect(event.eventData).toEqual({
      id: "c1",
      name: "Customer 1",
      address: "Rua A, 123, 12345-678 Recife",
    });
    expect(event.dataTimeOccurred).toBeInstanceOf(Date);
  });

  it("should print the expected log message", () => {
    const dispatcher = new EventDispatcher();
    dispatcher.register("CustomerAddressChangedEvent", new EnviaConsoleLogHandler());

    const customer = new Customer("c1", "Customer 1", dispatcher);
    customer.changeAddress(new Address("Rua A", 123, "12345-678", "Recife"));

    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy).toHaveBeenCalledWith(
      "Endereço do cliente: c1, Customer 1 alterado para: Rua A, 123, 12345-678 Recife"
    );
  });

  it("should fire once per address change with the latest address", () => {
    const dispatcher = new EventDispatcher();
    dispatcher.register("CustomerAddressChangedEvent", new EnviaConsoleLogHandler());

    const customer = new Customer("c1", "Customer 1", dispatcher);
    customer.changeAddress(new Address("Rua A", 1, "11111-111", "Recife"));
    customer.changeAddress(new Address("Rua B", 2, "22222-222", "Olinda"));

    expect(logSpy).toHaveBeenCalledTimes(2);
    expect(logSpy).toHaveBeenLastCalledWith(
      "Endereço do cliente: c1, Customer 1 alterado para: Rua B, 2, 22222-222 Olinda"
    );
  });

  it("should not trigger the address handler when a Customer is only created", () => {
    const dispatcher = new EventDispatcher();
    const handler = new EnviaConsoleLogHandler();
    const handleSpy = jest.spyOn(handler, "handle");
    dispatcher.register("CustomerAddressChangedEvent", handler);

    new Customer("c1", "Customer 1", dispatcher);

    expect(handleSpy).not.toHaveBeenCalled();
  });

  it("should fire the event when the address is changed through the setter", () => {
    const dispatcher = new EventDispatcher();
    dispatcher.register("CustomerAddressChangedEvent", new EnviaConsoleLogHandler());

    const customer = new Customer("c1", "Customer 1", dispatcher);
    customer.Address = new Address("Rua A", 123, "12345-678", "Recife");

    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy).toHaveBeenCalledWith(
      "Endereço do cliente: c1, Customer 1 alterado para: Rua A, 123, 12345-678 Recife"
    );
  });

  it("should fire the event when the factory creates a Customer with address", () => {
    const dispatcher = new EventDispatcher();
    dispatcher.register("CustomerAddressChangedEvent", new EnviaConsoleLogHandler());

    const customer = CustomerFactory.createWithAddress(
      "Customer 1",
      new Address("Rua A", 123, "12345-678", "Recife"),
      dispatcher
    );

    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy).toHaveBeenCalledWith(
      `Endereço do cliente: ${customer.id}, Customer 1 alterado para: Rua A, 123, 12345-678 Recife`
    );
  });
});
