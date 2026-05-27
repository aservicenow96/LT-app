import "@servicenow/sdk/global";
import { Test } from "@servicenow/sdk/core";
import { employeeRole } from "../security.now.ts";

/**
 * ATF Test 2: Workflow Status Transition
 * Verifies that a leave request can transition from "Draft" to "Pending"
 * and that the status is correctly updated.
 */
Test(
  {
    $id: Now.ID["test_workflow_transition"],
    name: "Leave Request - Workflow Status Transition",
    description:
      "Verify that a leave request transitions from Draft to Pending status correctly",
    active: true,
    failOnServerError: true,
  },
  (atf) => {
    // Step 1: Create a test employee
    const employee = atf.server.createUser({
      $id: Now.ID["create_workflow_employee"],
      firstName: "Workflow",
      lastName: "Tester",
      fieldValues: {
        user_name: "workflow.tester.atf",
        email: "workflow.tester@example.com",
        active: true,
      },
      groups: [],
      roles: [employeeRole],
      impersonate: true,
    });

    // Step 2: Create a leave request in draft status
    const insertResult = atf.server.recordInsert({
      $id: Now.ID["insert_draft_request"],
      table: "x_1371958_lt_app_conge",
      fieldValues: {
        employee: employee.user,
        leave_type: "sick_leave",
        start_date: "2025-08-10",
        end_date: "2025-08-12",
        status: "draft",
        employee_comment: "Feeling unwell",
      },
      assert: "record_successfully_inserted",
      enforceSecurity: false,
    });

    // Step 3: Update status from Draft to Pending (simulating submission)
    atf.server.recordUpdate({
      $id: Now.ID["update_to_pending"],
      table: "x_1371958_lt_app_conge",
      recordId: insertResult.record_id,
      fieldValues: {
        status: "pending",
      },
      assert: "record_successfully_updated",
      enforceSecurity: false,
    });

    // Step 4: Validate the status was changed to pending
    atf.server.recordValidation({
      $id: Now.ID["validate_pending_status"],
      table: "x_1371958_lt_app_conge",
      recordId: insertResult.record_id,
      fieldValues: "status=pending",
      assert: "record_validated",
      enforceSecurity: false,
    });
  }
);
