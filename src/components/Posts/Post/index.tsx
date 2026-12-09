import EditIcon from '@mui/icons-material/Edit';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';
import ThumbDownOutlinedIcon from '@mui/icons-material/ThumbDownOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';
import { useState, type FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { type Post as PostType } from '@/services/api/types';
import { deletePostById, editPost } from '@/services/requests/posts';
import PostComments from '../PostComments';
import PostModal from '../PostModal';
import { type Props } from './types';
import styles from './index.module.scss';

const Post: FC<Props> = ({ post }) => {
  const queryClient = useQueryClient();

  const [isModalOpen, setIsModalWindow] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const navigate = useNavigate();

  const { mutate: updatePost, isPending: isEditingPost } = useMutation({
    mutationFn: (data: { title: string; body: string }) => editPost(post.id, data),
    onSuccess: (editedPost) => {
      queryClient.setQueryData<PostType>(['post', String(post.id)], (oldPost) =>
        oldPost ? { ...oldPost, ...editedPost } : editedPost
      );

      setIsModalWindow(false);
    },
    onError: (error) => {
      console.error('Error', error.message);
    },
  });

  const { mutate: deletePost } = useMutation({
    mutationFn: () => deletePostById(post.id),
    onSuccess: () => {
      queryClient.setQueryData<PostType[]>(['postsData'], (oldPosts) =>
        oldPosts ? oldPosts.filter((item) => item.id !== post.id) : oldPosts
      );
      queryClient.removeQueries({ queryKey: ['post', String(post.id)] });

      setIsConfirmOpen(false);
      setIsModalWindow(false);
      navigate('/posts');
    },
    onError: (error) => {
      console.error('Error', error.message);
    },
  });

  const handleEditPost = (editedPost: { title: string; body: string }): void => {
    updatePost(editedPost);
  };

  const handleDeletePost = (): void => {
    setIsConfirmOpen(true);
  };

  const handleConfirmDeletePost = (): void => {
    deletePost();
  };

  return (
    <div className={styles.container}>
      <div className={styles.item}>
        <div className={styles.header}>
          <h2 className={styles.title}>{post.title}</h2>
          <button className={styles.button} onClick={() => setIsModalWindow(true)}>
            <EditIcon fontSize="small" />
            <span>Edit</span>
          </button>
        </div>
        <p className={styles.content}>{post.body}</p>
        <div className={styles.footer}>
          <div className={styles.reaction}>
            <ThumbUpOutlinedIcon fontSize="small" />
            <span>{post.reactions?.likes}</span>
          </div>

          <div className={styles.reaction}>
            <ThumbDownOutlinedIcon fontSize="small" />
            <span>{post.reactions?.dislikes}</span>
          </div>

          <div className={styles.views}>
            <VisibilityOutlinedIcon fontSize="small" />
            <span>{post.views}</span>
          </div>
        </div>
        <PostComments key={post.id} id={post.id} />
      </div>
      <PostModal
        isOpen={isModalOpen}
        isSubmitting={isEditingPost}
        modalHeader="Edit post"
        title={post.title}
        body={post.body}
        confirmText="Edit"
        cancelText="Cancel"
        onSubmit={handleEditPost}
        onClose={() => setIsModalWindow(false)}
      >
        <Button color="error" onClick={handleDeletePost}>
          Delete
        </Button>
      </PostModal>
      <Dialog open={isConfirmOpen} onClose={() => setIsConfirmOpen(false)}>
        <DialogTitle>Delete post?</DialogTitle>
        <DialogContent>
          <DialogContentText>Are you sure you want to delete this post?</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsConfirmOpen(false)}>Cancel</Button>
          <Button onClick={handleConfirmDeletePost} color="error" variant="contained">
            Yes, delete it!
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default Post;
