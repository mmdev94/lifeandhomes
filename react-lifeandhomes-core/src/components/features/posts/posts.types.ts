import type {
  PostsList200,
  Post,
  PostsCreateMutationRequest,
  PostsUpdateMutationRequest,
} from "@/gen";

// Form payload types
type PostCreatePayload = PostsCreateMutationRequest;
type PostUpdatePayload = PostsUpdateMutationRequest;

// Form types
interface PostsFormProps<T extends PostCreatePayload | PostUpdatePayload> {
  formId?: string;
  onSubmit?: (data: T) => void;
  defaultValues?: T;
  isLoading?: boolean;
  withModal?: boolean;
}

// Table types
interface PostsTableProps {
  data: PostsList200;
  onView?: (post: Post) => void;
  onEdit?: (post: Post) => void;
  onDelete?: (post: Post) => void;
}

export type {
  PostsTableProps,
  PostsFormProps,
  PostCreatePayload,
  PostUpdatePayload,
};
