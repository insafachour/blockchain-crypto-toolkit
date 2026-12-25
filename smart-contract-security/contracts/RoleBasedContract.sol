// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";

contract RoleBasedContract is AccessControl {

    bytes32 public constant WRITER_ROLE =
        keccak256("WRITER_ROLE");

    bytes32 public constant RESETTER_ROLE =
        keccak256("RESETTER_ROLE");

    uint256 public value;

    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
    }

    function setValue(uint256 newValue)
        external onlyRole(WRITER_ROLE)
    {
        value = newValue;
    }

    function resetValue()
        external onlyRole(RESETTER_ROLE)
    {
        value = 0;
    }
}