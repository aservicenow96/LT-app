import { Dashboard } from "@servicenow/sdk/core";
import { workspace } from "./workspace.now";

Dashboard({
  $id: Now.ID["lt_dashboard"],
  name: "Leave Tracker Dashboard",
  tabs: [
    {
      $id: Now.ID["lt_dashboard_overview_tab"],
      name: "Overview",
      widgets: [
        // Single Score: Pending Requests
        {
          $id: Now.ID["lt_widget_pending"],
          component: "single-score",
          componentProps: {
            dataSources: [
              {
                label: "Leave Requests",
                sourceType: "table",
                tableOrViewName: "x_1371958_lt_app_conge",
                filterQuery: "status=pending",
                id: "data_source_1",
              },
            ],
            headerTitle: "Pending Requests",
            metrics: [
              {
                dataSource: "data_source_1",
                id: "metric_1",
                aggregateFunction: "COUNT",
                axisId: "primary",
              },
            ],
          },
          height: 14,
          width: 16,
          position: { x: 0, y: 0 },
        },
        // Single Score: Approved Requests
        {
          $id: Now.ID["lt_widget_approved"],
          component: "single-score",
          componentProps: {
            dataSources: [
              {
                label: "Leave Requests",
                sourceType: "table",
                tableOrViewName: "x_1371958_lt_app_conge",
                filterQuery: "status=approved",
                id: "data_source_2",
              },
            ],
            headerTitle: "Approved Requests",
            metrics: [
              {
                dataSource: "data_source_2",
                id: "metric_2",
                aggregateFunction: "COUNT",
                axisId: "primary",
              },
            ],
          },
          height: 14,
          width: 16,
          position: { x: 16, y: 0 },
        },
        // Single Score: Rejected Requests
        {
          $id: Now.ID["lt_widget_rejected"],
          component: "single-score",
          componentProps: {
            dataSources: [
              {
                label: "Leave Requests",
                sourceType: "table",
                tableOrViewName: "x_1371958_lt_app_conge",
                filterQuery: "status=rejected",
                id: "data_source_3",
              },
            ],
            headerTitle: "Rejected Requests",
            metrics: [
              {
                dataSource: "data_source_3",
                id: "metric_3",
                aggregateFunction: "COUNT",
                axisId: "primary",
              },
            ],
          },
          height: 14,
          width: 16,
          position: { x: 32, y: 0 },
        },
        // Vertical Bar: Requests by Leave Type
        {
          $id: Now.ID["lt_widget_by_leave_type"],
          component: "vertical-bar",
          componentProps: {
            dataSources: [
              {
                label: "Leave Requests",
                sourceType: "table",
                tableOrViewName: "x_1371958_lt_app_conge",
                filterQuery: "",
                id: "data_source_4",
              },
            ],
            headerTitle: "Requests by Leave Type",
            metrics: [
              {
                dataSource: "data_source_4",
                id: "metric_4",
                aggregateFunction: "COUNT",
                axisId: "primary",
              },
            ],
            groupBy: [
              {
                groupBy: [
                  {
                    dataSource: "data_source_4",
                    groupByField: "leave_type",
                  },
                ],
                maxNumberOfGroups: 10,
                showOthers: false,
              },
            ],
            sortBy: "value",
          },
          height: 14,
          width: 24,
          position: { x: 0, y: 14 },
        },
        // Vertical Bar: Requests by Status
        {
          $id: Now.ID["lt_widget_by_status"],
          component: "vertical-bar",
          componentProps: {
            dataSources: [
              {
                label: "Leave Requests",
                sourceType: "table",
                tableOrViewName: "x_1371958_lt_app_conge",
                filterQuery: "",
                id: "data_source_5",
              },
            ],
            headerTitle: "Requests by Status",
            metrics: [
              {
                dataSource: "data_source_5",
                id: "metric_5",
                aggregateFunction: "COUNT",
                axisId: "primary",
              },
            ],
            groupBy: [
              {
                groupBy: [
                  {
                    dataSource: "data_source_5",
                    groupByField: "status",
                  },
                ],
                maxNumberOfGroups: 10,
                showOthers: false,
              },
            ],
            sortBy: "value",
          },
          height: 14,
          width: 24,
          position: { x: 24, y: 14 },
        },
      ],
    },
  ],
  visibilities: [
    {
      $id: Now.ID["lt_dashboard_visibility"],
      experience: workspace,
    },
  ],
  permissions: [],
});
