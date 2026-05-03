import type { PostsTableProps } from "@/components/features/posts/posts.types.ts";
import type { FC } from "react";
import { EllipsisHorizontalIcon } from "@heroicons/react/16/solid";
import {
  Dropdown,
  DropdownMenu,
  DropdownButton,
  DropdownItem,
} from "@/components/ui/dropdown.tsx";

import { Badge } from "@/components/ui/badge.tsx";
import {
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableCell,
  TableBody,
} from "../../ui/table.tsx";

const PostsTable: FC<PostsTableProps> = ({
  data,
  onView,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="mt-6 ring-1 ring-zinc-950/10 dark:ring-white/10 px-3 sm:mx-0 sm:rounded-lg">
      <Table className="[--gutter:--spacing(6)] sm:[--gutter:--spacing(8)]">
        <TableHead>
          <TableRow>
            <TableHeader>Title</TableHeader>
            <TableHeader>Status</TableHeader>
            <TableHeader className="relative w-0">
              <span className="sr-only">Actions</span>
            </TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((post) => (
            <TableRow key={post.id}>
              <TableCell>
                <div className="flex items-center gap-4">
                  <div>
                    <div className="font-medium">{post.title ?? ""}</div>
                    <div className="text-zinc-500">{post.user}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge color="lime">Updated</Badge>
              </TableCell>
              <TableCell>
                <div className="-mx-3 -my-1.5 sm:-mx-2.5">
                  <Dropdown>
                    <DropdownButton plain aria-label="More options">
                      <EllipsisHorizontalIcon />
                    </DropdownButton>
                    <DropdownMenu anchor="bottom end">
                      <DropdownItem
                        href="#"
                        onClick={() => {
                          onView?.(post);
                        }}
                      >
                        View
                      </DropdownItem>
                      <DropdownItem
                        onClick={() => {
                          onEdit?.(post);
                        }}
                      >
                        Edit
                      </DropdownItem>
                      <DropdownItem
                        onClick={() => {
                          onDelete?.(post);
                        }}
                      >
                        Delete
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export { PostsTable };
