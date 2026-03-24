import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '../firebase';

interface FirebaseContextType {
  user: User | null;
  isAuthReady: boolean;
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined);

export const FirebaseProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  return (
    <FirebaseContext.Provider value={{ user, isAuthReady }}>
      {children}
    </FirebaseContext.Provider>
  );
};

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};

/**
 * Error Boundary component to catch and display Firestore errors.
 */
export class ErrorBoundary extends React.Component<{ children: ReactNode }, { hasError: boolean; errorInfo: any }> {
  state = { hasError: false, errorInfo: null };
  props: { children: ReactNode };

  constructor(props: { children: ReactNode }) {
    super(props);
    this.props = props;
  }

  static getDerivedStateFromError(error: any) {
    try {
      const parsedError = JSON.parse(error.message);
      return { hasError: true, errorInfo: parsedError };
    } catch (e) {
      return { hasError: true, errorInfo: { error: error.message } };
    }
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#05070A] text-white flex flex-col items-center justify-center p-10 text-center">
          <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center text-red-500 mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          </div>
          <h1 className="text-2xl font-bold mb-4">عذراً، حدث خطأ ما</h1>
          <p className="text-gray-400 mb-8 max-w-md">
            واجهنا مشكلة في الاتصال بقاعدة البيانات. يرجى المحاولة مرة أخرى لاحقاً.
          </p>
          <div className="bg-white/5 p-4 rounded-xl text-left font-mono text-xs text-red-400 overflow-auto max-w-full">
            <pre>{JSON.stringify(this.state.errorInfo, null, 2)}</pre>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="mt-8 px-8 py-3 bg-[#D4AF37] text-black font-bold rounded-xl"
          >
            إعادة تحميل الصفحة
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
