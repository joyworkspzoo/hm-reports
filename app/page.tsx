// app/page.tsx
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import { redirect } from 'next/navigation';

export default async function HomePage() {
  // czekamy na cookies()
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value || '';

  try {
    jwt.verify(token, process.env.JWT_SECRET!);
  } catch {
    // nie ma tokena lub jest nieważny → przekieruj na /login
    redirect('/login');
  }

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      fontSize: '2rem'
    }}>
      witamy
    </div>
  );
}
