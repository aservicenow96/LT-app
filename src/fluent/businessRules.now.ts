import { BusinessRule } from "@servicenow/sdk/core";
import {
  autoPopulateManager,
  validateDates,
  calculateDays,
} from "../server/leaveRequestScripts.js";

/**
 * Business Rule: Auto-populate Manager
 * When an employee is selected, automatically sets the manager field
 * based on the employee's manager in sys_user.
 */
export const brAutoPopulateManager = BusinessRule({
  $id: Now.ID["br_auto_populate_manager"],
  name: "Auto Populate Manager",
  table: "x_1371958_lt_app_conge",
  when: "before",
  action: ["insert", "update"],
  order: 50,
  active: true,
  script: autoPopulateManager,
  description:
    "Automatically populates the manager field based on the employee's manager in sys_user",
});

/**
 * Business Rule: Validate Dates
 * Ensures that the end date is after the start date.
 * Aborts the save with an error message if validation fails.
 */
export const brValidateDates = BusinessRule({
  $id: Now.ID["br_validate_dates"],
  name: "Validate Leave Dates",
  table: "x_1371958_lt_app_conge",
  when: "before",
  action: ["insert", "update"],
  order: 100,
  active: true,
  script: validateDates,
  description: "Validates that end date is after start date",
});

/**
 * Business Rule: Calculate Number of Days
 * Automatically calculates the number of leave days between
 * start and end dates (inclusive).
 */
export const brCalculateDays = BusinessRule({
  $id: Now.ID["br_calculate_days"],
  name: "Calculate Number of Days",
  table: "x_1371958_lt_app_conge",
  when: "before",
  action: ["insert", "update"],
  order: 200,
  active: true,
  script: calculateDays,
  description:
    "Calculates the number of leave days between start and end dates",
});

/**
 * Business Rule: Set Status to Pending on Submit
 * When a request moves from draft, set it to pending for approval.
 */
export const brSetPendingOnSubmit = BusinessRule({
  $id: Now.ID["br_set_pending_on_submit"],
  name: "Set Status Pending on Submit",
  table: "x_1371958_lt_app_conge",
  when: "before",
  action: ["update"],
  order: 300,
  active: true,
  condition: "current.status == 'pending' && previous.status == 'draft'",
  script: `current.status = 'pending';`,
  description:
    "Ensures status is set to pending when submitted from draft state",
});
