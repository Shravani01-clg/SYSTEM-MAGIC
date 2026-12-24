import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { About } from './pages/About';
import { Blog } from './pages/Blog';
import { BlogArticle } from './pages/BlogArticle';
import { Capabilities } from './pages/Capabilities';
import { Catalogue } from './pages/Catalogue';
import { Clients } from './pages/Clients';
import { Contact } from './pages/Contact';
import { Faq } from './pages/Faq';
import { Gallery } from './pages/Gallery';
import { Home } from './pages/Home';
import { LegalPage } from './pages/LegalPage';
import { NotFound } from './pages/NotFound';
import { ProductDetail } from './pages/ProductDetail';
import { QuoteBag } from './pages/QuoteBag';
import { RequestQuote } from './pages/RequestQuote';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/catalogue/:slug" element={<ProductDetail />} />
        <Route path="/quote-bag" element={<QuoteBag />} />
        <Route path="/quote" element={<RequestQuote />} />
        <Route path="/capabilities" element={<Capabilities />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogArticle />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<LegalPage kind="privacy" />} />
        <Route path="/terms" element={<LegalPage kind="terms" />} />
        <Route path="/shipping" element={<LegalPage kind="shipping" />} />
        <Route path="/cancellation-refund" element={<LegalPage kind="refund" />} />
        <Route path="/shop" element={<Catalogue />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
