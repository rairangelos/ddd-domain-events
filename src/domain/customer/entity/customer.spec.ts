import Customer from "./customer";
import Address from "../value-object/address";

describe("Customer unit tests", () => {
  it("should throw error when id is empty", () => {
    expect(() => new Customer("", "John")).toThrow("Id is required");
  });

  it("should throw error when name is empty", () => {
    expect(() => new Customer("123", "")).toThrow("Name is required");
  });

  it("should change name", () => {
    const customer = new Customer("123", "John");
    customer.changeName("Jane");
    expect(customer.name).toBe("Jane");
  });

  it("should change address without a dispatcher", () => {
    const customer = new Customer("123", "John");
    const address = new Address("Street 1", 123, "13330-250", "São Paulo");
    customer.changeAddress(address);
    expect(customer.Address).toBe(address);
  });

  it("should activate customer", () => {
    const customer = new Customer("1", "Customer 1");
    customer.changeAddress(new Address("Street 1", 123, "13330-250", "São Paulo"));
    customer.activate();
    expect(customer.isActive()).toBe(true);
  });

  it("should throw error when activating without address", () => {
    const customer = new Customer("1", "Customer 1");
    expect(() => customer.activate()).toThrow("Address is mandatory to activate a customer");
  });

  it("should deactivate customer", () => {
    const customer = new Customer("1", "Customer 1");
    customer.deactivate();
    expect(customer.isActive()).toBe(false);
  });

  it("should add reward points", () => {
    const customer = new Customer("1", "Customer 1");
    customer.addRewardPoints(10);
    customer.addRewardPoints(10);
    expect(customer.rewardPoints).toBe(20);
  });
});
