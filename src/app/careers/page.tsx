"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, MapPin, Clock, Upload, Check, X, ArrowRight } from "lucide-react";
import { careersData } from "@/lib/data";
import styles from "./page.module.css";

export default function CareersPage() {
  const [activeJobId, setActiveJobId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeJob = careersData.find((job) => job.id === activeJobId);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCvFile(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setCvFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className={styles.careersPage}>
      <div className={`${styles.intro} container`}>
        <span className={styles.sectionSubtitle}>Join the Team</span>
        <h1 className={styles.title}>Build the Future with Us</h1>
        <p className={styles.desc}>
          We are always searching for elite creative thinkers and software engineers. Explore our active positions in Kigali, Rwanda below.
        </p>
      </div>

      <div className="container">
        <AnimatePresence mode="wait">
          {activeJobId ? (
            /* Application Form view */
            <motion.div
              key="apply-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={styles.applyFormCard}
            >
              <button 
                onClick={() => {
                  setActiveJobId(null);
                  setSubmitted(false);
                  setCvFile(null);
                }}
                className="btn-secondary"
                style={{ marginBottom: "24px", padding: "8px 16px" }}
              >
                Back to Openings
              </button>

              {submitted ? (
                <div className={styles.successCard}>
                  <div className={styles.successIcon}>
                    <Check size={28} />
                  </div>
                  <h2 className={styles.successTitle}>Application Submitted!</h2>
                  <p className={styles.successText}>
                    Thank you, {name}. We have successfully received your CV for the <strong>{activeJob?.title}</strong> role. Our recruitment directors will review and contact you via email shortly.
                  </p>
                  <button 
                    onClick={() => {
                      setActiveJobId(null);
                      setSubmitted(false);
                      setCvFile(null);
                    }}
                    className="btn-primary"
                  >
                    Return to Careers
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApply} className={styles.formGrid}>
                  <h3 className={styles.formTitle}>Apply for {activeJob?.title}</h3>
                  
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Full Name *</label>
                    <input 
                      type="text" 
                      required 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. pacifique Mugisha"
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Corporate Email Address *</label>
                    <input 
                      type="email" 
                      required 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. pmugisha@gmail.com"
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Why are you a fit for SEM-ASALAM? *</label>
                    <textarea 
                      required 
                      placeholder="Tell us about your portfolio achievements, design styles, or coding systems."
                      className={styles.textarea}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Attach CV / Portfolio Link *</label>
                    {cvFile ? (
                      <div className={styles.fileMeta}>
                        <span className={styles.fileName}>{cvFile.name}</span>
                        <button 
                          type="button" 
                          onClick={removeFile}
                          className={styles.removeFileBtn}
                          aria-label="Remove uploaded CV file"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <div 
                        onClick={() => fileInputRef.current?.click()}
                        className={styles.fileDrop}
                      >
                        <Upload size={20} style={{ display: "block", margin: "0 auto 8px auto", color: "var(--text-secondary)" }} />
                        <span className={styles.label} style={{ fontSize: "12px" }}>Upload CV (PDF up to 5MB)</span>
                        <input 
                          type="file"
                          required
                          ref={fileInputRef}
                          onChange={handleFileChange}
                          style={{ display: "none" }}
                          accept=".pdf"
                        />
                      </div>
                    )}
                  </div>

                  <button 
                    type="submit" 
                    className="btn-primary"
                    style={{ width: "100%", padding: "14px" }}
                  >
                    Submit Application
                  </button>
                </form>
              )}
            </motion.div>
          ) : (
            /* Open Positions list */
            <motion.div 
              key="job-list"
              className={styles.grid}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {careersData.map((job) => (
                <div key={job.id} className={styles.jobCard}>
                  <div className={styles.jobHeader}>
                    <div>
                      <h3 className={styles.jobTitle}>{job.title}</h3>
                      <div className={styles.jobMeta}>
                        <span className={styles.jobMetaItem}>{job.department}</span>
                        <span className={styles.jobMetaItem}>{job.location}</span>
                        <span className={styles.jobMetaItem}>{job.type}</span>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => setActiveJobId(job.id)}
                      className="btn-primary"
                      style={{ padding: "10px 20px", fontSize: "13px" }}
                    >
                      Apply Now
                      <ArrowRight size={14} style={{ marginLeft: "6px" }} />
                    </button>
                  </div>

                  <p className={styles.jobDescription}>{job.description}</p>

                  <div className={styles.sectionsSplit}>
                    <div className={styles.section}>
                      <h4 className={styles.sectionTitle}>Key Requirements</h4>
                      <ul className={styles.list}>
                        {job.requirements.map((req, i) => (
                          <li key={i} className={styles.listItem}>
                            <span className={styles.bulletDot} />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles.section}>
                      <h4 className={styles.sectionTitle}>Key Responsibilities</h4>
                      <ul className={styles.list}>
                        {job.responsibilities.map((resp, i) => (
                          <li key={i} className={styles.listItem}>
                            <span className={styles.bulletDot} />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
