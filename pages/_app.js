import '../styles/globals.css';
import React from 'react';
import { FirebaseProvider } from '../context/FirebaseContext';
import { AnimatePresence } from 'framer-motion';

function MyApp({ Component, pageProps }) {
    return (
        <FirebaseProvider>
            <AnimatePresence exitBeforeEnter>
                <Component {...pageProps} />
            </AnimatePresence>
        </FirebaseProvider>
    );
}

export default MyApp;