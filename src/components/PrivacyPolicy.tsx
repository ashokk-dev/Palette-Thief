import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-50 font-sans selection:bg-indigo-500/30 select-text">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to App
        </Link>
        
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-indigo-500/10 rounded-xl ring-1 ring-indigo-500/20">
            <Shield className="w-6 h-6 text-indigo-400" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Privacy Policy</h1>
        </div>

        <div className="space-y-8 text-zinc-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">1. Introduction</h2>
            <p>
              Welcome to Palette Thief. We are committed to protecting your privacy and ensuring you have a secure experience when using our application. This Privacy Policy outlines our practices regarding data collection and usage.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">2. Data Collection & Processing</h2>
            <p className="mb-3">
              <strong>We do not collect, store, or transmit any of your personal data or uploaded images.</strong>
            </p>
            <p>
              Palette Thief is built as a 100% client-side application. When you drag and drop or upload an image into the application, all color extraction and image processing happens entirely within your device's browser using HTML5 Canvas APIs. 
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">3. Server Storage</h2>
            <p>
              No images, color palettes, or personal identifying information are ever uploaded to, processed by, or stored on our servers or any third-party servers. Your work remains completely private and local to your machine.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">4. Cookies and Local Storage</h2>
            <p>
              We do not use tracking cookies. The application may temporarily utilize local browser memory to process the current image and hold your generated color palette during your active session. This data is cleared when you close the tab or refresh the application.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">5. Changes to this Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. Any changes will be posted on this page. Because we collect no data, updates will generally reflect new features or clarifications to our strictly local-processing architecture.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">6. Contact Us</h2>
            <p>
              If you have any questions or concerns about this Privacy Policy or our data practices, please feel free to contact the developer.
            </p>
          </section>

          <div className="pt-8 mt-8 border-t border-white/10 text-sm text-zinc-500">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>
      </div>
    </div>
  );
}
