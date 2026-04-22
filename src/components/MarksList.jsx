import React from 'react';

const MarksList = ({ students }) => {
  if (students.length === 0) {
    return (
      <div className="glass-card fade-in" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
        <p>No records found. Add a student to get started.</p>
      </div>
    );
  }

  return (
    <div className="fade-in" style={{ marginTop: '2rem' }}>
      <h2 className="title-gradient" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Student Records</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {students.map((student) => {
          const total = student.physics + student.chemistry + student.maths;
          const average = (total / 3).toFixed(1);
          const isPassing = student.physics >= 33 && student.chemistry >= 33 && student.maths >= 33;

          return (
            <div key={student.id} className="glass-card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>{student.name}</h3>
                  <code style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>ID: {student.studentId}</code>
                </div>
                <div style={{ 
                  padding: '0.25rem 0.75rem', 
                  borderRadius: '1rem', 
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  background: isPassing ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  color: isPassing ? 'var(--success)' : 'var(--danger)',
                  border: `1px solid ${isPassing ? 'var(--success)' : 'var(--danger)'}22`
                }}>
                  {isPassing ? 'PASS' : 'FAIL'}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <SubjectBar label="Physics" score={student.physics} />
                <SubjectBar label="Chemistry" score={student.chemistry} />
                <SubjectBar label="Maths" score={student.maths} />
              </div>

              <div style={{ 
                marginTop: '1.5rem', 
                paddingTop: '1rem', 
                borderTop: '1px solid var(--glass-border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Average Score</span>
                <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--accent-color)' }}>{average}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const SubjectBar = ({ label, score }) => (
  <div style={{ width: '100%' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
      <span>{label}</span>
      <span>{score}/100</span>
    </div>
    <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
      <div style={{ 
        width: `${score}%`, 
        height: '100%', 
        background: score >= 33 ? 'var(--accent-color)' : 'var(--danger)',
        transition: 'width 1s ease-out'
      }} />
    </div>
  </div>
);

export default MarksList;
