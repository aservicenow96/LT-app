import "@servicenow/sdk/global";
import { Test } from "@servicenow/sdk/core";
import { employeeRole, managerRole } from "../security.now.ts";

/**
 * ATF Test 4: Manager Approval
 * Verifies that a manager can approve a subordinate's leave request
 * by updating the status from "Pending" to "Approved".
 */
Test(
  {
    $id: Now.ID["test_manager_approval"],
    name: "Leave Request - Manager Approval Test",
    description:
      "Verify that a manager can approve a subordinate's leave request",
    active: true,
    failOnServerError: true,
  },
  (atf) => {
    // Step 1: Create a manager user
    const manager = atf.server.createUser({
      $id: Now.ID["create_test_manager"],
      firstName: "Manager",
      lastName: "Approver",
      fieldValues: {
        user_name: "manager.approver.atf",
        email: "manager.approver@example.com",
        active: true,
      },
      groups: [],
      roles: [managerRole],
      impersonate: false,
    });

    // Step 2: Create an employee user (reporting to manager)
    const employee = atf.server.createUser({
      $id: Now.ID["create_approval_employee"],
      firstName: "SubEmployee",
      lastName: "Worker",
      fieldValues: {
        user_name: "sub.employee.atf",
        email: "sub.employee@example.com",
        active: true,
        manager: manager.user,
      },
      groups: [],
      roles: [employeeRole],
      impersonate: false,
    });

    // Step 3: Create a pending leave request for the employee
    const insertResult = atf.server.recordInsert({
      $id: Now.ID["insert_pending_request"],
      table: "x_1371958_lt_app_conge",
      fieldValues: {
        employee: employee.user,
        manager: manager.user,
        leave_type: "paid_leave",
        start_date: "2025-10-01",
        end_date: "2025-10-05",
        status: "pending",
        employee_comment: "Holiday request",
      },
      assert: "record_successfully_inserted",
      enforceSecurity: false,
    });

    // Step 4: Impersonate the manager
    atf.server.impersonate({
      $id: Now.ID["impersonate_manager"],
      user: manager.user,
    });

    // Step 5: Manager approves the request (with security enforcement)
    atf.server.recordUpdate({
      $id: Now.ID["manager_approves_request"],
      table: "x_1371958_lt_app_conge",
      recordId: insertResult.record_id,
      fieldValues: {
        status: "approved",
        manager_comment: "Approved. Enjoy your time off!",
      },
      assert: "record_successfully_updated",
      enforceSecurity: true,
    });

    // Step 6: Validate the record is now approved
    atf.server.recordValidation({
      $id: Now.ID["validate_approved_request"],
      table: "x_1371958_lt_app_conge",
      recordId: insertResult.record_id,
      fieldValues: "status=approved^manager_commentISNOTEMPTY",
      assert: "record_validated",
      enforceSecurity: false,
    });
  }
);
