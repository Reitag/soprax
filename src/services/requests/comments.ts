import { type Comment } from '@/components/Posts/PostComments/types';
import { API_ENDPOINTS } from '../api/config';

export const fetchComments = async (id: number): Promise<Comment[]> => {
  const response = await fetch(`${API_ENDPOINTS.comments}${id}`);
  if (!response.ok) throw new Error('Failed to load comments');

  const data: { comments: Comment[] } = await response.json();
  return data.comments;
};
