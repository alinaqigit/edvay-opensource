"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { CheckCircle, ArrowRight, ArrowLeft, PaperPlaneTilt } from '@phosphor-icons/react';

const COUNTRIES = [
  'Afghanistan','Albania','Algeria','Andorra','Angola','Antigua and Barbuda','Argentina','Armenia',
  'Australia','Austria','Azerbaijan','Bahamas','Bahrain','Bangladesh','Barbados','Belarus','Belgium',
  'Belize','Benin','Bhutan','Bolivia','Bosnia and Herzegovina','Botswana','Brazil','Brunei','Bulgaria',
  'Burkina Faso','Burundi','Cabo Verde','Cambodia','Cameroon','Canada','Central African Republic','Chad',
  'Chile','China','Colombia','Comoros','Congo','Costa Rica','Croatia','Cuba','Cyprus','Czech Republic',
  'Denmark','Djibouti','Dominica','Dominican Republic','East Timor','Ecuador','Egypt','El Salvador',
  'Equatorial Guinea','Eritrea','Estonia','Eswatini','Ethiopia','Fiji','Finland','France','Gabon',
  'Gambia','Georgia','Germany','Ghana','Greece','Grenada','Guatemala','Guinea','Guinea-Bissau','Guyana',
  'Haiti','Honduras','Hungary','Iceland','India','Indonesia','Iran','Iraq','Ireland','Israel','Italy',
  'Jamaica','Japan','Jordan','Kazakhstan','Kenya','Kiribati','Kosovo','Kuwait','Kyrgyzstan','Laos',
  'Latvia','Lebanon','Lesotho','Liberia','Libya','Liechtenstein','Lithuania','Luxembourg','Madagascar',
  'Malawi','Malaysia','Maldives','Mali','Malta','Marshall Islands','Mauritania','Mauritius','Mexico',
  'Micronesia','Moldova','Monaco','Mongolia','Montenegro','Morocco','Mozambique','Myanmar','Namibia',
  'Nauru','Nepal','Netherlands','New Zealand','Nicaragua','Niger','Nigeria','North Korea','North Macedonia',
  'Norway','Oman','Pakistan','Palau','Palestine','Panama','Papua New Guinea','Paraguay','Peru',
  'Philippines','Poland','Portugal','Qatar','Romania','Russia','Rwanda','Saint Kitts and Nevis',
  'Saint Lucia','Saint Vincent and the Grenadines','Samoa','San Marino','Sao Tome and Principe',
  'Saudi Arabia','Senegal','Serbia','Seychelles','Sierra Leone','Singapore','Slovakia','Slovenia',
  'Solomon Islands','Somalia','South Africa','South Korea','South Sudan','Spain','Sri Lanka','Sudan',
  'Suriname','Sweden','Switzerland','Syria','Taiwan','Tajikistan','Tanzania','Thailand','Togo','Tonga',
  'Trinidad and Tobago','Tunisia','Turkey','Turkmenistan','Tuvalu','Uganda','Ukraine',
  'United Arab Emirates','United Kingdom','United States','Uruguay','Uzbekistan','Vanuatu','Vatican City',
  'Venezuela','Vietnam','Yemen','Zambia','Zimbabwe'
];

const USER_RANGES = [
  '1–100',
  '101–1,000',
  '1,001–10,000',
  '10,000+',
];

const slideVariants: Variants = {
  enter: (direction: number) => ({
    y: direction > 0 ? 20 : -20,
    opacity: 0
  }),
  center: {
    y: 0,
    opacity: 1
  },
  exit: (direction: number) => ({
    y: direction < 0 ? 20 : -20,
    opacity: 0
  })
};

interface EnterpriseContactFormProps {
  id?: string;
}

interface EnterpriseFormData {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  country: string;
  users: string;
  details: string;
}

