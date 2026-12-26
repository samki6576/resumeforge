import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import AIAssistant from './ResumeBuilder/AIAssistant';
import ResumePreview from './ResumeBuilder/ResumePreview';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      fullName: user?.name || '',
      email: user?.email || '',
      phone: '',
      location: '',
      linkedin: '',
      github: '',
      portfolio: '',
      summary: ''
    },
    experience: [],
    education: [],
    skills: []
  });

  const [newSkill, setNewSkill] = useState('');
  const [newEducation, setNewEducation] = useState({
    institution: '',
    degree: '',
    field: '',
    startDate: '',
    endDate: '',
    gpa: ''
  });
  const [showEducationForm, setShowEducationForm] = useState(false);

  const handleBulletPointsGenerated = (bullets, jobTitle, company) => {
    setResumeData(prev => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: Date.now(),
          title: jobTitle || '',
          company: company || '',
          bulletPoints: bullets,
          startDate: '',
          endDate: '',
          current: false
        }
      ]
    }));
    toast.success('Experience added to resume!');
  };

  const addSkill = () => {
    if (newSkill.trim() && !resumeData.skills.includes(newSkill.trim())) {
      setResumeData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
      toast.success('Skill added!');
    }
  };

  const removeSkill = (skillToRemove) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const addEducation = () => {
    if (newEducation.institution && newEducation.degree) {
      setResumeData(prev => ({
        ...prev,
        education: [...prev.education, { ...newEducation, id: Date.now() }]
      }));
      setNewEducation({
        institution: '',
        degree: '',
        field: '',
        startDate: '',
        endDate: '',
        gpa: ''
      });
      setShowEducationForm(false);
      toast.success('Education added!');
    } else {
      toast.error('Please fill in institution and degree');
    }
  };

  const removeEducation = (id) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const updatePersonalInfo = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }));
  };

  const inputClass =
    'w-full px-3.5 py-2.5 text-xs sm:text-sm text-gray-900 bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:border-[#2b35af] focus:ring-2 focus:ring-[#2b35af]/15 outline-none transition-all placeholder-gray-400';

  return (
    <div className="min-h-screen bg-[#f8f9fc] font-sans text-gray-900">
      {/* Top Navbar matching AuthScreen indigo branding */}
      <nav className="sticky top-0 z-30 bg-gradient-to-r from-[#2b35af] via-[#242ca0] to-[#151b70] text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            {/* Asterisk Logo from AuthScreen */}
            <svg
              className="w-7 h-7 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            >
              <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
            </svg>
            <span className="text-xl font-extrabold tracking-tight">
              ResumeForge
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-indigo-100 text-xs font-medium border border-white/15">
              Welcome, {user?.name || 'User'}
            </span>
            <button
              onClick={logout}
              className="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Builder */}
          <div className="space-y-6">
            {/* Personal Info Card */}
            <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-200/80 p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Personal Information
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Your core contact details shown at the top of the resume
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={resumeData.personalInfo.fullName}
                  onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
                  className={inputClass}
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={resumeData.personalInfo.email}
                  onChange={(e) => updatePersonalInfo('email', e.target.value)}
                  className={inputClass}
                />
                <input
                  type="text"
                  placeholder="Phone"
                  value={resumeData.personalInfo.phone}
                  onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                  className={inputClass}
                />
                <input
                  type="text"
                  placeholder="Location (City, Country)"
                  value={resumeData.personalInfo.location}
                  onChange={(e) => updatePersonalInfo('location', e.target.value)}
                  className={inputClass}
                />
                <input
                  type="text"
                  placeholder="LinkedIn URL"
                  value={resumeData.personalInfo.linkedin}
                  onChange={(e) => updatePersonalInfo('linkedin', e.target.value)}
                  className={inputClass}
                />
                <input
                  type="text"
                  placeholder="GitHub URL"
                  value={resumeData.personalInfo.github}
                  onChange={(e) => updatePersonalInfo('github', e.target.value)}
                  className={inputClass}
                />
              </div>

              <textarea
                placeholder="Professional Summary"
                value={resumeData.personalInfo.summary}
                onChange={(e) => updatePersonalInfo('summary', e.target.value)}
                rows="3"
                className={`${inputClass} mt-3.5 resize-y`}
              />
            </div>

            {/* AI Assistant */}
            <AIAssistant onBulletPointsGenerated={handleBulletPointsGenerated} />

            {/* Skills Section */}
            <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-200/80 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-1">Skills</h2>
              <p className="text-xs text-gray-500 mb-4">
                Add technical and soft skills relevant to your target role
              </p>

              <div className="flex gap-2.5 mb-4">
                <input
                  type="text"
                  placeholder="Add a skill (e.g., React, TypeScript, SQL)"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                  className={`${inputClass} flex-1`}
                />
                <button
                  onClick={addSkill}
                  className="bg-[#111827] hover:bg-black text-white px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors shrink-0"
                >
                  Add
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {resumeData.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="bg-indigo-50 text-[#2b35af] border border-indigo-100 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5"
                  >
                    {skill}
                    <button
                      onClick={() => removeSkill(skill)}
                      className="text-[#2b35af]/60 hover:text-[#151b70] font-bold leading-none"
                    >
                      ×
                    </button>
                  </span>
                ))}
                {resumeData.skills.length === 0 && (
                  <p className="text-gray-400 text-xs">No skills added yet</p>
                )}
              </div>
            </div>

            {/* Education Section */}
            <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-200/80 p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Education</h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Academic background and qualifications
                  </p>
                </div>
                <button
                  onClick={() => setShowEducationForm(!showEducationForm)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    showEducationForm
                      ? 'bg-slate-100 text-gray-700 hover:bg-slate-200'
                      : 'bg-[#2b35af] text-white hover:bg-[#151b70]'
                  }`}
                >
                  {showEducationForm ? 'Cancel' : '+ Add Education'}
                </button>
              </div>

              {showEducationForm && (
                <div className="mb-4 p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Institution"
                      value={newEducation.institution}
                      onChange={(e) =>
                        setNewEducation({ ...newEducation, institution: e.target.value })
                      }
                      className={inputClass}
                    />
                    <input
                      type="text"
                      placeholder="Degree (e.g., B.S. Computer Science)"
                      value={newEducation.degree}
                      onChange={(e) =>
                        setNewEducation({ ...newEducation, degree: e.target.value })
                      }
                      className={inputClass}
                    />
                    <input
                      type="text"
                      placeholder="Field of Study"
                      value={newEducation.field}
                      onChange={(e) =>
                        setNewEducation({ ...newEducation, field: e.target.value })
                      }
                      className={inputClass}
                    />
                    <input
                      type="text"
                      placeholder="GPA (optional)"
                      value={newEducation.gpa}
                      onChange={(e) =>
                        setNewEducation({ ...newEducation, gpa: e.target.value })
                      }
                      className={inputClass}
                    />
                    <input
                      type="text"
                      placeholder="Start Date (e.g., 2020)"
                      value={newEducation.startDate}
                      onChange={(e) =>
                        setNewEducation({ ...newEducation, startDate: e.target.value })
                      }
                      className={inputClass}
                    />
                    <input
                      type="text"
                      placeholder="End Date (e.g., 2024)"
                      value={newEducation.endDate}
                      onChange={(e) =>
                        setNewEducation({ ...newEducation, endDate: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <button
                    onClick={addEducation}
                    className="mt-1 bg-[#111827] hover:bg-black text-white px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors"
                  >
                    Save Education
                  </button>
                </div>
              )}

              <div className="space-y-3">
                {resumeData.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-slate-50/80 rounded-xl border border-slate-200/80 flex justify-between items-start"
                  >
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">
                        {edu.institution}
                      </h4>
                      <p className="text-gray-600 text-xs mt-0.5">
                        {edu.degree}
                        {edu.field ? `, ${edu.field}` : ''}
                      </p>
                      <p className="text-gray-500 text-xs mt-1">
                        {edu.startDate} - {edu.endDate || 'Present'}
                        {edu.gpa && ` • GPA: ${edu.gpa}`}
                      </p>
                    </div>
                    <button
                      onClick={() => removeEducation(edu.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors text-lg leading-none"
                    >
                      ×
                    </button>
                  </div>
                ))}
                {resumeData.education.length === 0 && !showEducationForm && (
                  <p className="text-gray-400 text-xs">No education added yet</p>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Live Resume Preview */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-200/80 p-4 sm:p-6">
              <ResumePreview data={resumeData} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
