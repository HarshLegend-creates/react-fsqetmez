import React, { useState, useEffect } from 'react';
import { Shield, ShieldAlert, Users, BookOpen, Plus, Search, LogOut, Check, X } from 'lucide-react';

export default function App() {
  // --- TAILWIND CSS INJECTION (Fixes the blank styling on StackBlitz) ---
  useEffect(() => {
    // This automatically loads the design system so it looks good anywhere!
    if (!document.getElementById('tailwind-cdn')) {
      const script = document.createElement('script');
      script.id = 'tailwind-cdn';
      script.src = 'https://cdn.tailwindcss.com';
      document.head.appendChild(script);
    }
  }, []);

  // --- STATE MANAGEMENT ---
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [activeTab, setActiveTab] = useState('view'); // 'view', 'students', 'tests', 'marks'
  
  // Dummy Initial Data
  const [tests, setTests] = useState([
    { id: 't1', name: 'Midterm Mathematics', maxScore: 100 },
    { id: 't2', name: 'Science Practical', maxScore: 50 }
  ]);
  
  const [students, setStudents] = useState([
    { id: 1, name: 'Alice Smith', standard: '10th', club: 'Science', marks: { 't1': 88, 't2': 45 } },
    { id: 2, name: 'Bob Jones', standard: '10th', club: 'Sports', marks: { 't1': 72 } },
    { id: 3, name: 'Charlie Brown', standard: '11th', club: 'Drama', marks: { 't1': 95, 't2': 48 } },
    { id: 4, name: 'Diana Prince', standard: '11th', club: 'Debate', marks: {} },
    { id: 5, name: 'Evan Wright', standard: '10th', club: 'Robotics', marks: { 't2': 50 } },
  ]);

  // Forms State
  const [newStudent, setNewStudent] = useState({ name: '', standard: '10th', club: '' });
  const [newTest, setNewTest] = useState({ name: '', maxScore: 100 });
  const [selectedStandard, setSelectedStandard] = useState('All');
  const [marksEntry, setMarksEntry] = useState({ testId: tests[0]?.id || '', standard: '10th' });

  // --- LOGIC & HANDLERS ---
  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput === 'admin123') {
      setIsAdmin(true);
      setShowLogin(false);
      setPasswordInput('');
      setActiveTab('students');
    } else {
      alert('Incorrect Password! (Hint: use admin123)');
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setActiveTab('view');
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.club) return;
    setStudents([...students, { ...newStudent, id: Date.now(), marks: {} }]);
    setNewStudent({ name: '', standard: '10th', club: '' });
  };

  const handleAddTest = (e) => {
    e.preventDefault();
    if (!newTest.name) return;
    const testId = 't' + Date.now();
    setTests([...tests, { ...newTest, id: testId }]);
    setNewTest({ name: '', maxScore: 100 });
    if (!marksEntry.testId) setMarksEntry({ ...marksEntry, testId });
  };

  const handleMarkChange = (studentId, testId, score) => {
    setStudents(students.map(student => {
      if (student.id === studentId) {
        return {
          ...student,
          marks: { ...student.marks, [testId]: score === '' ? undefined : Number(score) }
        };
      }
      return student;
    }));
  };

  // Derived Data
  const uniqueStandards = ['All', ...new Set(students.map(s => s.standard))].sort();
  const inputStandards = [...new Set(students.map(s => s.standard))].sort();
  const filteredStudents = selectedStandard === 'All' 
    ? students 
    : students.filter(s => s.standard === selectedStandard);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      
      {/* --- NAVIGATION --- */}
      <nav className="bg-indigo-600 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('view')}>
              <BookOpen size={28} className="text-indigo-200" />
              <span className="font-bold text-xl tracking-tight">EduPortal</span>
            </div>
            
            <div>
              {isAdmin ? (
                <div className="flex items-center gap-4">
                  <span className="bg-indigo-800 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
                    <Shield size={16} className="text-green-400" /> Owner Mode
                  </span>
                  <button onClick={handleLogout} className="hover:bg-indigo-500 p-2 rounded-full transition-colors">
                    <LogOut size={20} />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setShowLogin(true)}
                  className="bg-white text-indigo-600 px-4 py-2 rounded-md font-semibold text-sm hover:bg-indigo-50 transition-colors flex items-center gap-2"
                >
                  <ShieldAlert size={16} /> Admin Login
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* --- LOGIN MODAL --- */}
      {showLogin && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm relative">
            <button onClick={() => setShowLogin(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
            <div className="text-center mb-6">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield size={32} className="text-indigo-600" />
              </div>
              <h2 className="text-2xl font-bold">Owner Access</h2>
              <p className="text-gray-500 text-sm mt-1">Enter password to edit records.</p>
            </div>
            <form onSubmit={handleLogin}>
              <input 
                type="password" 
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Password (admin123)"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 mb-4"
                autoFocus
              />
              <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-colors">
                Unlock Panel
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- MAIN CONTENT --- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Admin Navigation Tabs */}
        {isAdmin && (
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            <button onClick={() => setActiveTab('view')} className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${activeTab === 'view' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'}`}>Public View</button>
            <button onClick={() => setActiveTab('students')} className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${activeTab === 'students' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'}`}>Manage Students</button>
            <button onClick={() => setActiveTab('tests')} className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${activeTab === 'tests' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'}`}>Manage Tests</button>
            <button onClick={() => setActiveTab('marks')} className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${activeTab === 'marks' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'}`}>Enter Marks</button>
          </div>
        )}

        {/* --- TAB: PUBLIC VIEW --- */}
        {activeTab === 'view' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200 bg-gray-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Users className="text-indigo-600" /> Student Directory & Results
              </h2>
              <div className="flex items-center gap-2">
                <Search size={18} className="text-gray-400" />
                <select 
                  value={selectedStandard} 
                  onChange={(e) => setSelectedStandard(e.target.value)}
                  className="bg-white border border-gray-300 text-gray-700 py-2 px-3 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {uniqueStandards.map(std => (
                    <option key={std} value={std}>{std === 'All' ? 'All Standards' : `Standard ${std}`}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white border-b border-gray-200 text-sm font-medium text-gray-500 uppercase tracking-wider">
                    <th className="p-4">Student Name</th>
                    <th className="p-4">Standard</th>
                    <th className="p-4">Club</th>
                    {tests.map(test => (
                      <th key={test.id} className="p-4">{test.name} <br/><span className="text-xs text-gray-400">out of {test.maxScore}</span></th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredStudents.length === 0 ? (
                    <tr><td colSpan={3 + tests.length} className="p-8 text-center text-gray-500">No students found.</td></tr>
                  ) : (
                    filteredStudents.map(student => (
                      <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                        <td className="p-4 font-medium text-gray-900">{student.name}</td>
                        <td className="p-4">
                          <span className="bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md text-sm">{student.standard}</span>
                        </td>
                        <td className="p-4 text-gray-600">{student.club}</td>
                        {tests.map(test => (
                          <td key={test.id} className="p-4 font-mono">
                            {student.marks[test.id] !== undefined ? (
                              <span className={student.marks[test.id] < (test.maxScore * 0.4) ? 'text-red-600 font-bold' : 'text-green-600 font-bold'}>
                                {student.marks[test.id]}
                              </span>
                            ) : (
                              <span className="text-gray-300">-</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* --- TAB: MANAGE STUDENTS --- */}
        {activeTab === 'students' && isAdmin && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-fit">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Plus size={20} className="text-indigo-600"/> Add Student</h3>
              <form onSubmit={handleAddStudent} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input type="text" required value={newStudent.name} onChange={e => setNewStudent({...newStudent, name: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Standard / Class</label>
                  <input type="text" required placeholder="e.g. 10th, 11th-A" value={newStudent.standard} onChange={e => setNewStudent({...newStudent, standard: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Club / Activity</label>
                  <input type="text" required placeholder="e.g. Science, Sports" value={newStudent.club} onChange={e => setNewStudent({...newStudent, club: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 font-medium transition-colors">Save Student</button>
              </form>
            </div>
            <div className="md:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
               <div className="p-4 bg-gray-50 border-b border-gray-200"><h3 className="font-bold">Recent Additions</h3></div>
               <ul className="divide-y divide-gray-200">
                  {students.slice().reverse().map(s => (
                    <li key={s.id} className="p-4 flex justify-between items-center hover:bg-gray-50">
                      <div>
                        <p className="font-medium text-gray-900">{s.name}</p>
                        <p className="text-sm text-gray-500">{s.club} Club</p>
                      </div>
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">{s.standard}</span>
                    </li>
                  ))}
               </ul>
            </div>
          </div>
        )}

        {/* --- TAB: MANAGE TESTS --- */}
        {activeTab === 'tests' && isAdmin && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-fit">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><BookOpen size={20} className="text-indigo-600"/> Create Test</h3>
              <form onSubmit={handleAddTest} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Test Name</label>
                  <input type="text" required placeholder="e.g. Final Math Exam" value={newTest.name} onChange={e => setNewTest({...newTest, name: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Maximum Score</label>
                  <input type="number" required min="1" value={newTest.maxScore} onChange={e => setNewTest({...newTest, maxScore: Number(e.target.value)})} className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 font-medium transition-colors">Create Test</button>
              </form>
            </div>
            <div className="md:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
               <div className="p-4 bg-gray-50 border-b border-gray-200"><h3 className="font-bold">Active Tests</h3></div>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
                  {tests.map(t => (
                    <div key={t.id} className="border border-indigo-100 bg-indigo-50/50 p-4 rounded-lg">
                      <h4 className="font-bold text-indigo-900">{t.name}</h4>
                      <p className="text-sm text-indigo-700 mt-1">Max Score: {t.maxScore}</p>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        )}

        {/* --- TAB: ENTER MARKS --- */}
        {activeTab === 'marks' && isAdmin && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200 bg-gray-50 flex flex-col md:flex-row gap-4 items-end">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Test</label>
                <select 
                  value={marksEntry.testId} 
                  onChange={e => setMarksEntry({...marksEntry, testId: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500"
                >
                  {tests.length === 0 && <option value="">No tests created yet</option>}
                  {tests.map(t => <option key={t.id} value={t.id}>{t.name} (Max: {t.maxScore})</option>)}
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Filter Standard</label>
                <select 
                  value={marksEntry.standard} 
                  onChange={e => setMarksEntry({...marksEntry, standard: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500"
                >
                  {inputStandards.map(std => <option key={std} value={std}>Standard {std}</option>)}
                </select>
              </div>
            </div>

            <div className="p-0">
              {tests.length === 0 ? (
                <div className="p-8 text-center text-gray-500">Please create a test first in the "Manage Tests" tab.</div>
              ) : (
                <table className="w-full text-left">
                  <thead className="bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-500">
                    <tr>
                      <th className="p-4">Student Name</th>
                      <th className="p-4 w-48">Score</th>
                      <th className="p-4 w-24">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {students.filter(s => s.standard === marksEntry.standard).length === 0 ? (
                      <tr><td colSpan="3" className="p-8 text-center text-gray-500">No students in this standard.</td></tr>
                    ) : (
                      students.filter(s => s.standard === marksEntry.standard).map(student => {
                        const currentScore = student.marks[marksEntry.testId];
                        const maxScore = tests.find(t => t.id === marksEntry.testId)?.maxScore || 100;
                        const isSaved = currentScore !== undefined;
                        
                        return (
                          <tr key={student.id} className="hover:bg-gray-50">
                            <td className="p-4 font-medium">{student.name}</td>
                            <td className="p-4">
                              <div className="flex items-center gap-2">
                                <input 
                                  type="number" 
                                  min="0" 
                                  max={maxScore}
                                  value={currentScore === undefined ? '' : currentScore}
                                  onChange={(e) => handleMarkChange(student.id, marksEntry.testId, e.target.value)}
                                  placeholder="---"
                                  className="w-20 p-2 text-center border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                                <span className="text-gray-400 text-sm">/ {maxScore}</span>
                              </div>
                            </td>
                            <td className="p-4">
                              {isSaved ? <Check size={20} className="text-green-500" /> : <span className="text-xs text-orange-500">Pending</span>}
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}