import { useQuery } from '@tanstack/react-query';
import type { FC } from 'react';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { API_ENDPOINTS } from '@/services/api/config';
import { type Props, type Comment } from './types';
import styles from './index.module.scss';

const fetchComments = async (id: number): Promise<Comment[]> => {
  const response = await fetch(`${API_ENDPOINTS.comments}${id}`);
  if (!response.ok) throw new Error('Failed to load comments');

  const data: { comments: Comment[] } = await response.json();
  return data.comments;
};

const PostComments: FC<Props> = ({ id }) => {
  const {
    data: comments,
    isPending,
    isError,
  } = useQuery({
    queryKey: ['postsData', id],
    queryFn: () => fetchComments(id),
  });

  if (isPending) {
    return <div className={styles.text}>Loading comments</div>;
  }

  if (isError) {
    return <div className={styles.text}>Failed to load comments</div>;
  }

  if (comments.length === 0) {
    return null;
  }

  return (
    <div className={styles.list}>
      {comments.map((comment) => (
        <div className={styles.item} key={comment.id}>
          <div className={styles.header}>
            <span className={styles.fullName}>{comment.user.fullName}</span>
            <span className={styles.username}>@{comment.user.username}</span>
          </div>
          <div className={styles.text}>{comment.body}</div>
          <div className={styles.footer}>
            <FavoriteIcon fontSize="inherit" />
            <span>{comment.likes}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PostComments;
