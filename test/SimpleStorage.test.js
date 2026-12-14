const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("SimpleStorage", function () {
  let storage, owner, other;

  beforeEach(async function () {
    [owner, other] = await ethers.getSigners();
    const Factory = await ethers.getContractFactory("SimpleStorage");
    storage = await Factory.deploy(42);
    await storage.waitForDeployment();
  });

  it("inicializa con el valor del constructor", async function () {
    expect(await storage.get()).to.equal(42n);
  });

  it("permite al owner cambiar el valor y emite evento", async function () {
    await expect(storage.set(100))
      .to.emit(storage, "ValueChanged")
      .withArgs(owner.address, 100n);
    expect(await storage.get()).to.equal(100n);
  });

  it("rechaza cambios de una cuenta que no es owner", async function () {
    await expect(storage.connect(other).set(7)).to.be.revertedWith("Solo el owner");
  });
});
