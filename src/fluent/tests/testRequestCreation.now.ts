import "@servicenow/sdk/global";
import { Test } from "@servicenow/sdk/core";
import { employeeRole } from "../security.now.ts";

/**
 * ATF Test 1: Leave Request Creation
 * Verifies that an employee can successfully create a leave request
 * with all required fields and that the record is persisted correctly.
 */
Test(
  {
    $id: Now.ID["test_request_creation"],
    name: "Leave Request - Creation Test",
    description:
      "Verify that a leave request can be created with valid data and all fields are correctly set",
    active: true,
    failOnServerError: true,
  },
  (atf) => {
    // Step 1: Create a test employee user
    const employee = atf.server.createUser({
      $id: Now.ID["create_test_employee"],
      firstName: "Test",
      lastName: "Employee",
      fieldValues: {
        user_name: "test.employee.atf",
        email: "test.employee@example.com",
        active: true,
      },
      groups: [],
      roles: [employeeRole],
      impersonate: true,
    });

    // Step 2: Insert a leave request record
    const insertResult = atf.server.recordInsert({
      $id: Now.ID["insert_leave_request"],
      table: "x_1371958_lt_app_conge",
      fieldValues: {
        employee: employee.user,
        leave_type: "paid_leave",
        start_date: "2025-07-01",
        end_date: "2025-07-05",
        status: "draft",
        employee_comment: "Annual summer vacation",
      },
      assert: "record_successfully_inserted",
      enforceSecurity: false,
    });

    // Step 3: Validate the record was created with correct values
    atf.server.recordValidation({
      $id: Now.ID["validate_leave_request"],
      table: "x_1371958_lt_app_conge",
      recordId: insertResult.record_id,
      fieldValues:
        "leave_type=paid_leave^start_date=2025-07-01^end_date=2025-07-05^status=draft",
      assert: "record_validated",
      enforceSecurity: false,
    });
  }
);
