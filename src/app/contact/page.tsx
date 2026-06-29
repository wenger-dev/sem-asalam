"use client";

import React, { useState, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Send, 
  Phone, 
  Mail, 
  MapPin, 
  Upload, 
  X, 
  Check, 
  Building2, 
  Calendar, 
  DollarSign, 
  MessageSquare,
  Clock
} from "lucide-react";
import styles from "./page.module.css";

const servicesList = [
  "Website Development",
  "Mobile Applications",
  "Branding & Identity",
  "Interior Art & Design",
  "Landscape Design",
  "Printing Services"
];

const budgetRanges = [
  "Under 5M RWF",
  "5M - 10M RWF",
  "10M - 25M RWF",
  "25M - 50M RWF",
  "50M RWF+"
];

const timelines = [
  "Under 1 Month",
  "1 - 3 Months",
  "3 - 6 Months",
  "6+ Months"
];

function ContactForm() {
  const searchParams = useSearchParams();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [description, setDescription] = useState("");
  const [preferredContact, setPreferredContact] = useState("Email");
  const [selectedServices, setSelectedServices] = useState<string[]>(
    searchParams?.get("quote") === "true" ? ["Website Development"] : []
  );
  const [budgetRange, setBudgetRange] = useState("");
  const [timeline, setTimeline] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Handlers
  const handleServiceToggle = (service: string) => {
    setSelectedServices(prev => 
      prev.includes(service)
        ? prev.filter(s => s !== service)
        : [...prev, service]
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
  };

  return (
    <div className={styles.contactPage}>
      <div className={`${styles.intro} container`}>
        <span className={styles.sectionSubtitle}>Start a Project</span>
        <h1 className={styles.title}>Let's Build Something Great</h1>
        <p className={styles.desc}>
          Use our interactive project calculator below to specify your parameters, budget ranges, and requirements. Our engineering team will review and reply within 24 hours.
        </p>
      </div>

      <div className={`${styles.contactGrid} container`}>
        {/* Left Side Form */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {submitted ? (
            <div className={`${styles.formCard} ${styles.successCard}`}>
              <div className={styles.successIcon}>
                <Check size={32} />
              </div>
              <h2 className={styles.successTitle}>Inquiry Received!</h2>
              <p className={styles.successText}>
                Thank you for reaching out, {name}. Our creative solutions team is already reviewing your project parameters for {company || "your business"}. We will contact you via {preferredContact} shortly.
              </p>
              <button 
                onClick={() => setSubmitted(false)}
                className="btn-secondary"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.formCard}>
              {/* Step 1: Basic Info */}
              <h3 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>1</span>
                Contact Details
              </h3>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Your Name *</label>
                  <input 
                    type="text" 
                    required 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Pacifique Mugisha"
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Corporate Email *</label>
                  <input 
                    type="email" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. pmugisha@company.com"
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Phone Number</label>
                  <input 
                    type="tel" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +250 790 552 790"
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Company / Organization *</label>
                  <input 
                    type="text" 
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. BK Tech House"
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Business Type</label>
                  <select 
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className={styles.select}
                  >
                    <option value="">Select Company Scale</option>
                    <option value="Startup">Startup / Seed</option>
                    <option value="SME">SME / Growing</option>
                    <option value="Enterprise">Enterprise / Public Co</option>
                    <option value="Government">Government / NGO</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Preferred Contact Channel</label>
                  <select 
                    value={preferredContact}
                    onChange={(e) => setPreferredContact(e.target.value)}
                    className={styles.select}
                  >
                    <option value="Email">Email Address</option>
                    <option value="Phone Call">Direct Phone Call</option>
                    <option value="WhatsApp">WhatsApp Chat</option>
                    <option value="Google Meet">Video Consultation</option>
                  </select>
                </div>
              </div>

              {/* Step 2: Services */}
              <h3 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>2</span>
                Services Required
              </h3>
              <div className={styles.servicesGrid}>
                {servicesList.map(service => {
                  const isActive = selectedServices.includes(service);
                  return (
                    <div 
                      key={service}
                      onClick={() => handleServiceToggle(service)}
                      className={`${styles.serviceOption} ${isActive ? styles.serviceOptionActive : ""}`}
                    >
                      <div className={styles.checkbox}>
                        {isActive && <Check size={12} />}
                      </div>
                      <span className={styles.serviceOptionLabel}>{service}</span>
                    </div>
                  );
                })}
              </div>

              {/* Step 3: Budget and Timeline */}
              <h3 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>3</span>
                Project Parameters
              </h3>
              <div style={{ marginBottom: "28px" }}>
                <label className={styles.label} style={{ display: "block", marginBottom: "12px" }}>
                  Estimated Budget Range
                </label>
                <div className={styles.rangeGrid}>
                  {budgetRanges.map(range => (
                    <button
                      key={range}
                      type="button"
                      onClick={() => setBudgetRange(range)}
                      className={`${styles.rangeOption} ${budgetRange === range ? styles.rangeOptionActive : ""}`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: "36px" }}>
                <label className={styles.label} style={{ display: "block", marginBottom: "12px" }}>
                  Project Timeline
                </label>
                <div className={styles.rangeGrid}>
                  {timelines.map(time => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setTimeline(time)}
                      className={`${styles.rangeOption} ${timeline === time ? styles.rangeOptionActive : ""}`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 4: Description & Attachments */}
              <h3 className={styles.sectionTitle}>
                <span className={styles.sectionTitleNumber}>4</span>
                Project Scope & Files
              </h3>
              <div className={styles.formGrid}>
                <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                  <label className={styles.label}>Tell us about your project *</label>
                  <textarea 
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your design and engineering parameters. What are your primary goals?"
                    className={styles.textarea}
                  />
                </div>
                
                <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                  <label className={styles.label}>Attach Brief / Requirements File</label>
                  {file ? (
                    <div className={styles.selectedFileBar}>
                      <span className={styles.fileName}>{file.name}</span>
                      <button 
                        type="button" 
                        onClick={removeFile}
                        className={styles.removeFileBtn}
                        aria-label="Remove uploaded file"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className={styles.fileUploadContainer}
                    >
                      <Upload size={24} className={styles.uploadIcon} />
                      <span className={styles.uploadTitle}>Upload Brief / Specs Document</span>
                      <span className={styles.uploadDesc}>PDF, DOCX, ZIP or PNG up to 10MB</span>
                      <input 
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        style={{ display: "none" }}
                        accept=".pdf,.docx,.zip,.png,.jpg,.jpeg"
                      />
                    </div>
                  )}
                </div>
              </div>

              <button 
                type="submit" 
                className="btn-primary"
                style={{ width: "100%", padding: "16px" }}
              >
                Submit Project Inquiry
                <Send size={16} style={{ marginLeft: "10px" }} />
              </button>
            </form>
          )}
        </motion.div>

        {/* Right Side Sidebar */}
        <div className={styles.sidebar}>
          {/* Info Details */}
          <div className={styles.infoCard}>
            <h3 className={styles.sidebarTitle}>Contact Channels</h3>
            <div className={styles.contactList}>
              <div className={styles.contactItem}>
                <div className={styles.contactIconWrapper}>
                  <MapPin size={18} />
                </div>
                <div className={styles.contactDetails}>
                  <span className={styles.contactLabel}>Main creative studio</span>
                  <span className={styles.contactVal}>Kigali, Rwanda</span>
                </div>
              </div>
              
              <div className={styles.contactItem}>
                <div className={styles.contactIconWrapper}>
                  <Phone size={18} />
                </div>
                <div className={styles.contactDetails}>
                  <span className={styles.contactLabel}>Phone Support</span>
                  <span className={styles.contactVal}>+250 790 552 790 / +250 780 063 942</span>
                </div>
              </div>

              <div className={styles.contactItem}>
                <div className={styles.contactIconWrapper}>
                  <Mail size={18} />
                </div>
                <div className={styles.contactDetails}>
                  <span className={styles.contactLabel}>Inquiries & Careers</span>
                  <span className={styles.contactVal}>sem.asalamdesignltd@gmail.com</span>
                </div>
              </div>

              <div className={styles.contactItem}>
                <div className={styles.contactIconWrapper}>
                  <Clock size={18} />
                </div>
                <div className={styles.contactDetails}>
                  <span className={styles.contactLabel}>Studio Hours</span>
                  <span className={styles.contactVal}>Mon - Fri: 8:00 AM - 6:00 PM (GMT+2)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Google Map */}
          <div className={styles.mapCard}>
            <iframe
              title="SEM-ASALAM DESIGN Kigali Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15949.799786196238!2d30.057798939550785!3d-1.9404279000000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dca4294ca81cb1%3A0x1d4715fec34d2847!2sKigali%20City%20Tower!5e0!3m2!1sen!2srw!4v1700000000000!5m2!1sen!2srw"
              className={styles.mapFrame}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: "80px 0", textAlign: "center", color: "var(--text-secondary)" }}>Loading project calculator...</div>}>
      <ContactForm />
    </Suspense>
  );
}

