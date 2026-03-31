import NavbarClient from '../../components/layout/Navbar';

export default function WaitlistLayout({ children }) {
  return (
    <>
      <NavbarClient />
      {children}
    </>
  );
}
