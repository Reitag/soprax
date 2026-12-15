import { useParams } from 'react-router-dom';
import { type FC } from 'react';
import { useQuery } from '@tanstack/react-query';
import Post from '@/components/Posts/Post';
import { fetchPostById } from '@/services/requests/posts';
import Spinner from '@/ui-kit/Spinner';

const SinglePostsPage: FC = () => {
  const { postId } = useParams();

  const { data: postData, isLoading } = useQuery({
    queryKey: ['post', postId],
    queryFn: () => {
      if (postId) return fetchPostById(postId);
    },
    enabled: !!postId,
  });

  if (isLoading) {
    return <Spinner />;
  }

  if (!postData) {
    return <div>No data</div>;
  }

  return <Post post={postData} />;
};

export default SinglePostsPage;
