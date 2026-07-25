import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const LegalPage = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="min-h-screen bg-background">
    <div className="container mx-auto max-w-3xl px-4 py-20">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" /> Back to home
      </Link>
      <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 animate-fade-in">{title}</h1>
      <div className="prose prose-neutral max-w-none text-muted-foreground space-y-4 animate-fade-in">
        {children}
      </div>
    </div>
  </div>
);

export const Privacy = () => (
  <LegalPage title="Privacy Policy">
    <p>At Qadeeri Electronics, we respect your privacy. This page explains what limited information we collect when you visit our website or contact us, and how we use it.</p>
    <h2 className="font-serif text-2xl text-foreground pt-4">Information We Collect</h2>
    <p>We only collect information you voluntarily share with us — such as your name, phone number, or message — when you contact us for a product inquiry or service.</p>
    <h2 className="font-serif text-2xl text-foreground pt-4">How We Use It</h2>
    <p>Your information is used solely to respond to your inquiries and provide better service. We never sell or share your data with third parties.</p>
    <h2 className="font-serif text-2xl text-foreground pt-4">Contact</h2>
    <p>For any questions about this policy, please reach us at 0345-2733796 or visit our store on Main Malir Tanki Road, Karachi.</p>
  </LegalPage>
);

export const Terms = () => (
  <LegalPage title="Terms & Conditions">
    <p>By using our website or purchasing from Qadeeri Electronics, you agree to the following terms.</p>
    <h2 className="font-serif text-2xl text-foreground pt-4">Products & Pricing</h2>
    <p>All product availability, specifications, and pricing are subject to change without notice. Please confirm details in-store or by phone before visiting.</p>
    <h2 className="font-serif text-2xl text-foreground pt-4">Warranty</h2>
    <p>Warranty coverage is provided by the respective product manufacturers. We assist customers with warranty claims wherever possible.</p>
    <h2 className="font-serif text-2xl text-foreground pt-4">Returns</h2>
    <p>Returns and exchanges are handled on a case-by-case basis, in accordance with manufacturer policies and applicable local regulations.</p>
    <h2 className="font-serif text-2xl text-foreground pt-4">Contact</h2>
    <p>For any queries, contact us at 0345-2733796 or visit our shop in Karachi.</p>
  </LegalPage>
);
