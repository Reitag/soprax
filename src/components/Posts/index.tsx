import { useEffect, useState } from 'react';
import type { FC } from 'react';
import Button from '@mui/material/Button';
import ErrorIcon from '@mui/icons-material/Error';
import { apiFetchData } from '@/services/api';
import { API_ENDPOINTS } from '@/services/api/config';
import Spinner from '@/ui-kit/Spinner';
import PostModal from './PostModal';
import PreviewPost from './PreviewPost';
import { type Post as PostType } from '@/services/api/types';
import styles from './index.module.scss';

const Posts: FC = () => {
  const [postsData, setPostData] = useState<PostType[] | null>(null);
  const [isModalOpen, setIsModalWindow] = useState(false);
  const [isFetchLoading, setFetchLoading] = useState(true);

  useEffect(() => {
    apiFetchData<{ posts: PostType[] }>(API_ENDPOINTS.posts, { posts: [] })
      .then((data) => {
        setPostData(data.posts);
      })
      .catch(() => {
        setPostData(null);
      })
      .finally(() => {
        setFetchLoading(false);
      });
  }, []);

  const handleCreatePost = async (formData: { title: string; body: string }) => {
    const newPost = await apiFetchData<PostType>(`${API_ENDPOINTS.posts}/add`, null, 'POST', {
      title: formData.title,
      body: formData.body,
      userId: 5,
    });

    if (newPost) {
      setPostData((prev) => (prev ? [newPost, ...prev] : [newPost]));
      setIsModalWindow(false);
    }
  };

  if (isFetchLoading) {
    return <Spinner />;
  }

  if (postsData === null) {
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
        modalHeader="Create new post"
        confirmText="Create"
        cancelText="Cancel"
        onSubmit={handleCreatePost}
        onClose={() => setIsModalWindow(false)}
      />

      {postsData.length === 0 ? (
        <span>No data</span>
      ) : (
        postsData.map((post) => <PreviewPost key={post.id} post={post} />)
      )}
    </div>
  );
};

export default Posts;
