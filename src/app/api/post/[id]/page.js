'use client';

import { useEffect, useState } from 'react';

export default function PostDetail({ params }) {
  const { id } = params;
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => res.json())
      .then(data => setPost(data));
  }, [id]);



  return (
    <div key={post.id} style={{ marginBottom: '20px' }}>
     
            <h1>{post.title}</h1>
            <p>{post.body}</p>
          
    </div>
  );
}
