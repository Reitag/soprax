import { useQuery } from '@tanstack/react-query';
import type { FC } from 'react';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { fetchComments } from '@/services/requests/comments';
import { type Props } from './types';
import styles from './index.module.scss';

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
