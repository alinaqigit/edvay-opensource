import Navbar from './Navbar';
import Footer from './Footer';

function Layout({ children }) {
    return (
        <div className="min-h-screen">
            <Navbar />
            <main className="">
                {children}
            </main>
            <Footer />
        </div>
    );
}

export default Layout;