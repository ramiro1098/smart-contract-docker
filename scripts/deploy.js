const { ethers } = require("hardhat");

async function main() {
  const Factory = await ethers.getContractFactory("SimpleStorage");
  const c = await Factory.deploy(42);
  await c.waitForDeployment();
  console.log("SimpleStorage desplegado en:", await c.getAddress());
  console.log("Valor inicial:", (await c.get()).toString());
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
