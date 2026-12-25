// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "../contracts/AccessControlDemo.sol";

contract UnauthorizedUser {
    function modifyVulnerable(VulnerableContract target) external {
        target.setValue(999);
    }

    function modifySecure(SecureContract target) external {
        target.setValue(999);
    }
}

contract AccessControlTest {

    function testVulnerableContract() public {
        VulnerableContract target = new VulnerableContract();
        UnauthorizedUser user = new UnauthorizedUser();

        user.modifyVulnerable(target);

        assert(target.value() == 999);
    }

    function testAuthorizedAccess() public {
        SecureContract target = new SecureContract();

        target.setValue(100);

        assert(target.value() == 100);
    }

    function testUnauthorizedAccess() public {
        SecureContract target = new SecureContract();
        UnauthorizedUser user = new UnauthorizedUser();

        try user.modifySecure(target) {
            revert("Unauthorized access accepted");
        } catch Error(string memory reason) {
            assert(
                keccak256(bytes(reason)) ==
                keccak256(bytes("Unauthorized"))
            );
        }

        assert(target.value() == 0);
    }
    function testFuzzAuthorizedAccess(uint256 newValue) public {
    SecureContract target = new SecureContract();

    target.setValue(newValue);

    assert(target.value() == newValue);
}

function testFuzzUnauthorizedAccess(uint256 initialValue) public {
    SecureContract target = new SecureContract();
    UnauthorizedUser user = new UnauthorizedUser();

    target.setValue(initialValue);

    try user.modifySecure(target) {
        revert("Unauthorized access accepted");
    } catch Error(string memory reason) {
        assert(
            keccak256(bytes(reason)) ==
            keccak256(bytes("Unauthorized"))
        );
    }

    assert(target.value() == initialValue);
}
}