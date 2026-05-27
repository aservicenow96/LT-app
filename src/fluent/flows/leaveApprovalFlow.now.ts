import { Flow, wfa, trigger, action } from "@servicenow/sdk/automation";

/**
 * Leave Approval Workflow
 * 
 * Trigger: When a leave request is updated to "Pending" status
 * Actions:
 *   1. Send approval request to the manager
 *   2. If approved → set status to "Approved" + notify employee
 *   3. If rejected → set status to "Rejected" + notify employee
 */
Flow(
  {
    $id: Now.ID["leave_approval_flow"],
    name: "Leave Request Approval Workflow",
    description:
      "Handles the approval process when a leave request is submitted",
  },

  wfa.trigger(
    trigger.record.updated,
    { $id: Now.ID["leave_status_pending_trigger"] },
    {
      table: "x_1371958_lt_app_conge",
      condition: "status=pending",
      run_flow_in: "background",
      run_on_extended: "false",
      run_when_setting: "both",
      run_when_user_setting: "any",
      trigger_strategy: "once",
    }
  ),

  (_params) => {
    // Step 1: Ask for approval from the manager
    const approval = wfa.action(
      action.core.askForApproval,
      { $id: Now.ID["ask_manager_approval"] },
      {
        record: wfa.dataPill(_params.trigger.current, "reference"),
        table: "x_1371958_lt_app_conge",
        approval_reason: "Leave request requires your approval",
        approval_field: "approval",
        journal_field: "approval_history",
        approval_conditions: wfa.approvalRules({
          conditionType: "OR",
          ruleSets: [
            {
              action: "ApprovesRejects",
              conditionType: "AND",
              rules: [
                [
                  {
                    ruleType: "Any",
                    users: [
                      wfa.dataPill(
                        _params.trigger.current.manager,
                        "reference"
                      ),
                    ],
                    groups: [],
                    manual: false,
                  },
                ],
              ],
            },
          ],
        }),
        due_date: wfa.approvalDueDate({
          action: "none",
          dateType: "actual",
          date: "{}",
          duration: 5,
          durationType: "days",
          daysSchedule: "",
        }),
      }
    );

    // Step 2: If approved - update status and notify employee
    wfa.flowLogic.if(
      {
        $id: Now.ID["check_approval_approved"],
        condition: `${wfa.dataPill(approval.approval_state, "choice")}=approved`,
      },
      () => {
        wfa.action(
          action.core.updateRecord,
          { $id: Now.ID["set_status_approved"] },
          {
            table_name: "x_1371958_lt_app_conge",
            record: wfa.dataPill(_params.trigger.current, "reference"),
            values: TemplateValue({
              status: "approved",
            }),
          }
        );

        wfa.action(
          action.core.sendEmail,
          { $id: Now.ID["notify_employee_approved"] },
          {
            ah_to: wfa.dataPill(
              _params.trigger.current.employee.email,
              "string"
            ),
            ah_subject: "Your Leave Request has been Approved",
            ah_body:
              "Your leave request has been approved by your manager. Please check the system for details.",
          }
        );
      }
    );

    // Step 3: If rejected - update status and notify employee
    wfa.flowLogic.elseIf(
      {
        $id: Now.ID["check_approval_rejected"],
        condition: `${wfa.dataPill(approval.approval_state, "choice")}=rejected`,
      },
      () => {
        wfa.action(
          action.core.updateRecord,
          { $id: Now.ID["set_status_rejected"] },
          {
            table_name: "x_1371958_lt_app_conge",
            record: wfa.dataPill(_params.trigger.current, "reference"),
            values: TemplateValue({
              status: "rejected",
            }),
          }
        );

        wfa.action(
          action.core.sendEmail,
          { $id: Now.ID["notify_employee_rejected"] },
          {
            ah_to: wfa.dataPill(
              _params.trigger.current.employee.email,
              "string"
            ),
            ah_subject: "Your Leave Request has been Rejected",
            ah_body:
              "Your leave request has been rejected. Please check the system for details and manager comments.",
          }
        );
      }
    );
  }
);
