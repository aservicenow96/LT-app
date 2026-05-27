import {
  Table,
  ReferenceColumn,
  ChoiceColumn,
  DateColumn,
  IntegerColumn,
  StringColumn,
} from "@servicenow/sdk/core";

/**
 * Leave Request Table (x_1371958_lt_app_conge)
 * Core data model for the Leave Tracking application.
 * Stores employee leave requests with approval workflow support.
 */
export const x_1371958_lt_app_conge = Table({
  name: "x_1371958_lt_app_conge",
  label: "Leave Request",
  audit: true,
  allow_web_service_access: true,
  accessible_from: "public",
  actions: ["create", "read", "update", "delete"],
  auto_number: {
    prefix: "LVR",
    number: 1000,
    number_of_digits: 7,
  },
  display: "number",
  schema: {
    number: StringColumn({
      label: "Number",
      maxLength: 40,
      read_only: true,
      default: "javascript:global.getNextObjNumberPadded();",
    }),
    employee: ReferenceColumn({
      label: "Employee",
      mandatory: true,
      referenceTable: "sys_user",
    }),
    manager: ReferenceColumn({
      label: "Manager",
      referenceTable: "sys_user",
      read_only: true,
    }),
    leave_type: ChoiceColumn({
      label: "Leave Type",
      mandatory: true,
      dropdown: "dropdown_with_none",
      choices: {
        paid_leave: { label: "Paid Leave", sequence: 0 },
        time_off: { label: "Time Off", sequence: 1 },
        sick_leave: { label: "Sick Leave", sequence: 2 },
        other: { label: "Other", sequence: 3 },
      },
    }),
    start_date: DateColumn({
      label: "Start Date",
      mandatory: true,
    }),
    end_date: DateColumn({
      label: "End Date",
      mandatory: true,
    }),
    number_of_days: IntegerColumn({
      label: "Number of Days",
      read_only: true,
      default: "0",
    }),
    status: ChoiceColumn({
      label: "Status",
      mandatory: true,
      dropdown: "dropdown_without_none",
      default: "draft",
      choices: {
        draft: { label: "Draft", sequence: 0 },
        pending: { label: "Pending", sequence: 1 },
        approved: { label: "Approved", sequence: 2 },
        rejected: { label: "Rejected", sequence: 3 },
        canceled: { label: "Canceled", sequence: 4 },
      },
    }),
    employee_comment: StringColumn({
      label: "Employee Comment",
      maxLength: 4000,
    }),
    manager_comment: StringColumn({
      label: "Manager Comment",
      maxLength: 4000,
    }),
  },
});
