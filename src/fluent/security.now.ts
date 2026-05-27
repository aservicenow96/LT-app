import { Role, Acl } from "@servicenow/sdk/core";

/**
 * Roles for the Leave Tracking application
 */

// Employee role - can create and view their own leave requests
export const employeeRole = Role({
  name: "x_1371958_lt_app.employee",
  description: "Can create leave requests and view their own requests",
});

// Manager role - can view and approve/reject subordinate requests
export const managerRole = Role({
  name: "x_1371958_lt_app.manager",
  description:
    "Can view requests from subordinates and approve or reject them",
  containsRoles: [employeeRole],
});

// Admin role - full access to all leave requests
export const adminRole = Role({
  name: "x_1371958_lt_app.admin",
  description: "Full access to all leave request data and configuration",
  containsRoles: [managerRole],
});

/**
 * ACLs for the Leave Request table (x_1371958_lt_app_conge)
 */

// CREATE - Employees can create leave requests
export const congeCreateAcl = Acl({
  $id: Now.ID["conge_create_acl"],
  type: "record",
  table: "x_1371958_lt_app_conge",
  operation: "create",
  roles: [employeeRole],
  active: true,
  adminOverrides: true,
  description: "Allow employees to create leave requests",
});

// READ - Employees can read their own requests, managers can read subordinate requests
export const congeReadAcl = Acl({
  $id: Now.ID["conge_read_acl"],
  type: "record",
  table: "x_1371958_lt_app_conge",
  operation: "read",
  roles: [employeeRole],
  active: true,
  adminOverrides: true,
  description:
    "Allow employees to read their own requests and managers to read subordinate requests",
  script: `
    var userId = gs.getUserID();
    // Employee can see their own requests
    if (current.employee == userId) {
      answer = true;
    }
    // Manager can see their subordinates requests
    else if (current.manager == userId) {
      answer = true;
    }
    else {
      answer = false;
    }
  `,
});

// WRITE - Employees can edit draft requests, managers can update subordinate requests
export const congeWriteAcl = Acl({
  $id: Now.ID["conge_write_acl"],
  type: "record",
  table: "x_1371958_lt_app_conge",
  operation: "write",
  roles: [employeeRole],
  active: true,
  adminOverrides: true,
  description:
    "Allow employees to edit their draft requests and managers to update subordinate requests",
  script: `
    var userId = gs.getUserID();
    // Employee can edit their own draft requests
    if (current.employee == userId && current.status == 'draft') {
      answer = true;
    }
    // Manager can update (approve/reject) subordinate requests
    else if (current.manager == userId) {
      answer = true;
    }
    else {
      answer = false;
    }
  `,
});

// DELETE - Only admins can delete requests (via adminOverrides)
export const congeDeleteAcl = Acl({
  $id: Now.ID["conge_delete_acl"],
  type: "record",
  table: "x_1371958_lt_app_conge",
  operation: "delete",
  roles: [adminRole],
  active: true,
  adminOverrides: true,
  description: "Only admins can delete leave requests",
});
