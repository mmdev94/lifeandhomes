import { roleEnumEnum } from "@/gen/types/RoleEnum";

const user = {
  uuid: "TmNxZaiQ",
  email: "jolvera@bytewise.build",
  role: roleEnumEnum.agent_subscriber,
  is_active: true,
  is_staff: true,
  permissions: {
    can_create_listings: true,
    can_view_listings: true,
    can_edit_own_listings: true,
    can_delete_own_listings: true,
    can_create_properties: true,
    can_edit_properties: true,
    can_delete_properties: true,
    can_create_offices: true,
    can_edit_offices: true,
    can_delete_offices: true,
    can_view_brokers: true,
    can_view_offices: true,
    can_edit_own_offices: true,
    can_delete_own_offices: true,
  },
};

export { user };
