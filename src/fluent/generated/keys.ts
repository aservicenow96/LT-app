import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    ask_manager_approval: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'add8eafbeb3441af872492b727a907c2'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'fc59bf59200444e29e9d2667b10fb3a2'
                    }
                    br_auto_populate_manager: {
                        table: 'sys_script'
                        id: '71f91aa710fd482881db7e5ccbac24a4'
                    }
                    br_calculate_days: {
                        table: 'sys_script'
                        id: '53717b246f6e488a9cbd20b2d9bd9637'
                    }
                    br_set_pending_on_submit: {
                        table: 'sys_script'
                        id: '0c937a319dd6478385eb2db94302ecc3'
                    }
                    br_validate_dates: {
                        table: 'sys_script'
                        id: 'c4cce1026e2a4f1ca8a228ccd59f9b5a'
                    }
                    check_approval_approved: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'f31d3781734647a8a06542ec0ee54522'
                    }
                    check_approval_rejected: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '6313b6c315ab43539ffb9ec0d5f06273'
                    }
                    conge_create_acl: {
                        table: 'sys_security_acl'
                        id: '3a9e7932cc334dc2babb4486b5d8acf3'
                    }
                    conge_delete_acl: {
                        table: 'sys_security_acl'
                        id: '820d4301a34f4e3590ba8d11c32b0fa4'
                    }
                    conge_read_acl: {
                        table: 'sys_security_acl'
                        id: '31d2dc8992714dcb96d084af0af2cedf'
                    }
                    conge_write_acl: {
                        table: 'sys_security_acl'
                        id: 'f1494d0fdb444778998690391b48923f'
                    }
                    create_approval_employee: {
                        table: 'sys_atf_step'
                        id: '2c7da1a0113a4c5dbecc0b3408c135e7'
                    }
                    create_employee_a: {
                        table: 'sys_atf_step'
                        id: '7ca2008b2671409e8c40b809fb775fcf'
                    }
                    create_employee_b: {
                        table: 'sys_atf_step'
                        id: 'eb1e9d358ce249f88bef2176cb53674e'
                    }
                    create_test_employee: {
                        table: 'sys_atf_step'
                        id: '31bb046c8e934a909193519af09d0f42'
                    }
                    create_test_manager: {
                        table: 'sys_atf_step'
                        id: 'c8947c99afd340b7a027014b8540eb6a'
                    }
                    create_workflow_employee: {
                        table: 'sys_atf_step'
                        id: 'a82ebb1e39bf49b9adb1735e1e2384c6'
                    }
                    cs_auto_populate_manager: {
                        table: 'sys_script_client'
                        id: 'db0f752912d444339514e287b224660a'
                    }
                    cs_calculate_days_end_date: {
                        table: 'sys_script_client'
                        id: 'f7f85251f2674b5d8916aebfd5ed5814'
                    }
                    cs_calculate_days_start_date: {
                        table: 'sys_script_client'
                        id: '9dd139ee05864749b0d4762e87b7b3e7'
                    }
                    cs_manager_fields_read_only: {
                        table: 'sys_script_client'
                        id: 'a512b937e0574324aa1eba415eb585ba'
                    }
                    impersonate_employee_b: {
                        table: 'sys_atf_step'
                        id: '6fa94d56a30544cbbec53dfbf4c9e6a0'
                    }
                    impersonate_manager: {
                        table: 'sys_atf_step'
                        id: '7872c750706c41ae8b6f5eb5b55aabe6'
                    }
                    insert_alice_request: {
                        table: 'sys_atf_step'
                        id: 'abdbe336bd06445a84120eef07acbc2f'
                    }
                    insert_draft_request: {
                        table: 'sys_atf_step'
                        id: 'b9bdeb65df50406eac5c8fb97cabf8a2'
                    }
                    insert_leave_request: {
                        table: 'sys_atf_step'
                        id: '61ef3474f5da406f86410db9639a0873'
                    }
                    insert_pending_request: {
                        table: 'sys_atf_step'
                        id: '8cba9fedeb354bd18f864f2c8d1e25ba'
                    }
                    leave_approval_flow: {
                        table: 'sys_hub_flow'
                        id: '191b4e811172455ba5c9796f3a60afac'
                    }
                    leave_status_pending_trigger: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: '16d5969553fe4deb9e1d66b2cbb252b1'
                    }
                    lt_all_requests_applicability: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '94be781586134999a1b469f0f19b0cc8'
                    }
                    lt_all_requests_list: {
                        table: 'sys_ux_list'
                        id: '44d1b17323ea4789aeb0a0d06f305206'
                    }
                    lt_dashboard: {
                        table: 'par_dashboard'
                        id: 'fe3ca3c6713443bf8b20472959fd3fe6'
                    }
                    lt_dashboard_overview_tab: {
                        table: 'par_dashboard_tab'
                        id: '6ffefdf280ed463db1985260cfb38146'
                    }
                    lt_leave_requests_category: {
                        table: 'sys_ux_list_category'
                        id: '638644b1cbb84c3fa866d3cba5b38044'
                    }
                    lt_list_menu_config: {
                        table: 'sys_ux_list_menu_config'
                        id: 'e5a5398fdd344ba7b9855fdb9888808b'
                    }
                    lt_my_requests_applicability: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '154e00fe691b46da842a888af166b5bf'
                    }
                    lt_my_requests_list: {
                        table: 'sys_ux_list'
                        id: '324ea62bdfeb44aa9bc8b9317f1e9ed2'
                    }
                    lt_pending_approval_applicability: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '1c68af66cce74a7a9e2f375c2d53ec0b'
                    }
                    lt_pending_approval_list: {
                        table: 'sys_ux_list'
                        id: 'c9c4e765aa924895aa66f72b1bda1d6d'
                    }
                    lt_widget_approved: {
                        table: 'par_dashboard_widget'
                        id: '2a5951a3b7914fd1b3592e3667b56d13'
                    }
                    lt_widget_by_leave_type: {
                        table: 'par_dashboard_widget'
                        id: '8b7ff13e62684ef3bf79df15c290a986'
                    }
                    lt_widget_by_status: {
                        table: 'par_dashboard_widget'
                        id: '55ecad54be824aacb39cf8e45671c94f'
                    }
                    lt_widget_pending: {
                        table: 'par_dashboard_widget'
                        id: '02d5729a2f864f5b9ad263988eb9fee0'
                    }
                    lt_widget_rejected: {
                        table: 'par_dashboard_widget'
                        id: 'b866a27781ea40289e86fd9fcfc7881c'
                    }
                    lt_workspace: {
                        table: 'sys_ux_page_registry'
                        id: '03209577657848d8bc8207c527c740c3'
                    }
                    lt_workspace_acl: {
                        table: 'sys_security_acl'
                        id: '83935bd954e14e34a48a997d2ac5bfd0'
                    }
                    lt_workspace_sys_ux_app_config_workspace: {
                        table: 'sys_ux_app_config'
                        id: '8503fc430bb14c1ab4367e47d4b8a40e'
                    }
                    lt_workspace_sys_ux_app_route_home: {
                        table: 'sys_ux_app_route'
                        id: 'c127db235bfa409eac048ba486d32b4c'
                    }
                    lt_workspace_sys_ux_app_route_list: {
                        table: 'sys_ux_app_route'
                        id: 'fd84416835de40e9a5c878a05e6db969'
                    }
                    lt_workspace_sys_ux_app_route_record: {
                        table: 'sys_ux_app_route'
                        id: 'adf02835b73f45e7988eeb3f844dc51a'
                    }
                    'lt_workspace_sys_ux_app_route_simple-list': {
                        table: 'sys_ux_app_route'
                        id: '7d0c6728cc2e47fb98541fd9311f3758'
                    }
                    lt_workspace_sys_ux_macroponent_record: {
                        table: 'sys_ux_macroponent'
                        id: '7640874774f642c894de182745184abb'
                    }
                    lt_workspace_sys_ux_page_property_chrome_footer: {
                        table: 'sys_ux_page_property'
                        id: '89eb2c64cba042f796e9ac7b6d9ead97'
                    }
                    lt_workspace_sys_ux_page_property_chrome_header: {
                        table: 'sys_ux_page_property'
                        id: 'a2abb2543db747bba00607e9e3f38029'
                    }
                    lt_workspace_sys_ux_page_property_chrome_tab: {
                        table: 'sys_ux_page_property'
                        id: '65ddda8596574e25982fbcdaaea4e509'
                    }
                    lt_workspace_sys_ux_page_property_chrome_toolbar: {
                        table: 'sys_ux_page_property'
                        id: '86b0d73ffbf842f7a3d7b2b2fe18081b'
                    }
                    lt_workspace_sys_ux_page_property_listConfigId: {
                        table: 'sys_ux_page_property'
                        id: '2a81693ec4054348895366da9a136de4'
                    }
                    lt_workspace_sys_ux_page_property_view: {
                        table: 'sys_ux_page_property'
                        id: 'caf9776d758a4c70a8d5954f870c5339'
                    }
                    lt_workspace_sys_ux_page_property_wbApplicabilityConfigId: {
                        table: 'sys_ux_page_property'
                        id: 'eb3cd9f598e141efb4eb791c19fa7e17'
                    }
                    lt_workspace_sys_ux_registry_m2m_category_unifiedNav: {
                        table: 'sys_ux_registry_m2m_category'
                        id: '43e3e49ff6ce44eda58c535496cb1157'
                    }
                    lt_workspace_sys_ux_screen_home: {
                        table: 'sys_ux_screen'
                        id: 'a403061a521945f8a0bbcd5b0021faf5'
                    }
                    lt_workspace_sys_ux_screen_list: {
                        table: 'sys_ux_screen'
                        id: '8be5d7afb5ec4deeaee3bb7bb060701d'
                    }
                    lt_workspace_sys_ux_screen_record: {
                        table: 'sys_ux_screen'
                        id: '3c58860568014b258d8bd98a9ef46166'
                    }
                    'lt_workspace_sys_ux_screen_simple-list': {
                        table: 'sys_ux_screen'
                        id: '90f6557d573d486d898b9d8ff4048699'
                    }
                    lt_workspace_sys_ux_screen_type_home: {
                        table: 'sys_ux_screen_type'
                        id: 'f458bf627b3e404dbce5fe2da82fcde0'
                    }
                    lt_workspace_sys_ux_screen_type_list: {
                        table: 'sys_ux_screen_type'
                        id: 'caf4bf98332045a38fcfd2d7ff3b0bd2'
                    }
                    lt_workspace_sys_ux_screen_type_record: {
                        table: 'sys_ux_screen_type'
                        id: '5fa42c9d566844909d40f3928408c4e2'
                    }
                    'lt_workspace_sys_ux_screen_type_simple-list': {
                        table: 'sys_ux_screen_type'
                        id: 'a7940794f0f0432aadfaf10184bb8d30'
                    }
                    lt_ws_applicability: {
                        table: 'sys_ux_applicability'
                        id: 'ddaa50cc29f64fd2a9d5c17adbae3a51'
                    }
                    manager_approves_request: {
                        table: 'sys_atf_step'
                        id: '0fa5e6e767a645aea281702d2e6f3cd0'
                    }
                    notify_employee_approved: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'c9d6014b958549a0bc218e36daabee15'
                    }
                    notify_employee_rejected: {
                        table: 'sys_hub_action_instance_v2'
                        id: '4669614a086c4da78ef2a0a15a520963'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '09b21807879b4c86915f8d438644174c'
                    }
                    query_other_request: {
                        table: 'sys_atf_step'
                        id: '9b6f5943957047a8890246c3a7791582'
                    }
                    set_status_approved: {
                        table: 'sys_hub_action_instance_v2'
                        id: '694231c6ffa74522906b4767b830c4c2'
                    }
                    set_status_rejected: {
                        table: 'sys_hub_action_instance_v2'
                        id: '934f0a374afa48e384b4692e5282c608'
                    }
                    src_server_leaveRequestScripts_js: {
                        table: 'sys_module'
                        id: '0b9759f9b6a94c34a4f20d1a5ba7b2bb'
                    }
                    test_manager_approval: {
                        table: 'sys_atf_test'
                        id: 'c4d03807bc204e6086ab53fc8ddca946'
                    }
                    test_request_creation: {
                        table: 'sys_atf_test'
                        id: '378f8ca6dca249e79dabe77af32607cf'
                    }
                    test_security_isolation: {
                        table: 'sys_atf_test'
                        id: '7aa0360005f54ac09ff91feac8498db3'
                    }
                    test_workflow_transition: {
                        table: 'sys_atf_test'
                        id: 'f61d0960746e47f7a8d8d0f908ae8cd7'
                    }
                    update_to_pending: {
                        table: 'sys_atf_step'
                        id: 'ea4549c25ecd487983cebb9e253cf276'
                    }
                    validate_approved_request: {
                        table: 'sys_atf_step'
                        id: 'd9041166127646b494f18017dc424824'
                    }
                    validate_leave_request: {
                        table: 'sys_atf_step'
                        id: 'db6162a5836148e0a1aaeba3bf9aed8d'
                    }
                    validate_pending_status: {
                        table: 'sys_atf_step'
                        id: '009c2eb61a2c4a3ba517b028ccc3f863'
                    }
                }
                composite: [
                    {
                        table: 'sys_variable_value'
                        id: '00cf74b83430471a90be082a9910ae3f'
                        key: {
                            document_key: 'eb1e9d358ce249f88bef2176cb53674e'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '04c030d08c0a496c85ac89d33331cf90'
                        key: {
                            name: 'x_1371958_lt_app.manager'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '050001dcb5054abe9c9cd982f6029b63'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '051406a51cfd49f3a93fb7a5f518d062'
                        key: {
                            document_key: '7ca2008b2671409e8c40b809fb775fcf'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0916ef7ed3b642f7a045b37dd1fa5ff6'
                        key: {
                            document_key: 'ea4549c25ecd487983cebb9e253cf276'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '09dd4abcfc9c496cbc4724c8f3febc7e'
                        key: {
                            field: 'record_id'
                            id: 'd9041166127646b494f18017dc424824'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0a4427d25b354d7fb5ce0c6206897368'
                        key: {
                            document_key: 'eb1e9d358ce249f88bef2176cb53674e'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0b09660e864245b597457fe36eeab7e6'
                        key: {
                            document_key: '009c2eb61a2c4a3ba517b028ccc3f863'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0e0308db9f71471db561249e14f48d6f'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'employee_comment'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '10c85991c40f4663b5c3ec132e76af7e'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'leave_type'
                            value: 'other'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '10ccf40d92f448048fa15d099a92bf18'
                        key: {
                            document_key: '31bb046c8e934a909193519af09d0f42'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '12d5a534df1b48758663881743268dc6'
                        key: {
                            document_key: '0fa5e6e767a645aea281702d2e6f3cd0'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1547ca9e90954cadb0fc8515144dfbda'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'manager'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1760bc0be09442528b31a281c9b5f733'
                        key: {
                            document_key: '2c7da1a0113a4c5dbecc0b3408c135e7'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '18a99ee737f34a27bd9cb3e710bd86c6'
                        key: {
                            document_key: '009c2eb61a2c4a3ba517b028ccc3f863'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '18dbb30204094c9ba4111c937e0b9978'
                        key: {
                            document_key: 'a82ebb1e39bf49b9adb1735e1e2384c6'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1a39061dc03e42e8a60a94b2ae278029'
                        key: {
                            document_key: 'eb1e9d358ce249f88bef2176cb53674e'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1bd62631e9e643b4a561f90b09d81d45'
                        key: {
                            document_key: 'a82ebb1e39bf49b9adb1735e1e2384c6'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1d1f997a74334958a117aedd9d3f7464'
                        key: {
                            document_key: 'db6162a5836148e0a1aaeba3bf9aed8d'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '21887a1dfb1048c48bff0e493485e0f3'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'status'
                            value: 'approved'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '225ce2e4f6b1409e8fce21364a045561'
                        key: {
                            document_key: '009c2eb61a2c4a3ba517b028ccc3f863'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '26c6ae203ce247579bb07031ba3f8671'
                        key: {
                            document_key: '2c7da1a0113a4c5dbecc0b3408c135e7'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '27400aa8e63a4921bcd51feb53df5a8f'
                        key: {
                            document_key: 'db6162a5836148e0a1aaeba3bf9aed8d'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '27c0707c6d584032a37c09c2b69ee46a'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'employee'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2ae4b082cb094bf0bff31fa76b65908d'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '2b1e84c550f545c2aed1629f796fc361'
                        key: {
                            field: 'field_values'
                            id: '2c7da1a0113a4c5dbecc0b3408c135e7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2b35e0a02b9642259215b942eb9d83d3'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2c572e57aa954adab72b364c7869922f'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'number_of_days'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '2e9e9c2f696e452f8f91483e39ed1b9c'
                        key: {
                            field: 'record_id'
                            id: '0fa5e6e767a645aea281702d2e6f3cd0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2f47e41b0cc6495a8426c0517f4ef889'
                        key: {
                            document_key: 'a82ebb1e39bf49b9adb1735e1e2384c6'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '31ac9c4ac120422dbadae7deb6406fbb'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'status'
                            value: 'rejected'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '31c8e7e6517f43f9aafe755ce1516d85'
                        key: {
                            document_key: '7ca2008b2671409e8c40b809fb775fcf'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3500988cc377443daac6dcb2e62db035'
                        key: {
                            document_key: 'a82ebb1e39bf49b9adb1735e1e2384c6'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '36dc986f7fe6491d82e8d00d110bd801'
                        key: {
                            document_key: 'abdbe336bd06445a84120eef07acbc2f'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3bbb0c780aa04cb590186795ef14144c'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'leave_type'
                            value: 'sick_leave'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3be1a91b96044b9d928f08731ab26a78'
                        key: {
                            document_key: '8cba9fedeb354bd18f864f2c8d1e25ba'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '3d0f100f0229441588a55068c5d5ffbf'
                        key: {
                            field: 'field_values'
                            id: '61ef3474f5da406f86410db9639a0873'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '406879bdad794fa98775e50dfb19da14'
                        key: {
                            document_key: '009c2eb61a2c4a3ba517b028ccc3f863'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '461576c272874bc7b4c8f2553e97cd39'
                        key: {
                            sys_security_acl: '31d2dc8992714dcb96d084af0af2cedf'
                            sys_user_role: {
                                id: 'a9dce6339d024cf989b5f3f5ab43e47a'
                                key: {
                                    name: 'x_1371958_lt_app.employee'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '46b50588ccfe450288759c50d2a59684'
                        key: {
                            field: 'field_values'
                            id: '9b6f5943957047a8890246c3a7791582'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4733e67f602e40d484abcc68a31ee8d4'
                        key: {
                            document_key: '9b6f5943957047a8890246c3a7791582'
                            variable: '915990ab531000109e02ddeeff7b12f8'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '47be1e7bc028440b9f63676f5a2221a3'
                        key: {
                            document_key: '6fa94d56a30544cbbec53dfbf4c9e6a0'
                            variable: '586e2c4253e0220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4906833bc5034b43a803640296a9472c'
                        key: {
                            document_key: '9b6f5943957047a8890246c3a7791582'
                            variable: '78b8d86b531000109e02ddeeff7b12f3'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '49e5a299aad04c6d992e2680a9dd31be'
                        key: {
                            dashboard: 'fe3ca3c6713443bf8b20472959fd3fe6'
                            dashboard_tab: '6ffefdf280ed463db1985260cfb38146'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '4d143807f4e74b7faf70b5ea357f07dd'
                        key: {
                            role: {
                                id: 'e63b05b412ac4c8a8854a810a387351f'
                                key: {
                                    name: 'x_1371958_lt_app.admin'
                                }
                            }
                            contains: {
                                id: '04c030d08c0a496c85ac89d33331cf90'
                                key: {
                                    name: 'x_1371958_lt_app.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '4efa76bb3a284f75988ba85d87508ac2'
                        key: {
                            field: 'field_values'
                            id: 'b9bdeb65df50406eac5c8fb97cabf8a2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5332f5bf7d3a4f8b8acdf7928e8f86c3'
                        key: {
                            document_key: '0fa5e6e767a645aea281702d2e6f3cd0'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5a8fef96c04147cea7eecd59cc09d829'
                        key: {
                            document_key: '61ef3474f5da406f86410db9639a0873'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5ab5de32bead4a8bb778e3e39a9abfa7'
                        key: {
                            document_key: 'd9041166127646b494f18017dc424824'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5e73ad9be2f64f9798fb9db901855dc8'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'number_of_days'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6050b131ee1f494e9a1a26563cb8964f'
                        key: {
                            document_key: 'c8947c99afd340b7a027014b8540eb6a'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '60a64ab3b1114ce0b841c22559b1cdcd'
                        key: {
                            field: 'record_id'
                            id: '009c2eb61a2c4a3ba517b028ccc3f863'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '613c825f991641888aa2cbe7f078a945'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'manager_comment'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '61670b8fb8524e1f9d259b51042bfe30'
                        key: {
                            document_key: '61ef3474f5da406f86410db9639a0873'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '62957b051699436a8fda3db3d55f62f0'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'status'
                            value: 'pending'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '62fc7468a20243dbbe31eeb6c9389e4c'
                        key: {
                            document_key: '7872c750706c41ae8b6f5eb5b55aabe6'
                            variable: '586e2c4253e0220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '636d5cf6a32241ff9cda7d6990293870'
                        key: {
                            document_key: '2c7da1a0113a4c5dbecc0b3408c135e7'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '650ee113929c4c569d2fb271f3d19a42'
                        key: {
                            document_key: '7ca2008b2671409e8c40b809fb775fcf'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '655c50fef5e74da286415fb73989b26a'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'employee_comment'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '697e7cac14854a2aa9d2b35fb54fd1c3'
                        key: {
                            field: 'user'
                            id: '7872c750706c41ae8b6f5eb5b55aabe6'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '69d5d167007343e790b11eb0ab208095'
                        key: {
                            document_key: 'b9bdeb65df50406eac5c8fb97cabf8a2'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6cddd95168a04b2f9214d26d5b0776ad'
                        key: {
                            sys_security_acl: '820d4301a34f4e3590ba8d11c32b0fa4'
                            sys_user_role: {
                                id: 'e63b05b412ac4c8a8854a810a387351f'
                                key: {
                                    name: 'x_1371958_lt_app.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6e4fe08834054d78927f7e3e50ba1d8f'
                        key: {
                            sys_security_acl: 'f1494d0fdb444778998690391b48923f'
                            sys_user_role: {
                                id: 'a9dce6339d024cf989b5f3f5ab43e47a'
                                key: {
                                    name: 'x_1371958_lt_app.employee'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6f1d9dfd9d5440dabaa4bed5e1d495d4'
                        key: {
                            document_key: 'db6162a5836148e0a1aaeba3bf9aed8d'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '71b6acba65e9446c8a5f1e75fece9a00'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '730613dd44694bc9965d4906b4aa92e1'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'start_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '756824964613491c86cabeb0ce8299bb'
                        key: {
                            document_key: '2c7da1a0113a4c5dbecc0b3408c135e7'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '77302442b61f4ddf8f9ab259cc3697d7'
                        key: {
                            field: 'user'
                            id: '6fa94d56a30544cbbec53dfbf4c9e6a0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '79598d6162f444ee824551179d6dd4f4'
                        key: {
                            document_key: '61ef3474f5da406f86410db9639a0873'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7e3ff641c4714bb199110cdcc8b552a7'
                        key: {
                            document_key: 'c8947c99afd340b7a027014b8540eb6a'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '80a22da21e3747bfae6112f36afd5106'
                        key: {
                            document_key: 'ea4549c25ecd487983cebb9e253cf276'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '80d7de466e7d4a68831f167d8011d51d'
                        key: {
                            document_key: '0fa5e6e767a645aea281702d2e6f3cd0'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8399da9b6bd9469aa4b7bf9c7ed23ddc'
                        key: {
                            document_key: 'eb1e9d358ce249f88bef2176cb53674e'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '84c51d2e45e140ebbdb6196f7fd90ac3'
                        key: {
                            document_key: 'eb1e9d358ce249f88bef2176cb53674e'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '87809ab6ec1a4ad5947b08ead4e12153'
                        key: {
                            document_key: 'c8947c99afd340b7a027014b8540eb6a'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8892bff286154a20bf8b89c6e69a110e'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '89a492bdfdca444a89c832c077cff273'
                        key: {
                            document_key: '9b6f5943957047a8890246c3a7791582'
                            variable: 'b86c0427531000109e02ddeeff7b1227'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8c6d6288184b4caf9282b3302e6ac246'
                        key: {
                            document_key: '0fa5e6e767a645aea281702d2e6f3cd0'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8edfb692df77414f86631492ce1ddd68'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'leave_type'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9085ce008e474b468685e008c8dc36af'
                        key: {
                            document_key: '9b6f5943957047a8890246c3a7791582'
                            variable: '02fb0027531000109e02ddeeff7b120b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '90e097fabe034ae8a4da274cb5d77a9b'
                        key: {
                            document_key: 'c8947c99afd340b7a027014b8540eb6a'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '923a8479e2f24dabb9a0ef18afdec96c'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '93752d6bd8f244259a520ac7993ed4f6'
                        key: {
                            document_key: 'b9bdeb65df50406eac5c8fb97cabf8a2'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '937cbff1cbeb4dd2af2d7a819db4139c'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'leave_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '94038a1130e24d4f8d996e6b52cdb637'
                        key: {
                            field: 'field_values'
                            id: '8cba9fedeb354bd18f864f2c8d1e25ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '963bf69f803748a3aac32849e0a88399'
                        key: {
                            document_key: 'd9041166127646b494f18017dc424824'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '98e1a7413ce4495f9c584170591b8a35'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'employee'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '99f72601dffe4332b4031f063b94fe00'
                        key: {
                            document_key: 'a82ebb1e39bf49b9adb1735e1e2384c6'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9a04fe6c887944cc84cf9ae6e2473976'
                        key: {
                            document_key: 'abdbe336bd06445a84120eef07acbc2f'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9afbf1b9d6114c1ab8a7280290e3a5b7'
                        key: {
                            document_key: 'eb1e9d358ce249f88bef2176cb53674e'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9b4197a02dbb430b89ba96f39e1945f4'
                        key: {
                            document_key: '8cba9fedeb354bd18f864f2c8d1e25ba'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '9bd2da50c3804e8c8a83a1dbe1f5b184'
                        key: {
                            field: 'record_id'
                            id: 'ea4549c25ecd487983cebb9e253cf276'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9e1bef3dee8e43b59504ef414cd64b15'
                        key: {
                            document_key: '0fa5e6e767a645aea281702d2e6f3cd0'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9efbd2567e674b7abb261b45fdf07149'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'leave_type'
                            value: 'time_off'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9fef2a04a6dd4f67afefda3844e92556'
                        key: {
                            document_key: '31bb046c8e934a909193519af09d0f42'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9fff799510d24e92a57cea36adab837a'
                        key: {
                            document_key: 'ea4549c25ecd487983cebb9e253cf276'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a12afa9368e348fb8bb6b47972532aee'
                        key: {
                            document_key: 'd9041166127646b494f18017dc424824'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a1f54a1b2dab4cfa9c8d359eefc351a8'
                        key: {
                            document_key: 'b9bdeb65df50406eac5c8fb97cabf8a2'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'a58d3ab52dc245fab7893432324a6717'
                        key: {
                            field: 'record_id'
                            id: 'db6162a5836148e0a1aaeba3bf9aed8d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a6bdf4ce60964b7c9d0e57a91e0e4d07'
                        key: {
                            document_key: '7ca2008b2671409e8c40b809fb775fcf'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a7b2a3cf6d394c73820621429ce3c188'
                        key: {
                            document_key: 'c8947c99afd340b7a027014b8540eb6a'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'a9dce6339d024cf989b5f3f5ab43e47a'
                        key: {
                            name: 'x_1371958_lt_app.employee'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'aa43f91e539d4ab3a41b1b43542c3bde'
                        key: {
                            document_key: '2c7da1a0113a4c5dbecc0b3408c135e7'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'aba728d4460e458cb6116f8dad91fe3f'
                        key: {
                            sys_security_acl: '3a9e7932cc334dc2babb4486b5d8acf3'
                            sys_user_role: {
                                id: 'a9dce6339d024cf989b5f3f5ab43e47a'
                                key: {
                                    name: 'x_1371958_lt_app.employee'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b3a6d7261ee64ff8a88b09e598f6df79'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'leave_type'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'b73c0e9b3fa0433397476f1e4066644e'
                        key: {
                            role: {
                                id: 'd92e5423cb804cce9a11336944a2fbc8'
                                key: {
                                    name: 'x_1371958_lt_app.ws_user'
                                }
                            }
                            contains: {
                                id: 'fe6c7625904d4a179788c691b217569f'
                                key: {
                                    name: 'canvas_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b96118d6f1194bd5aa209e6498785540'
                        key: {
                            document_key: '2c7da1a0113a4c5dbecc0b3408c135e7'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bc46b9c7d8bf43a69ceaf85cd3a17a46'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'manager'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bd975fe326474738911bdfb2ba6188da'
                        key: {
                            document_key: '009c2eb61a2c4a3ba517b028ccc3f863'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bee3e7b4ab3c4a59b8b9f9f37b970625'
                        key: {
                            document_key: '7ca2008b2671409e8c40b809fb775fcf'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bf092390454d47989c4c815c9f00c177'
                        key: {
                            sys_security_acl: '83935bd954e14e34a48a997d2ac5bfd0'
                            sys_user_role: {
                                id: 'd92e5423cb804cce9a11336944a2fbc8'
                                key: {
                                    name: 'x_1371958_lt_app.ws_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bfb566bd6d3d4ac9bd2fb66275a07774'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'leave_type'
                            value: 'paid_leave'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c1d20bcb6181453a8926d0f6456f9531'
                        key: {
                            document_key: 'db6162a5836148e0a1aaeba3bf9aed8d'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c20945de68a3430a8fcbe4dd9dbb326d'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'manager_comment'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c2ce5f8c1d2541a893ffa9ed6a052775'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'start_date'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'c62bee4e0af544f6b851e1deb34f39e0'
                        key: {
                            field: 'field_values'
                            id: 'abdbe336bd06445a84120eef07acbc2f'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cdf4098b81644606bab4004e744a658d'
                        key: {
                            document_key: 'ea4549c25ecd487983cebb9e253cf276'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ce8f6c3a04fc4c8ba463cd3f38b8a99e'
                        key: {
                            document_key: 'abdbe336bd06445a84120eef07acbc2f'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd17742a2e4dc4b1cb67d9e0c0840ecf8'
                        key: {
                            document_key: 'd9041166127646b494f18017dc424824'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd19d12011b154c87ab409302ac247049'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'end_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd1ffbe5e81654752b529e008b82dd0bb'
                        key: {
                            document_key: 'c8947c99afd340b7a027014b8540eb6a'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'd4c1c847b42a43ddbd97b0aeb9bba3db'
                        key: {
                            category: 'x_1371958_lt_app_conge'
                            prefix: 'LVR'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd4d9848acd8949f2bbb2219df423157b'
                        key: {
                            document_key: 'ea4549c25ecd487983cebb9e253cf276'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd7c650ff453f4a80a6a7a60e15bfbe3d'
                        key: {
                            document_key: '31bb046c8e934a909193519af09d0f42'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'd865e5724a88469e80cc01b5614d5246'
                        key: {
                            role: {
                                id: '04c030d08c0a496c85ac89d33331cf90'
                                key: {
                                    name: 'x_1371958_lt_app.manager'
                                }
                            }
                            contains: {
                                id: 'a9dce6339d024cf989b5f3f5ab43e47a'
                                key: {
                                    name: 'x_1371958_lt_app.employee'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'd92e5423cb804cce9a11336944a2fbc8'
                        key: {
                            name: 'x_1371958_lt_app.ws_user'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd96d38440a6b45358019012cc8a40418'
                        key: {
                            document_key: 'abdbe336bd06445a84120eef07acbc2f'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dad6509168fc46b7bdfaa815431ca8f4'
                        key: {
                            document_key: '31bb046c8e934a909193519af09d0f42'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'db1101119a734bafae2078cd511d7bad'
                        key: {
                            document_key: '61ef3474f5da406f86410db9639a0873'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'db7d6633b4694c5882543c4e4e0ea9fe'
                        key: {
                            document_key: '7ca2008b2671409e8c40b809fb775fcf'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dd49510c2ca94647ab0ebb85b4acf852'
                        key: {
                            document_key: 'a82ebb1e39bf49b9adb1735e1e2384c6'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dde36e571f93463293304ee4537ca7d1'
                        key: {
                            document_key: 'db6162a5836148e0a1aaeba3bf9aed8d'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'deb88882ce3041b7a5235efa5f4e8bdb'
                        key: {
                            document_key: 'c8947c99afd340b7a027014b8540eb6a'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e0cce51968d34afeb96c8324dad3330e'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e2939ca6a6fe4673af15aee65c8f1550'
                        key: {
                            document_key: '8cba9fedeb354bd18f864f2c8d1e25ba'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e4062421187b48a182043ac6c5e6f4f9'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'e63b05b412ac4c8a8854a810a387351f'
                        key: {
                            name: 'x_1371958_lt_app.admin'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e80470cca36149f19e08fce2b191d3c7'
                        key: {
                            document_key: 'a82ebb1e39bf49b9adb1735e1e2384c6'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e898ed597ac040b1972ed89b328d242a'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'end_date'
                        }
                    },
                    {
                        table: 'par_dashboard_visibility'
                        id: 'eef8a399bb6e45f6b9ce397f25478228'
                        key: {
                            dashboard: 'fe3ca3c6713443bf8b20472959fd3fe6'
                            experience: '03209577657848d8bc8207c527c740c3'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'ef7a5fe5ea5648b0a5a4788a4a727a10'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f1b28e5b492c4e9ba804c1254b136e29'
                        key: {
                            document_key: '31bb046c8e934a909193519af09d0f42'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f2cd7757226e4254ae1d5a6d05d4f900'
                        key: {
                            document_key: '31bb046c8e934a909193519af09d0f42'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f32721bf58084917beafcdf8f7899afc'
                        key: {
                            document_key: '31bb046c8e934a909193519af09d0f42'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f6236066b7d745928f5a9e786f265287'
                        key: {
                            document_key: '8cba9fedeb354bd18f864f2c8d1e25ba'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f651c82af464480da963b8c3bfcd5678'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'status'
                            value: 'canceled'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f7d8954765464630af8fe13299c79476'
                        key: {
                            document_key: '2c7da1a0113a4c5dbecc0b3408c135e7'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f9b639cf10074e9990c8eb6c7f648f9f'
                        key: {
                            document_key: '7ca2008b2671409e8c40b809fb775fcf'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fc1b59e9883b4941b4cf2d28904476b9'
                        key: {
                            name: 'x_1371958_lt_app_conge'
                            element: 'status'
                            value: 'draft'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fdf996abd6e84a7b9f0250ded13c788a'
                        key: {
                            document_key: 'eb1e9d358ce249f88bef2176cb53674e'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ff7c559b6b2049bdae83fe0eea811796'
                        key: {
                            document_key: 'd9041166127646b494f18017dc424824'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ff999f6205514f5990ea08eef9cbf7bb'
                        key: {
                            document_key: 'b9bdeb65df50406eac5c8fb97cabf8a2'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                ]
            }
        }
    }
}
