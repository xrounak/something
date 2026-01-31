import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Check, ChevronRight } from 'lucide-react';
import { supabase } from './lib/supabase';

interface FormData {
  fullName: string;
  dob: string;
  email: string;
  phone: string;
  gender: string;
  college: string;
  rollNo: string;
  branch: string;
  year: string;
  acadEmail: string;
  expLevel: string;
  languages: string[];
  prevProject: string;
  projectDesc: string;
  topics: string[];
  hopesGain: string;
  city: string;
  travel: string;
  dietary: string;
  emergency: string;
  referral: string;
  comments: string;
  termsAgree: boolean;
}

const initialFormData: FormData = {
  fullName: '',
  dob: '',
  email: '',
  phone: '',
  gender: '',
  college: '',
  rollNo: '',
  branch: '',
  year: '',
  acadEmail: '',
  expLevel: '',
  languages: [],
  prevProject: '',
  projectDesc: '',
  topics: [],
  hopesGain: '',
  city: '',
  travel: '',
  dietary: '',
  emergency: '',
  referral: '',
  comments: '',
  termsAgree: false,
};

function App() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const toggleLanguage = (lang: string) => {
    setFormData(prev => ({
      ...prev,
      languages: prev.languages.includes(lang)
        ? prev.languages.filter(l => l !== lang)
        : [...prev.languages, lang]
    }));
  };

  const toggleTopic = (topic: string) => {
    setFormData(prev => ({
      ...prev,
      topics: prev.topics.includes(topic)
        ? prev.topics.filter(t => t !== topic)
        : [...prev.topics, topic]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Basic Validation Check (Extra safeguard before Supabase)
    if (formData.languages.length === 0) {
      setError('Please select at least one programming language.');
      setLoading(false);
      return;
    }
    if (formData.topics.length === 0) {
      setError('Please select at least one key topic.');
      setLoading(false);
      return;
    }
    if (!formData.termsAgree) {
      setError('You must agree to the terms and conditions.');
      setLoading(false);
      return;
    }

    try {
      const { error: supabaseError } = await supabase
        .from('registrations')
        .insert([{
          full_name: formData.fullName,
          dob: formData.dob,
          email: formData.email,
          phone: formData.phone,
          gender: formData.gender,
          college: formData.college,
          roll_no: formData.rollNo,
          branch: formData.branch,
          year: formData.year,
          acad_email: formData.acadEmail,
          exp_level: formData.expLevel,
          languages: formData.languages,
          had_prev_project: formData.prevProject === 'yes',
          project_desc: formData.projectDesc,
          topics: formData.topics,
          hopes_gain: formData.hopesGain,
          city: formData.city,
          travel_assistance: formData.travel === 'yes',
          dietary: formData.dietary,
          emergency_contact: formData.emergency,
          referral: formData.referral,
          additional_comments: formData.comments,
          terms_agreed: formData.termsAgree
        }]);

      if (supabaseError) throw supabaseError;

      setSubmitted(true);
    } catch (err: any) {
      console.error('Error submitting form:', err);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-root">
      <div className="ambient"></div>
      <div className="grid-overlay"></div>

      <div className="wrapper">
        <header className="header fade-down">
          <div className="badge"><span className="dot"></span> Registration Open</div>
          <h1>AI IMPACT<br /><span>SUMMIT 2026</span></h1>
          <p className="sub">Workshop Registration Form — Powering Atmanirbhar Bharat through responsible, inclusive, and scalable AI.</p>
          <div className="meta-row">
            <div className="meta-item"><Calendar size={16} /> <span className="glitch-text">07 / 02 / 2026</span></div>
            <div className="meta-item"><MapPin size={16} /> GEC Palamu Auditorium</div>
            <div className="meta-item"><Clock size={16} /> Full Day Workshop</div>
          </div>
        </header>

        <form className="form-card fade-up" onSubmit={handleSubmit}>
          {/* Section 1 */}
          <section className="section">
            <div className="section-title"><span className="num">1</span> Personal Information</div>
            <p className="section-desc">We need your basic details to process your registration.</p>
            <div className="row">
              <div className="field">
                <label>Full Name <span className="req">*</span></label>
                <input type="text" id="fullName" value={formData.fullName} onChange={handleInputChange} placeholder="e.g. Rahul Kumar Sharma" required />
              </div>
              <div className="field">
                <label>Date of Birth <span className="req">*</span> <span className="hint">(DD/MM/YYYY)</span></label>
                <div className="row" style={{ gap: '8px' }}>
                  <input
                    type="text"
                    placeholder="DD"
                    maxLength={2}
                    style={{ textAlign: 'center' }}
                    value={formData.dob.split('-')[2] || ''}
                    onChange={(e) => {
                      const day = e.target.value.replace(/\D/g, '');
                      const [y, m] = formData.dob.split('-').concat(['', '']);
                      setFormData(p => ({ ...p, dob: `${y}-${m}-${day}` }));
                    }}
                    required
                  />
                  <input
                    type="text"
                    placeholder="MM"
                    maxLength={2}
                    style={{ textAlign: 'center' }}
                    value={formData.dob.split('-')[1] || ''}
                    onChange={(e) => {
                      const month = e.target.value.replace(/\D/g, '');
                      const [y, _, d] = formData.dob.split('-').concat(['', '', '']);
                      setFormData(p => ({ ...p, dob: `${y}-${month}-${d}` }));
                    }}
                    required
                  />
                  <input
                    type="text"
                    placeholder="YYYY"
                    maxLength={4}
                    style={{ textAlign: 'center' }}
                    value={formData.dob.split('-')[0] || ''}
                    onChange={(e) => {
                      const year = e.target.value.replace(/\D/g, '');
                      const [_, m, d] = formData.dob.split('-').concat(['', '', '']);
                      setFormData(p => ({ ...p, dob: `${year}-${m}-${d}` }));
                    }}
                    required
                  />
                </div>
              </div>
            </div>
            <div className="row">
              <div className="field">
                <label>Email Address <span className="req">*</span></label>
                <input type="email" id="email" value={formData.email} onChange={handleInputChange} placeholder="you@college.edu.in" required />
              </div>
              <div className="field">
                <label>Phone Number <span className="req">*</span></label>
                <input type="tel" id="phone" value={formData.phone} onChange={handleInputChange} placeholder="+91 XXXXXXXXXX" required />
              </div>
            </div>
            <div className="field">
              <label>Gender <span className="req">*</span></label>
              <select id="gender" value={formData.gender} onChange={handleInputChange} required>
                <option value="" disabled>Select your gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Non-binary</option>
                <option>Prefer not to say</option>
              </select>
            </div>
          </section>

          {/* Section 2 */}
          <section className="section">
            <div className="section-title"><span className="num">2</span> Academic Details</div>
            <p className="section-desc">Help us understand your academic background.</p>
            <div className="row">
              <div className="field">
                <label>College / University Name <span className="req">*</span></label>
                <input type="text" id="college" value={formData.college} onChange={handleInputChange} placeholder="e.g. GEC Palamu" required />
              </div>
              <div className="field">
                <label>Student ID / Roll Number <span className="req">*</span></label>
                <input type="text" id="rollNo" value={formData.rollNo} onChange={handleInputChange} placeholder="e.g. 2022XXXXX" required />
              </div>
            </div>
            <div className="row">
              <div className="field">
                <label>Branch / Department <span className="req">*</span></label>
                <select id="branch" value={formData.branch} onChange={handleInputChange} required>
                  <option value="" disabled>Select your branch</option>
                  <option>Computer Science & Engineering (CSE)</option>
                  <option>Information Technology (IT)</option>
                  <option>Electronics & Communication Engineering (ECE)</option>
                  <option>Electrical Engineering (EE)</option>
                  <option>Mechanical Engineering (ME)</option>
                  <option>Civil Engineering (CE)</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="field">
                <label>Year of Study <span className="req">*</span></label>
                <select id="year" value={formData.year} onChange={handleInputChange} required>
                  <option value="" disabled>Select year</option>
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year</option>
                  <option>5th Year / Above</option>
                </select>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="section">
            <div className="section-title"><span className="num">3</span> AI & Technical Background</div>
            <div className="field">
              <label>Experience Level <span className="req">*</span></label>
              <div className="check-group">
                {['beginner', 'intermediate', 'advanced'].map(level => (
                  <label key={level} className={`check-item ${formData.expLevel === level ? 'active' : ''}`}>
                    <input type="radio" name="expLevel" value={level} checked={formData.expLevel === level} onChange={() => setFormData(p => ({ ...p, expLevel: level }))} />
                    <span className="custom-box"></span>
                    <div>
                      <div className="check-label">{level.charAt(0).toUpperCase() + level.slice(1)}</div>
                      <div className="check-sub">
                        {level === 'beginner' && 'No prior experience; curious to learn.'}
                        {level === 'intermediate' && 'Familiar with ML concepts and basic projects.'}
                        {level === 'advanced' && 'Built AI/ML projects with frameworks.'}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="field">
              <label>Programming Languages <span className="req">*</span></label>
              <div className="chip-wrap">
                {['Python', 'Java', 'JavaScript', 'C / C++', 'SQL', 'None yet'].map(lang => (
                  <span key={lang} className={`chip ${formData.languages.includes(lang) ? 'active' : ''}`} onClick={() => toggleLanguage(lang)}>
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div className="field">
              <label>Have you worked on AI projects before? <span className="req">*</span></label>
              <select id="prevProject" value={formData.prevProject} onChange={handleInputChange} required>
                <option value="" disabled>Select option</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>
            {formData.prevProject === 'yes' && (
              <div className="field">
                <textarea id="projectDesc" value={formData.projectDesc} onChange={handleInputChange} placeholder="Briefly describe your project..."></textarea>
              </div>
            )}
          </section>

          {/* Section 4 */}
          <section className="section">
            <div className="section-title"><span className="num">4</span> Workshop Interests</div>
            <div className="field">
              <label>Key Topics <span className="req">*</span></label>
              <div className="check-group">
                {[
                  { id: 'awareness', label: 'AI Awareness', sub: 'Responsible adoption.' },
                  { id: 'ethicalAI', label: 'Ethical AI', sub: 'Governance and design.' },
                  { id: 'innovation', label: 'Social Innovation', sub: 'Solving societal challenges.' }
                ].map(topic => (
                  <label key={topic.id} className={`check-item ${formData.topics.includes(topic.id) ? 'active' : ''}`}>
                    <input type="checkbox" checked={formData.topics.includes(topic.id)} onChange={() => toggleTopic(topic.id)} />
                    <span className="custom-box"></span>
                    <div><div className="check-label">{topic.label}</div><div className="check-sub">{topic.sub}</div></div>
                  </label>
                ))}
              </div>
            </div>
            <div className="field">
              <label>What do you hope to gain? <span className="req">*</span></label>
              <textarea id="hopesGain" value={formData.hopesGain} onChange={handleInputChange} required></textarea>
            </div>
          </section>

          {/* Section 5 */}
          <section className="section">
            <div className="section-title"><span className="num">5</span> Logistics</div>
            <div className="row">
              <div className="field">
                <label>City <span className="req">*</span></label>
                <input type="text" id="city" value={formData.city} onChange={handleInputChange} required />
              </div>
              <div className="field">
                <label>Travel Assistance? <span className="req">*</span></label>
                <select id="travel" value={formData.travel} onChange={handleInputChange} required>
                  <option value="" disabled>Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label>Emergency Contact <span className="req">*</span></label>
              <input type="text" id="emergency" value={formData.emergency} onChange={handleInputChange} placeholder="Name — +91 XXXXXXXXXX" required />
            </div>
            <div className="field">
              <label>Referral <span className="req">*</span></label>
              <select id="referral" value={formData.referral} onChange={handleInputChange} required>
                <option value="" disabled>Select</option>
                <option>College / Professor</option>
                <option>Social Media</option>
                <option>Friend</option>
              </select>
            </div>
            <div className="field">
              <label className={`check-item ${formData.termsAgree ? 'active' : ''}`}>
                <input type="checkbox" checked={formData.termsAgree} onChange={(e) => setFormData(p => ({ ...p, termsAgree: e.target.checked }))} />
                <span className="custom-box"></span>
                <div className="check-label">I confirm the information is accurate. <span className="req">*</span></div>
              </label>
            </div>
          </section>

          {error && <div style={{ padding: '0 36px', color: 'var(--error)', fontSize: '0.85rem' }}>Error: {error}</div>}

          <div className="submit-wrap">
            <button className="btn-submit" type="submit" disabled={loading}>
              <span>{loading ? 'Processing...' : 'Register for Workshop'}</span>
              {!loading && <ChevronRight size={18} />}
            </button>
            <p className="submit-note">Presented by <strong>MIC & IIC 8.0 Team, GEC Palamu</strong></p>
          </div>
        </form>
      </div>

      {submitted && (
        <div className="success-overlay show">
          <div className="success-box scale-in">
            <div className="success-icon"><Check size={40} /></div>
            <h2>YOU'RE REGISTERED!</h2>
            <p>Thank you for signing up. A confirmation will be sent to <strong>{formData.email}</strong> once verified.</p>
            <div className="detail">
              <strong>📅 Date:</strong> <span className="glitch-text">07.02.26</span><br />
              <strong>📍 Venue:</strong> GEC Palamu Auditorium<br />
              <strong>🎫 Event:</strong> AI Impact Summit — Workshop
            </div>
            <button className="btn-submit" style={{ marginTop: '24px' }} onClick={() => setSubmitted(false)}>Done</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
