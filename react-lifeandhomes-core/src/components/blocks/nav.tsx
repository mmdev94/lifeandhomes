import type { HTMLAttributes } from "react";
import type { FC } from "react";

import {
  ArrowRightStartOnRectangleIcon,
  Cog8ToothIcon,
  LightBulbIcon,
  ShieldCheckIcon,
  UserIcon,
} from "@heroicons/react/16/solid";
import {
  BellIcon,
  PlusIcon,
} from "@heroicons/react/20/solid";

import { Avatar } from "../ui/avatar.tsx";
import {
  Dropdown,
  DropdownButton,
  DropdownDivider,
  DropdownItem,
  DropdownLabel,
  DropdownMenu,
} from "../ui/dropdown.tsx";
import {
  Navbar,
  NavbarItem,
  NavbarSection,
  NavbarSpacer,
} from "../ui/navbar.tsx";
import { DarkModeToggle } from "./dark-mode-toggle.tsx";
import { Search } from "../features/search/search.tsx";

interface NavProps extends HTMLAttributes<HTMLDivElement> {
  placeholder?: string;
}

const Nav: FC<NavProps> = (props) => {
  return (
    <Navbar {...props}>
      <NavbarSpacer />
      <NavbarSection>
        <NavbarItem to="/app" aria-label="Add">
          <PlusIcon />
        </NavbarItem>
        <NavbarItem aria-label="Search">
          <Search />
        </NavbarItem>

        <NavbarItem to="/app" aria-label="Inbox">
          <BellIcon />
        </NavbarItem>
        <Dropdown>
          <DropdownButton as={NavbarItem}>
            <Avatar initials={"JO"} square />
          </DropdownButton>
          <DropdownMenu className="min-w-64" anchor="bottom end">
            <DropdownItem to="/app">
              <UserIcon />
              <DropdownLabel>My profile</DropdownLabel>
            </DropdownItem>
            <DropdownItem to="/app/settings/">
              <Cog8ToothIcon />
              <DropdownLabel>Settings</DropdownLabel>
            </DropdownItem>
            <DropdownDivider />
            <DarkModeToggle />
            <DropdownDivider />
            <DropdownItem to="/app">
              <ShieldCheckIcon />
              <DropdownLabel>Privacy policy</DropdownLabel>
            </DropdownItem>
            <DropdownItem to="/app">
              <LightBulbIcon />
              <DropdownLabel>Share feedback</DropdownLabel>
            </DropdownItem>
            <DropdownDivider />
            <DropdownItem to="/logout" preload={false}>
              <ArrowRightStartOnRectangleIcon />
              <DropdownLabel>Sign out</DropdownLabel>
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </NavbarSection>
    </Navbar>
  );
};

export { Nav };
