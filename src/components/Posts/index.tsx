import { useState } from 'react';
import type { FC } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Button from '@mui/material/Button';
import ErrorIcon from '@mui/icons-material/Error';
import { createPost, fetchPosts } from '@/services/requests/posts';
import Spinner from '@/ui-kit/Spinner';
import PostModal from './PostModal';
import PreviewPost from './PreviewPost';
import { type Post as PostType } from '@/services/api/types';
import styles from './index.module.scss';

const Posts: FC = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalWindow] = useState(false);

  const {
    data: postsData,
    isLoading: isLoadingFirstTime,
    isError: isPostsFetchFailed,
  } = useQuery({
    queryKey: ['postsData'],
    queryFn: fetchPosts,
    staleTime: Infinity,
  });

  const { mutate: addPost, isPending: isCreatingPost } = useMutation({
    mutationFn: createPost,
    onSuccess: (newPost) => {
      queryClient.setQueryData<PostType[]>(['postsData'], (oldPosts) => {
        return oldPosts ? [newPost, ...oldPosts] : [newPost];
      });

      setIsModalWindow(false);
    },
    onError: (error) => {
      console.error('Error', error.message);
    },
  });

  const handleCreatePost = (newPost: { title: string; body: string }) => {
    addPost(newPost);
  };

  if (isLoadingFirstTime) {
    return <Spinner />;
  }

  if (isPostsFetchFailed) {
    return (
      <div className={styles.error}>
        <span>Failed to load posts</span>
        <div>
          <ErrorIcon fontSize="large" />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Button className={styles.button} variant="contained" onClick={() => setIsModalWindow(true)}>
        Add new post
      </Button>

      <PostModal
        isOpen={isModalOpen}
        isSubmitting={isCreatingPost}
        modalHeader="Create new post"
        confirmText="Create"
        cancelText="Cancel"
        onSubmit={handleCreatePost}
        onClose={() => setIsModalWindow(false)}
      />

      {postsData?.length === 0 ? (
        <span>No data</span>
      ) : (
        postsData?.map((post) => <PreviewPost key={post.id} post={post} />)
      )}
    </div>
  );
};

export default Posts;
