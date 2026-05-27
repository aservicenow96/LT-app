import "@servicenow/sdk/global";
import { Test } from "@servicenow/sdk/core";
import { employeeRole } from "../security.now.ts";

/**
 * ATF Test 3: Security - Employee Cannot See Other's Requests
 * Verifies that an employee cannot see leave requests that belong
 * to another employee (ACL enforcement).
 */
Test(
  {
    $id: Now.ID["test_security_isolation"],
    name: "Leave Request - Security Isolation Test",
    description:
      "Verify that an employee cannot see leave requests from other employees",
    active: true,
    failOnServerError: true,
  },
  (atf) => {
    // Step 1: Create Employee A (the request owner)
    const employeeA = atf.server.createUser({
      $id: Now.ID["create_employee_a"],
      firstName: "Alice",
      lastName: "Requester",
      fieldValues: {
        user_name: "alice.requester.atf",
        email: "alice.requester@example.com",
        active: true,
      },
      groups: [],
      roles: [employeeRole],
      impersonate: false,
    });

    // Step 2: Create Employee B (the one who should NOT see A's request)
    const employeeB = atf.server.createUser({
      $id: Now.ID["create_employee_b"],
      firstName: "Bob",
      lastName: "OtherUser",
      fieldValues: {
        user_name: "bob.otheruser.atf",
        email: "bob.otheruser@example.com",
        active: true,
      },
      groups: [],
      roles: [employeeRole],
      impersonate: false,
    });

    // Step 3: Create a leave request for Employee A (without security enforcement)
    const insertResult = atf.server.recordInsert({
      $id: Now.ID["insert_alice_request"],
      table: "x_1371958_lt_app_conge",
      fieldValues: {
        employee: employeeA.user,
        leave_type: "time_off",
        start_date: "2025-09-01",
        end_date: "2025-09-03",
        status: "draft",
        employee_comment: "Personal day",
      },
      assert: "record_successfully_inserted",
      enforceSecurity: false,
    });

    // Step 4: Impersonate Employee B
    atf.server.impersonate({
      $id: Now.ID["impersonate_employee_b"],
      user: employeeB.user,
    });

    // Step 5: Try to query Employee A's request as Employee B (with security enforcement)
    // This should return no records because of ACL restrictions
    atf.server.recordQuery({
      $id: Now.ID["query_other_request"],
      table: "x_1371958_lt_app_conge",
      fieldValues: `sys_id=${insertResult.record_id}`,
      assert: "no_records_match_query",
      enforceSecurity: true,
    });
  }
);
