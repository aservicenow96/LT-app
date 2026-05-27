import { GlideRecord, gs } from "@servicenow/glide";

/**
 * Auto-populates the manager field based on the selected employee's manager.
 * Runs before insert and update.
 */
export function autoPopulateManager(current, previous) {
  if (current.employee) {
    var userGr = new GlideRecord("sys_user");
    if (userGr.get(current.employee)) {
      current.manager = userGr.getValue("manager");
    }
  }
}

/**
 * Validates that end_date is after start_date.
 * Aborts the operation with an error message if invalid.
 */
export function validateDates(current, previous) {
  if (current.start_date && current.end_date) {
    var startDate = current.getValue("start_date");
    var endDate = current.getValue("end_date");
    if (endDate <= startDate) {
      gs.addErrorMessage("End Date must be after Start Date.");
      current.setAbortAction(true);
    }
  }
}

/**
 * Calculates the number of days between start_date and end_date.
 * Simple calculation: difference in days + 1 (inclusive).
 */
export function calculateDays(current, previous) {
  if (current.start_date && current.end_date) {
    var startDate = current.getValue("start_date");
    var endDate = current.getValue("end_date");
    // Parse dates and calculate difference
    var start = new GlideDateTime(startDate + " 00:00:00");
    var end = new GlideDateTime(endDate + " 00:00:00");
    var duration = GlideDateTime.subtract(start, end);
    var days = duration.getDayPart();
    // Add 1 because both start and end days are inclusive
    current.number_of_days = days + 1;
  }
}
