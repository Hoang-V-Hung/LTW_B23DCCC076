import React, { useState } from 'react';
import { useStudyManager } from '../hooks/useStudyManager';
import './Exercise2.css';

// Deterministic color index (1-6) per subject, so a subject keeps the same
// color everywhere: its tag, its badge, its timeline dot, its progress bar.
const COLOR_COUNT = 6;
const getColorIndex = (id) => {
  if (!id) return 1;
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % COLOR_COUNT;
  }
  return hash + 1;
};

const formatMinutes = (totalMinutes) => {
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m} phút`;
  return `${h} giờ ${m} phút`;
};

const Exercise2 = () => {
  const {
    subjects, addSubject, editSubject, deleteSubject,
    sessions, saveSession, deleteSession,
    goals, setGoal, getSubjectProgress
  } = useStudyManager();

  const [activeTab, setActiveTab] = useState('add'); // 'add' | 'history'

  const [newSubjectName, setNewSubjectName] = useState('');

  const initialSessionForm = { id: null, subjectId: '', date: '', duration: '', content: '', notes: '' };
  const [sessionForm, setSessionForm] = useState(initialSessionForm);

  const [goalSubject, setGoalSubject] = useState('');
  const [goalTarget, setGoalTarget] = useState('');

  const handleAddSubject = (e) => {
    e.preventDefault();
    addSubject(newSubjectName);
    setNewSubjectName('');
  };

  const handleEditSubject = (id, currentName) => {
    const newName = prompt('Nhập tên môn học mới:', currentName);
    if (newName) editSubject(id, newName);
  };

  const handleSessionChange = (e) => {
    const { name, value } = e.target;
    setSessionForm({ ...sessionForm, [name]: value });
  };

  const handleSaveSession = (e) => {
    e.preventDefault();
    if (!sessionForm.subjectId || !sessionForm.date || !sessionForm.duration) {
      alert('Vui lòng điền đủ các trường bắt buộc (Môn, Thời gian, Thời lượng)!');
      return;
    }
    saveSession(sessionForm);
    setSessionForm(initialSessionForm);
  };

  const handleEditSession = (session) => {
    setSessionForm(session);
    setActiveTab('add');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveGoal = (e) => {
    e.preventDefault();
    if (goalSubject && goalTarget) {
      setGoal(goalSubject, goalTarget);
      setGoalSubject('');
      setGoalTarget('');
    }
  };

  // ---- Dashboard stats ----
  const totalMinutesAll = sessions.reduce((sum, s) => sum + parseInt(s.duration || 0, 10), 0);
  const subjectsWithGoals = subjects.filter(sub => goals[sub.id]);
  const goalsAchieved = subjectsWithGoals.filter(sub => {
    const { totalMinutes, target } = getSubjectProgress(sub.id);
    return target > 0 && totalMinutes >= target;
  }).length;

  const sortedSessions = [...sessions].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="exercise2-container">
      <div className="page-header">
        <h2 className="main-title">Quản Lý Tiến Độ Học Tập</h2>
        <p className="main-subtitle">Theo dõi thời gian học, đặt mục tiêu và xem tiến độ của bạn theo từng môn</p>
      </div>

      <div className="stats-strip">
        <div className="stat-card">
          <span className="stat-icon">⏱️</span>
          <div>
            <div className="stat-value">{formatMinutes(totalMinutesAll)}</div>
            <div className="stat-label">Tổng thời gian học</div>
          </div>
        </div>
        <div className="stat-card stat-card--sessions">
          <span className="stat-icon">📖</span>
          <div>
            <div className="stat-value">{sessions.length}</div>
            <div className="stat-label">Buổi học đã ghi</div>
          </div>
        </div>
        <div className="stat-card stat-card--goals">
          <span className="stat-icon">🏆</span>
          <div>
            <div className="stat-value">{goalsAchieved}/{subjectsWithGoals.length}</div>
            <div className="stat-label">Mục tiêu đã đạt</div>
          </div>
        </div>
      </div>

      <div className="app-shell">
        {/* ---------- Sidebar ---------- */}
        <aside className="sidebar">
          <div className="card card--subjects">
            <h3><span className="card-icon">📚</span>Danh Mục Môn Học</h3>
            <form onSubmit={handleAddSubject} className="form-group-inline">
              <input type="text" placeholder="Tên môn học mới..." value={newSubjectName} onChange={(e) => setNewSubjectName(e.target.value)} required />
              <button type="submit" className="btn-primary">Thêm</button>
            </form>
            <div className="tags-container">
              {subjects.map(sub => (
                <div key={sub.id} className={`tag tag-c${getColorIndex(sub.id)}`}>
                  <span>{sub.name}</span>
                  <div className="tag-actions">
                    <button onClick={() => handleEditSubject(sub.id, sub.name)} className="icon-edit">✎</button>
                    <button onClick={() => deleteSubject(sub.id)} className="icon-delete">✕</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card card--goals">
            <h3><span className="card-icon">🎯</span>Mục Tiêu Tháng</h3>
            <form onSubmit={handleSaveGoal} className="form-group-inline">
              <select value={goalSubject} onChange={(e) => setGoalSubject(e.target.value)} required>
                <option value="">-- Chọn môn --</option>
                {subjects.map(sub => <option key={sub.id} value={sub.id}>{sub.name}</option>)}
              </select>
              <input type="number" placeholder="Phút" value={goalTarget} onChange={(e) => setGoalTarget(e.target.value)} required min="1" />
              <button type="submit" className="btn-primary">Đặt</button>
            </form>

            {subjectsWithGoals.length === 0 ? (
              <p className="empty-text">🎯 Chưa có mục tiêu nào.</p>
            ) : (
              <ul className="goal-list">
                {subjects.map(sub => {
                  const { totalMinutes, target } = getSubjectProgress(sub.id);
                  if (target === 0) return null;

                  const percent = Math.min((totalMinutes / target) * 100, 100).toFixed(1);
                  const isReached = totalMinutes >= target;
                  const colorIdx = getColorIndex(sub.id);

                  return (
                    <li key={`goal-${sub.id}`} className="goal-item">
                      <div className="goal-header">
                        <strong>{sub.name}</strong>
                        <span className={`status ${isReached ? 'success' : 'pending'}`}>
                          {isReached ? 'Đã đạt 🎉' : 'Đang tiến hành'}
                        </span>
                      </div>
                      <div className="progress-text">{totalMinutes} / {target} phút ({percent}%)</div>
                      <div className="progress-bar-bg">
                        <div
                          className={`progress-bar-fill ${isReached ? 'success-bg' : `progress-bar-fill-c${colorIdx}`}`}
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </aside>

        {/* ---------- Main panel ---------- */}
        <main className="main-panel">
          <div className="tab-bar">
            <button
              type="button"
              className={`tab-btn ${activeTab === 'add' ? 'active' : ''}`}
              onClick={() => setActiveTab('add')}
            >
              {sessionForm.id ? '✎ Đang sửa buổi học' : '➕ Thêm buổi học'}
            </button>
            <button
              type="button"
              className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
              onClick={() => setActiveTab('history')}
            >
              🕒 Lịch sử học tập <span className="tab-count">{sessions.length}</span>
            </button>
          </div>

          {activeTab === 'add' ? (
            <div className="card">
              <h3><span className="card-icon">📝</span>{sessionForm.id ? 'Sửa Tiến Độ Học' : 'Thêm Tiến Độ Học'}</h3>
              <form onSubmit={handleSaveSession} className="form-layout">
                <select name="subjectId" value={sessionForm.subjectId} onChange={handleSessionChange}>
                  <option value="">-- Chọn môn học --</option>
                  {subjects.map(sub => <option key={sub.id} value={sub.id}>{sub.name}</option>)}
                </select>

                <div className="form-row">
                  <input type="datetime-local" name="date" value={sessionForm.date} onChange={handleSessionChange} required />
                  <input type="number" name="duration" placeholder="Thời lượng (phút)" value={sessionForm.duration} onChange={handleSessionChange} required min="1" />
                </div>

                <input type="text" name="content" placeholder="Nội dung đã học" value={sessionForm.content} onChange={handleSessionChange} required />

                <textarea name="notes" placeholder="Ghi chú thêm..." value={sessionForm.notes} onChange={handleSessionChange} rows="3" />

                <div className="btn-group">
                  <button type="submit" className="btn-primary">{sessionForm.id ? 'Cập nhật' : 'Lưu lại'}</button>
                  {sessionForm.id && <button type="button" className="btn-secondary" onClick={() => setSessionForm(initialSessionForm)}>Hủy</button>}
                </div>
              </form>
            </div>
          ) : (
            <div className="card card--history">
              <h3><span className="card-icon">🕒</span>Lịch Sử Học Tập</h3>
              {sortedSessions.length === 0 ? (
                <p className="empty-text">🗒️ Chưa có dữ liệu học tập nào. Hãy bắt đầu buổi học đầu tiên của bạn!</p>
              ) : (
                <ul className="timeline">
                  {sortedSessions.map(session => {
                    const subject = subjects.find(s => s.id === session.subjectId);
                    const subjectName = subject?.name || 'Môn đã xóa';
                    const colorIdx = getColorIndex(session.subjectId);
                    return (
                      <li key={session.id} className="timeline-item">
                        <span className={`timeline-dot timeline-dot-c${colorIdx}`}></span>
                        <div className="timeline-content">
                          <div className="session-header">
                            <span className={`badge badge-c${colorIdx}`}>{subjectName}</span>
                            <span className="date">{new Date(session.date).toLocaleString('vi-VN')}</span>
                          </div>
                          <div className="session-body">
                            <strong>Nội dung:</strong> {session.content} <br />
                            <strong>Thời lượng:</strong> {session.duration} phút <br />
                            {session.notes && <span><strong>Ghi chú:</strong> {session.notes}</span>}
                          </div>
                          <div className="session-actions">
                            <button onClick={() => handleEditSession(session)} className="btn-edit">Sửa</button>
                            <button onClick={() => deleteSession(session.id)} className="btn-delete">Xóa</button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Exercise2;