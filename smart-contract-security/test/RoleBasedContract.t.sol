// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "../contracts/RoleBasedContract.sol";

contract RoleActor {
    function write(RoleBasedContract target) external {
        target.setValue(100);
    }

    function reset(RoleBasedContract target) external {
        target.resetValue();
    }
    function grantMyselfRole(RoleBasedContract target) external {
    target.grantRole(
        target.WRITER_ROLE(),
        address(this)
    );
}
}

contract RoleBasedContractTest {

    function testWriterCannotReset() public {
        RoleBasedContract target = new RoleBasedContract();
        RoleActor writer = new RoleActor();

        target.grantRole(target.WRITER_ROLE(), address(writer));
        writer.write(target);

        (bool success, ) = address(writer).call(
            abi.encodeCall(RoleActor.reset, (target))
        );

        assert(!success);
        assert(target.value() == 100);
    }

    function testRevokedWriterCannotWrite() public {
        RoleBasedContract target = new RoleBasedContract();
        RoleActor writer = new RoleActor();

        target.grantRole(target.WRITER_ROLE(), address(writer));
        writer.write(target);

        target.revokeRole(target.WRITER_ROLE(), address(writer));

        (bool success, ) = address(writer).call(
            abi.encodeCall(RoleActor.write, (target))
        );

        assert(!success);
    }
    function testPrivilegeEscalation() public {
    RoleBasedContract target = new RoleBasedContract();
    RoleActor attacker = new RoleActor();

    (bool success, ) = address(attacker).call(
        abi.encodeCall(
            RoleActor.grantMyselfRole,
            (target)
        )
    );

    assert(!success);

    assert(!target.hasRole(
        target.WRITER_ROLE(),
        address(attacker)
    ));
}
}