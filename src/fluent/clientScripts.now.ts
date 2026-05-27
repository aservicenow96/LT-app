import { ClientScript } from "@servicenow/sdk/core";

/**
 * Client Script: Calculate Days on Start Date Change
 * When the start date changes, recalculate the number of days between start and end dates.
 */
export const csCalculateDaysOnStartDate = ClientScript({
  $id: Now.ID["cs_calculate_days_start_date"],
  name: "Calculate Days on Start Date Change",
  table: "x_1371958_lt_app_conge",
  type: "onChange",
  field: "start_date",
  active: true,
  global: true,
  uiType: "all",
  isolateScript: false,
  description:
    "Calculates number of days when start date changes",
  script: Now.include("../client/calculateDaysOnChange.js"),
});

/**
 * Client Script: Calculate Days on End Date Change
 * When the end date changes, recalculate the number of days between start and end dates.
 */
export const csCalculateDaysOnEndDate = ClientScript({
  $id: Now.ID["cs_calculate_days_end_date"],
  name: "Calculate Days on End Date Change",
  table: "x_1371958_lt_app_conge",
  type: "onChange",
  field: "end_date",
  active: true,
  global: true,
  uiType: "all",
  isolateScript: false,
  description:
    "Calculates number of days when end date changes",
  script: Now.include("../client/calculateDaysOnChange.js"),
});

/**
 * Client Script: Auto-Populate Manager on Employee Change
 * When the employee field is set, automatically looks up and populates the manager field.
 */
export const csAutoPopulateManager = ClientScript({
  $id: Now.ID["cs_auto_populate_manager"],
  name: "Auto Populate Manager on Employee Change",
  table: "x_1371958_lt_app_conge",
  type: "onChange",
  field: "employee",
  active: true,
  global: true,
  uiType: "all",
  isolateScript: false,
  description:
    "Automatically populates the manager field when an employee is selected",
  script: Now.include("../client/autoPopulateManagerOnChange.js"),
});

/**
 * Client Script: Manager Fields Read-Only
 * On form load, makes manager_comment and status read-only
 * when the current user is not the manager and status is not draft.
 */
export const csManagerFieldsReadOnly = ClientScript({
  $id: Now.ID["cs_manager_fields_read_only"],
  name: "Manager Fields Read Only for Non-Managers",
  table: "x_1371958_lt_app_conge",
  type: "onLoad",
  active: true,
  global: true,
  uiType: "all",
  isolateScript: false,
  description:
    "Makes manager_comment and status fields read-only when the current user is not the manager and status is not draft",
  script: Now.include("../client/managerFieldsReadOnly.js"),
});
