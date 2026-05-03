import { postsListQueryOptions, usePostsCreate } from "@/gen";
import { useSuspenseQuery } from "@tanstack/react-query";
import { getRouteApi } from "@tanstack/react-router";

import { Breadcrumbs } from "@/components/blocks/breadcrumbs/breadcrumbs.tsx";
import { Modal } from "@/components/blocks/modal/modal.tsx";
import { useModalUtils } from "@/components/blocks/modal/modal.utils.ts";
import { Stat } from "@/components/blocks/stat.tsx";
import { PostsForm } from "@/components/features/posts/posts.form.tsx";
import { PostsTable } from "@/components/features/posts/posts.table.tsx";
import type { PostCreatePayload } from "@/components/features/posts/posts.types.ts";

const routeApi = getRouteApi("/app/");

const AppPage = () => {
  const { data: posts } = useSuspenseQuery(postsListQueryOptions());
  const { queryClient } = routeApi.useRouteContext();

  /**
   * Create a new Post
   *
   * POST /posts
   */

  // mutation hook
  const createPost = usePostsCreate();

  // modal state
  const {
    isOpen: isAddModalOpen,
    // openModal: openAddModal,
    closeModal: closeAddModal,
    modalFormId: addModalFormId,
    setIsOpen: setIsAddPostModalOpen,
  } = useModalUtils("add-post-modal");

  // form callbacks
  const handleCreatePost = async (post: PostCreatePayload) => {
    try {
      await createPost.mutateAsync({ data: post });
      closeAddModal();
    } catch (error) {
      console.error("Failed to create post:", error);
    } finally {
      // refetch the posts list after creating a new post
      queryClient.invalidateQueries(postsListQueryOptions());
    }
  };

  return (
    <>
      <Modal
        formId={addModalFormId}
        title="Create Post"
        description={"Create a new post"}
        isOpen={isAddModalOpen}
        setIsOpen={setIsAddPostModalOpen}
        onClose={closeAddModal}
      >
        <PostsForm
          formId={addModalFormId}
          onSubmit={handleCreatePost}
          withModal
        />
      </Modal>
      <div>
        <Breadcrumbs
          pages={[{ name: "Dashboard", href: "/app", current: true }]}
        />
      </div>
      <div className={"mt-8 grid gap-8 sm:grid-cols-6"}>
        <Stat
          title={"Days listed"}
          value={"18"}
          description={"vs. Last 7 days"}
        />
        <Stat
          title={"Total Views"}
          value={"1,245"}
          change={"+23"}
          description={"vs. Last 7 days"}
        />
        <Stat
          title={"Saves"}
          value={"45"}
          change={"+23"}
          description={"This week"}
        />
        <Stat
          title={"Showings"}
          value={"1,245"}
          change={"+23"}
          description={"vs. Last 7 days"}
        />
        <Stat
          title={"Price/Sqft"}
          value={"1,245"}
          change={"+23"}
          description={"vs. Last 7 days"}
        />
      </div>
      <div>
        <PostsTable data={posts} />
      </div>
    </>
  );
};

export { AppPage };
