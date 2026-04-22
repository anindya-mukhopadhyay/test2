import React, { useState, useEffect } from 'react';
import StudentForm from './components/StudentForm';
import MarksList from './components/MarksList';
import Auth from './components/Auth';
import { db, auth } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { 
  collection, 
  addDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  where,
  deleteDoc, 
  doc, 
  getDocs 
} from 'firebase/firestore';
import { Analytics } from '@vercel/analytics/react';

function App() {
  const [user, setUser] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (!user) {
      setStudents([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    // Fetching without orderBy to avoid composite index requirement
    // We will sort in-memory instead.
    const q = query(
      collection(db, 'students'), 
      where('userId', '==', user.uid)
    );
    
    const unsubscribeDocs = onSnapshot(q, (querySnapshot) => {
      const records = [];
      querySnapshot.forEach((doc) => {
        records.push({ id: doc.id, ...doc.data() });
      });
      // Sort in-memory by createdAt desc
      records.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      
      setStudents(records);
      setLoading(false);
    }, (error) => {
      console.error("Firestore Error: ", error);
      if (error.code === 'failed-precondition') {
        alert("Firestore Indexing Required: Please check the console and follow the link to create a composite index for 'userId' and 'createdAt'.");
      }
      setLoading(false);
    });

    return () => unsubscribeDocs();
  }, [user]);

  const addStudent = async (studentData) => {
    if (!user) return;
    try {
      await addDoc(collection(db, 'students'), {
        ...studentData,
        userId: user.uid, // Associate record with user
        createdAt: new Date().toISOString()
      });
    } catch (e) {
      console.error("Error adding document: ", e);
      alert("Failed to add record. " + e.message);
    }
  };

  const clearRecords = async () => {
    if (!user) return;
    if (window.confirm('Are you sure you want to clear your records?')) {
      try {
        const q = query(collection(db, 'students'), where('userId', '==', user.uid));
        const querySnapshot = await getDocs(q);
        const deletePromises = querySnapshot.docs.map(document => 
          deleteDoc(doc(db, 'students', document.id))
        );
        await Promise.all(deletePromises);
      } catch (e) {
        console.error("Error clearing records: ", e);
        alert("Failed to clear records.");
      }
    }
  };

  const handleSignOut = async () => {
    console.log("Attempting to sign out...");
    try {
      await signOut(auth);
      console.log("Sign out successful");
    } catch (error) {
      console.error("Sign out error:", error);
      alert("Error signing out: " + error.message);
    }
  };

  if (authLoading) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header style={{ 
        textAlign: 'center', 
        marginBottom: '3rem', 
        position: 'relative',
        zIndex: 10
      }}>
        {user && (
          <div style={{ 
            position: 'fixed', 
            top: '1.5rem', 
            right: '2rem', 
            zIndex: 9999,
            display: 'flex', 
            alignItems: 'center', 
            gap: '1rem'
          }}>
            <button 
              id="sign-out-btn"
              data-testid="sign-out-btn"
              onClick={handleSignOut}
              style={{ 
                background: 'rgba(255, 255, 255, 0.1)', 
                backdropFilter: 'blur(10px)',
                border: '1px solid var(--glass-border)', 
                color: 'white',
                padding: '0.6rem 1.2rem',
                borderRadius: '0.75rem',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: '600',
                transition: 'all 0.2s',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
              }}
              onMouseOver={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
              onMouseOut={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
            >
              Sign Out
            </button>
          </div>
        )}
        <h1 className="title-gradient" style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
          Student Marks Portal
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          {user ? `Welcome, ${user.displayName || user.email.split('@')[0]}` : 'Secure Academic Performance Tracking'}
        </p>
      </header>

      {!user ? (
        <Auth />
      ) : (
        <main style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
          <div style={{ maxWidth: '600px', margin: '0 auto', width: '100%' }}>
            <StudentForm onAddStudent={addStudent} />
          </div>
          
          <div style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 className="title-gradient" style={{ fontSize: '1.5rem' }}>Your Dashboard</h2>
              {students.length > 0 && (
                <button 
                  onClick={clearRecords}
                  style={{ 
                    background: 'none', 
                    border: '1px solid var(--danger)', 
                    color: 'var(--danger)',
                    padding: '0.5rem 1rem',
                    borderRadius: '0.5rem',
                    cursor: 'pointer',
                    fontSize: '0.875rem'
                  }}
                >
                  Clear My Data
                </button>
              )}
            </div>
            
            {loading ? (
              <div className="glass-card" style={{ textAlign: 'center', padding: '3rem' }}>
                <div className="loading-spinner"></div>
                <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>Fetching your records...</p>
              </div>
            ) : (
              <MarksList students={students} />
            )}
          </div>
        </main>
      )}

      <footer style={{ marginTop: '4rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
        <p>&copy; {new Date().getFullYear()} Student Marks Pro | Securely Powered by Firebase Auth</p>
      </footer>

      <Analytics />

      <style>{`
        .loading-spinner {
          width: 40px;
          height: 40px;
          border: 3px solid var(--glass-border);
          border-top-color: var(--accent-color);
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default App;
