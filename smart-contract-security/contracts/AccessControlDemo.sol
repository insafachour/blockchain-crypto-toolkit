// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract VulnerableContract {
    uint256 public value;

    function setValue(uint256 _value) external {
        value = _value;
    }
}

contract SecureContract {
    address public immutable owner;
    uint256 public value;

    constructor() {
        owner = msg.sender;
    }

    function setValue(uint256 _value) external {
        require(msg.sender == owner, "Unauthorized");
        value = _value;
    }
}