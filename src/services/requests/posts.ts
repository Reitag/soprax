import { type Post } from '@/services/api/types';
import { API_ENDPOINTS } from '@/services/api/config';

export const fetchPosts = async (): Promise<Post[]> => {
  const response = await fetch(API_ENDPOINTS.posts);
  if (!response.ok) throw new Error('Failed to load posts');

  const data: { posts: Post[] } = await response.json();
  return data.posts;
};

export const fetchPostById = async (postId: string): Promise<Post> => {
  const response = await fetch(`${API_ENDPOINTS.posts}/${postId}`);
  if (!response.ok) throw new Error('Failed to load post');

  return response.json();
};

export const createPost = async (formData: { title: string; body: string }): Promise<Post> => {
  const response = await fetch(`${API_ENDPOINTS.posts}/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: formData.title, body: formData.body, userId: 5 }),
  });
  if (!response.ok) throw new Error('Failed to create post');

  return response.json();
};

export const editPost = async (
  postId: number,
  formData: { title: string; body: string }
): Promise<Post> => {
  const response = await fetch(`${API_ENDPOINTS.posts}/${postId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: formData.title, body: formData.body }),
  });
  if (!response.ok) throw new Error('Failed to edit post');

  return response.json();
};

export const deletePostById = async (postId: number): Promise<Post> => {
  const response = await fetch(`${API_ENDPOINTS.posts}/${postId}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete post');

  return response.json();
};
