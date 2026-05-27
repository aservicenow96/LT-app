import { UxListMenuConfig, Applicability, Role } from "@servicenow/sdk/core";

// Define workspace user role
const wsUserRole = Role({
  $id: Now.ID["lt_ws_user_role"],
  name: "x_1371958_lt_app.ws_user",
  containsRoles: ['canvas_user'],
});

// Define applicability
const wsApplicability = Applicability({
  $id: Now.ID["lt_ws_applicability"],
  name: "Leave Tracker Users",
  roles: [wsUserRole],
});

// List Menu Configuration
export const listConfig = UxListMenuConfig({
  $id: Now.ID["lt_list_menu_config"],
  name: "Leave Tracker List Configuration",
  description: "List Menu Configuration for Leave Tracker Workspace",
  categories: [
    {
      $id: Now.ID["lt_leave_requests_category"],
      title: "Leave Requests",
      order: 10,
      lists: [
        {
          $id: Now.ID["lt_my_requests_list"],
          title: "My Requests",
          order: 10,
          condition: "employeeDYNAMIC90d1921e5f510100a9ad2572f2b477fe^EQ",
          table: "x_1371958_lt_app_conge",
          columns: "number,employee,leave_type,start_date,end_date,number_of_days,status",
          applicabilities: [
            {
              $id: Now.ID["lt_my_requests_applicability"],
              applicability: wsApplicability,
            },
          ],
        },
        {
          $id: Now.ID["lt_pending_approval_list"],
          title: "Pending Approval",
          order: 20,
          condition: "managerDYNAMIC90d1921e5f510100a9ad2572f2b477fe^status=pending^EQ",
          table: "x_1371958_lt_app_conge",
          columns: "number,employee,leave_type,start_date,end_date,number_of_days,status",
          applicabilities: [
            {
              $id: Now.ID["lt_pending_approval_applicability"],
              applicability: wsApplicability,
            },
          ],
        },
        {
          $id: Now.ID["lt_all_requests_list"],
          title: "All Requests",
          order: 30,
          condition: "",
          table: "x_1371958_lt_app_conge",
          columns: "number,employee,leave_type,start_date,end_date,number_of_days,status",
          applicabilities: [
            {
              $id: Now.ID["lt_all_requests_applicability"],
              applicability: wsApplicability,
            },
          ],
        },
      ],
    },
  ],
});
