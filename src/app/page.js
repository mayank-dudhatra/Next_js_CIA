'use client';

import Link from 'next/link';
import { Button } from '@mui/material';

export default function HomePage() {
  return (
    <div>
      <h1>Welcome to the Next.js MUI Demo</h1>

      <Button component={Link} href="/mui/drawer" variant="contained">/mui/drawer</Button>
      <Button component={Link} href="/mui/button" variant="contained">/mui/button</Button>
      <Button component={Link} href="/mui/card" variant="contained">/mui/card</Button>
      <Button component={Link} href="/mui/dialog" variant="contained">/mui/dialog</Button>
      <Button component={Link} href="/mui/typography" variant="contained">/mui/typography</Button>
      <Button component={Link} href="/mui/navigation/appbar" variant="contained">/mui/navigation/appbar</Button>
      <Button component={Link} href="/mui/navigation/tabs" variant="contained">/mui/navigation/tabs</Button>
      <Button component={Link} href="/profile/yourname" variant="contained">/profile/[username]</Button>
      <Button component={Link} href="/blog/123" variant="contained">/blog/[id]</Button>
      <Button component={Link} href="/api/post" variant="contained">/api/post</Button>
      <Button component={Link} href="/api/post/1" variant="contained">/api/post/[id]</Button>
      


    </div>
  );
}
