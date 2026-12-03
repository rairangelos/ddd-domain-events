import EventDispatcher from "./event-dispatcher";
import EnviaConsoleLog1Handler from "../../customer/event/handler/envia-console-log1.handler";
import EnviaConsoleLog2Handler from "../../customer/event/handler/envia-console-log2.handler";

describe("EventDispatcher", () => {
  it("should register an event handler", () => {
    const dispatcher = new EventDispatcher();
    const handler = new EnviaConsoleLog1Handler();

    dispatcher.register("CustomerCreatedEvent", handler);

    expect(dispatcher.getEventHandlers["CustomerCreatedEvent"]).toBeDefined();
    expect(dispatcher.getEventHandlers["CustomerCreatedEvent"].length).toBe(1);
    expect(dispatcher.getEventHandlers["CustomerCreatedEvent"][0]).toMatchObject(handler);
  });

  it("should unregister an event handler", () => {
    const dispatcher = new EventDispatcher();
    const handler1 = new EnviaConsoleLog1Handler();
    const handler2 = new EnviaConsoleLog2Handler();

    dispatcher.register("CustomerCreatedEvent", handler1);
    dispatcher.register("CustomerCreatedEvent", handler2);
    dispatcher.unregister("CustomerCreatedEvent", handler1);

    expect(dispatcher.getEventHandlers["CustomerCreatedEvent"].length).toBe(1);
    expect(dispatcher.getEventHandlers["CustomerCreatedEvent"][0]).toBe(handler2);
  });

  it("should unregister all event handlers", () => {
    const dispatcher = new EventDispatcher();
    dispatcher.register("CustomerCreatedEvent", new EnviaConsoleLog1Handler());

    dispatcher.unregisterAll();

    expect(dispatcher.getEventHandlers["CustomerCreatedEvent"]).toBeUndefined();
  });
});
