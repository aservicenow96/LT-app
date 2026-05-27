import { Workspace, Acl } from "@servicenow/sdk/core";
import { listConfig } from "./list-menu.now";

// Create the Leave Tracker Workspace
export const workspace = Workspace({
  $id: Now.ID["lt_workspace"],
  title: "Leave Tracker",
  path: "leave-tracker",
  tables: ["x_1371958_lt_app_conge", "sys_user"],
  listConfig: listConfig,
});

// ACL for the workspace route
Acl({
  $id: Now.ID["lt_workspace_acl"],
  localOrExisting: "Existing",
  type: "ux_route",
  operation: "read",
  roles: ["x_1371958_lt_app.ws_user"],
  table: "now",
  field: "leave-tracker.*",
});
