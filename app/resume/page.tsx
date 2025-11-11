import { redirect } from 'next/navigation';

export const metadata = { title: 'Resume' };

export default function ResumePage() {
  // Redirect to the actual PDF in public
  redirect('/Samuil-Tsegaye-Resume.pdf');
}


