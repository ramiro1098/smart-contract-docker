// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title SimpleStorage
/// @notice Contrato de ejemplo: guarda y consulta un valor, solo el dueño puede modificarlo.
contract SimpleStorage {
    address public owner;
    uint256 private value;

    event ValueChanged(address indexed by, uint256 newValue);

    constructor(uint256 initialValue) {
        owner = msg.sender;
        value = initialValue;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Solo el owner");
        _;
    }

    function set(uint256 newValue) external onlyOwner {
        value = newValue;
        emit ValueChanged(msg.sender, newValue);
    }

    function get() external view returns (uint256) {
        return value;
    }
}
