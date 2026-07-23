import { useState, useEffect } from 'react';

const DEFAULT_SUBJECTS = [
  { id: '1', name: 'Toán' },
  { id: '2', name: 'Văn' },
  { id: '3', name: 'Anh' },
  { id: '4', name: 'Khoa học' },
  { id: '5', name: 'Công nghệ' }
];

export const useStudyManager = () => {
  const [subjects, setSubjects] = useState(() => {
    const saved = localStorage.getItem('study_subjects');
    return saved ? JSON.parse(saved) : DEFAULT_SUBJECTS;
  });

  const [sessions, setSessions] = useState(() => {
    const saved = localStorage.getItem('study_sessions');
    return saved ? JSON.parse(saved) : [];
  });

  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('study_goals');
    return saved ? JSON.parse(saved) : {}; 
  });

  useEffect(() => {
    localStorage.setItem('study_subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('study_sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('study_goals', JSON.stringify(goals));
  }, [goals]);

  const addSubject = (name) => {
    if (!name.trim()) return;
    const newSubject = { id: Date.now().toString(), name };
    setSubjects([...subjects, newSubject]);
  };

  const editSubject = (id, newName) => {
    if (!newName.trim()) return;
    setSubjects(subjects.map(sub => sub.id === id ? { ...sub, name: newName } : sub));
  };

  const deleteSubject = (id) => {
    setSubjects(subjects.filter(sub => sub.id !== id));
    setSessions(sessions.filter(sess => sess.subjectId !== id));
    const newGoals = { ...goals };
    delete newGoals[id];
    setGoals(newGoals);
  };

  const saveSession = (sessionData) => {
    if (sessionData.id) {
      setSessions(sessions.map(s => s.id === sessionData.id ? sessionData : s));
    } else {
      setSessions([...sessions, { ...sessionData, id: Date.now().toString() }]);
    }
  };

  const deleteSession = (id) => {
    setSessions(sessions.filter(s => s.id !== id));
  };

  const setGoal = (subjectId, targetMinutes) => {
    setGoals({ ...goals, [subjectId]: parseInt(targetMinutes, 10) });
  };

  const getSubjectProgress = (subjectId) => {
    const totalMinutes = sessions
      .filter(s => s.subjectId === subjectId)
      .reduce((total, session) => total + parseInt(session.duration || 0, 10), 0);
    
    const target = goals[subjectId] || 0;
    return { totalMinutes, target };
  };

  return {
    subjects, addSubject, editSubject, deleteSubject,
    sessions, saveSession, deleteSession,
    goals, setGoal, getSubjectProgress
  };
};