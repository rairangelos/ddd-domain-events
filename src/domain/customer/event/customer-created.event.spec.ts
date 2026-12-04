import EventDispatcher from "../../@shared/event/event-dispatcher";
import Customer from "../entity/customer";
import CustomerFactory from "../factory/customer.factory";
import CustomerCreatedEvent from "./customer-created.event";
import EnviaConsoleLog1Handler from "./handler/envia-console-log1.handler";
import EnviaConsoleLog2Handler from "./handler/envia-console-log2.handler";

describe("CustomerCreated domain event", () => {
  let logSpy: jest.SpyInstance;

  beforeEach(() => {
    logSpy = jest.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  it("should register both handlers for CustomerCreatedEvent", () => {
    const dispatcher = new EventDispatcher();
    const handler1 = new EnviaConsoleLog1Handler();
    const handler2 = new EnviaConsoleLog2Handler();

    dispatcher.register("CustomerCreatedEvent", handler1);
    dispatcher.register("CustomerCreatedEvent", handler2);

    expect(dispatcher.getEventHandlers["CustomerCreatedEvent"]).toEqual([handler1, handler2]);
  });

  it("should execute both handlers when a Customer is created", () => {
    const dispatcher = new EventDispatcher();
    const handler1 = new EnviaConsoleLog1Handler();
    const handler2 = new EnviaConsoleLog2Handler();
    const spy1 = jest.spyOn(handler1, "handle");
    const spy2 = jest.spyOn(handler2, "handle");
    const notifySpy = jest.spyOn(dispatcher, "notify");

    dispatcher.register("CustomerCreatedEvent", handler1);
    dispatcher.register("CustomerCreatedEvent", handler2);

    new Customer("c1", "Customer 1", dispatcher);

    expect(notifySpy).toHaveBeenCalledTimes(1);
    expect(notifySpy.mock.calls[0][0]).toBeInstanceOf(CustomerCreatedEvent);
    expect(spy1).toHaveBeenCalledTimes(1);
    expect(spy2).toHaveBeenCalledTimes(1);
    expect(spy1.mock.calls[0][0]).toBeInstanceOf(CustomerCreatedEvent);
    expect(spy1.mock.calls[0][0].eventData).toEqual({ id: "c1", name: "Customer 1" });
  });

  it("should print the expected messages in order", () => {
    const dispatcher = new EventDispatcher();
    dispatcher.register("CustomerCreatedEvent", new EnviaConsoleLog1Handler());
    dispatcher.register("CustomerCreatedEvent", new EnviaConsoleLog2Handler());

    new Customer("c1", "Customer 1", dispatcher);

    expect(logSpy).toHaveBeenCalledTimes(2);
    expect(logSpy).toHaveBeenNthCalledWith(1, "Esse é o primeiro console.log do evento: CustomerCreated");
    expect(logSpy).toHaveBeenNthCalledWith(2, "Esse é o segundo console.log do evento: CustomerCreated");
  });

  it("each handler should work independently", () => {
    const dispatcher = new EventDispatcher();
    dispatcher.register("CustomerCreatedEvent", new EnviaConsoleLog2Handler());

    new Customer("c1", "Customer 1", dispatcher);

    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy).toHaveBeenCalledWith("Esse é o segundo console.log do evento: CustomerCreated");
  });

  it("should fire the event when a Customer is created by the factory", () => {
    const dispatcher = new EventDispatcher();
    dispatcher.register("CustomerCreatedEvent", new EnviaConsoleLog1Handler());
    dispatcher.register("CustomerCreatedEvent", new EnviaConsoleLog2Handler());

    CustomerFactory.create("Customer 1", dispatcher);

    expect(logSpy).toHaveBeenCalledTimes(2);
  });

  it("should not fire the event when the Customer is invalid", () => {
    const dispatcher = new EventDispatcher();
    const notifySpy = jest.spyOn(dispatcher, "notify");

    expect(() => new Customer("", "Customer 1", dispatcher)).toThrowError(
      "Id is required"
    );
    expect(notifySpy).not.toHaveBeenCalled();
  });
});