export default function EnterpriseContactForm({ id = "contact" }: EnterpriseContactFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<EnterpriseFormData>({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    country: '',
    users: '',
    details: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(2);
  const prevStep = () => setStep(1);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      const response = await fetch('/api/b2b', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit form.');
      }

      setIsSubmitted(true);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const isStep1Valid =
    formData.firstName.trim() &&
    formData.lastName.trim() &&
    formData.company.trim() &&
    formData.email.includes('@');

  const isStep2Valid =
    formData.country &&
    formData.users &&
    formData.details.trim();

  if (isSubmitted) {
    return (
      <section id={id} className="ent-contact-section">
        <div className="ent-apply-container" style={{ display: 'flex', justifyContent: 'center' }}>
          <motion.div
            className="ent-success-message"
            style={{ textAlign: 'center' }}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
            >
              <CheckCircle weight="fill" size={80} className="ent-success-icon" />
            </motion.div>
            <motion.h2
              className="ent-success-title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Request Received
            </motion.h2>
            <motion.p
              className="ent-success-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Thank you, <strong>{formData.firstName}</strong>. Our enterprise team will reach out to <strong>{formData.email}</strong> within 48 hours to discuss a tailored plan for <strong>{formData.company}</strong>.
            </motion.p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id={id} className="ent-contact-section">
      <div className="ent-apply-container">

        {/* Left Column: Context & Progress */}
        <div className="ent-apply-context-col">
          <h2 className="ent-apply-context-title">Contact Sales</h2>
          <p className="ent-apply-context-role">Tell us about your organization and we'll craft a tailored deployment plan.</p>

          <div className="ent-apply-progress-steps">
            <div className={`ent-progress-step ${step === 1 ? 'active' : 'completed'}`}>
              <div className="ent-progress-indicator">
                {step > 1 ? <CheckCircle weight="fill" size={24} /> : '1'}
              </div>
              <span>Organization Details</span>
            </div>
            <div className={`ent-progress-step ${step === 2 ? 'active' : ''}`}>
              <div className="ent-progress-indicator">2</div>
              <span>Deployment Scope</span>
            </div>
          </div>

          {/* Trust metrics below progress */}
          <div className="ent-form-trust">
            <div className="ent-form-trust-item">
              <span className="ent-form-trust-number">48 hr</span>
              <span className="ent-form-trust-label">response time</span>
            </div>
            <div className="ent-form-trust-item">
              <span className="ent-form-trust-number">Free</span>
              <span className="ent-form-trust-label">pilot program</span>
            </div>
          </div>
        </div>

        {/* Right Column: Multi-step Form */}
        <div className="ent-apply-form-col">
          <form onSubmit={step === 1 ? (e) => { e.preventDefault(); nextStep(); } : handleSubmit}>
            <AnimatePresence mode="wait" custom={step === 1 ? -1 : 1}>
              {step === 1 && (
                <motion.div
                  key="step1"
                  custom={1}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3 className="ent-apply-step-title">Organization Details</h3>

                  <div className="ent-form-row">
                    <div className="ent-form-group">
                      <label className="ent-form-label">First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        className="ent-form-input"
                        placeholder="e.g. Sarah"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="ent-form-group">
                      <label className="ent-form-label">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        className="ent-form-input"
                        placeholder="e.g. Ahmed"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="ent-form-group">
                    <label className="ent-form-label">Company / Institution</label>
                    <input
                      type="text"
                      name="company"
                      className="ent-form-input"
                      placeholder="e.g. Oxford University, LUMS, TechCorp Inc."
                      value={formData.company}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="ent-form-group">
                    <label className="ent-form-label">Work Email</label>
                    <input
                      type="email"
                      name="email"
                      className="ent-form-input"
                      placeholder="sarah@yourcompany.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="ent-apply-actions">
                    <button
                      type="submit"
                      className="btn-primary"
                      disabled={!isStep1Valid}
                    >
                      Continue <ArrowRight weight="bold" style={{ marginLeft: '8px' }} />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  custom={-1}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3 className="ent-apply-step-title">Deployment Scope</h3>

                  <div className="ent-form-row">
                    <div className="ent-form-group">
                      <label className="ent-form-label">Country</label>
                      <div className="ent-select-wrapper">
                        <select
                          name="country"
                          className="ent-form-select"
                          value={formData.country}
                          onChange={handleChange}
                          required
                        >
                          <option value="" disabled>Select country</option>
                          {COUNTRIES.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="ent-form-group">
                      <label className="ent-form-label">Number of Users</label>
                      <div className="ent-select-wrapper">
                        <select
                          name="users"
                          className="ent-form-select"
                          value={formData.users}
                          onChange={handleChange}
                          required
                        >
                          <option value="" disabled>Select range</option>
                          {USER_RANGES.map((r) => (
                            <option key={r} value={r}>{r}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="ent-form-group">
                    <label className="ent-form-label">Additional Details</label>
                    <textarea
                      name="details"
                      className="ent-form-textarea"
                      placeholder="How are you looking to use Edvay? Tell us about your goals, existing infrastructure, and timeline."
                      value={formData.details}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {errorMsg && (
                    <p style={{ color: '#FF4B4B', fontSize: '0.85rem', marginTop: '0.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                      {errorMsg}
                    </p>
                  )}

                  <div className="ent-apply-actions" style={{ justifyContent: 'space-between' }}>
                    <button type="button" className="btn-secondary" onClick={prevStep} disabled={loading}>
                      <ArrowLeft weight="bold" style={{ marginRight: '8px' }} />
                      Back
                    </button>
                    <button
                      type="submit"
                      className="btn-primary"
                      disabled={!isStep2Valid || loading}
                    >
                      {loading ? 'Submitting...' : 'Submit'} <PaperPlaneTilt weight="bold" style={{ marginLeft: '8px' }} />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>

      </div>
    </section>
  );
}
