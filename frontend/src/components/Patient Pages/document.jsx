import React, { useState } from 'react';
import "../../App.css";

export function DocumentVault() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [activeDocModal, setActiveDocModal] = useState(null);
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [uploadForm, setUploadForm] = useState({ title: '', category: 'Lab Reports', provider: '', file: null });

    const [documents, setDocuments] = useState([
        {
            id: 'DOC-901',
            title: 'Full Blood Count & Lipid Profile',
            category: 'Lab Reports',
            date: '02 March 2026',
            provider: 'Asiri Central Diagnostic Lab',
            fileType: 'PDF',
            size: '1.4 MB',
            verified: true
        },
        {
            id: 'DOC-882',
            title: 'Wisdom Tooth Dental X-Ray (Panoramic)',
            category: 'Radiology',
            date: '17 July 2026',
            provider: 'Colombo Dental Hospital',
            fileType: 'DICOM/PNG',
            size: '4.8 MB',
            verified: true
        },
        {
            id: 'DOC-754',
            title: 'Dermatology Prescription Regimen',
            category: 'Prescriptions',
            date: '15 July 2026',
            provider: 'Dr. Priyantha Silva',
            fileType: 'PDF',
            size: '420 KB',
            verified: true
        },
        {
            id: 'DOC-620',
            title: 'Emergency Triage Summary & Tdap Shot',
            category: 'Discharge Summaries',
            date: '14 November 2025',
            provider: 'National Hospital ER Triage',
            fileType: 'PDF',
            size: '890 KB',
            verified: true
        }
    ]);

    const categories = ['All', 'Lab Reports', 'Prescriptions', 'Radiology', 'Discharge Summaries'];

    const handleUploadSubmit = (e) => {
        e.preventDefault();
        if (!uploadForm.title.trim()) return;
        const newDoc = {
            id: `DOC-${Math.floor(100 + Math.random() * 900)}`,
            title: uploadForm.title,
            category: uploadForm.category,
            date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }),
            provider: uploadForm.provider || 'Self-uploaded',
            fileType: uploadForm.file ? uploadForm.file.name.split('.').pop().toUpperCase() : 'PDF',
            size: uploadForm.file ? `${(uploadForm.file.size / (1024 * 1024)).toFixed(1)} MB` : '—',
            verified: false
        };
        setDocuments([newDoc, ...documents]);
        setUploadForm({ title: '', category: 'Lab Reports', provider: '', file: null });
        setShowUploadModal(false);
    };

    const filteredDocs = documents.filter(doc => {
        const matchesCategory = selectedCategory === 'All' || doc.category === selectedCategory;
        const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doc.provider.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ background: 'var(--surface)', padding: '24px', borderRadius: '14px', border: '1px solid var(--line)', boxShadow: 'var(--shadow)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', margin: 0, color: 'var(--ink)' }}>Document Vault</h2>
                        <p style={{ margin: '4px 0 0 0', fontSize: '13.5px', color: 'var(--ink-soft)' }}>
                            Encrypted digital medical documents, lab results, and radiological scans.
                        </p>
                    </div>
                    <button
                        onClick={() => setShowUploadModal(true)}
                        style={{
                            background: 'var(--primary)',
                            color: '#fff',
                            border: 'none',
                            padding: '10px 18px',
                            borderRadius: '10px',
                            fontWeight: 600,
                            fontSize: '13.5px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="17 8 12 3 7 8" />
                            <line x1="12" y1="3" x2="12" y2="15" />
                        </svg>
                        Upload Medical Document
                    </button>
                </div>

                {/* Filter & Search Bar */}
                <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                style={{
                                    border: '1px solid var(--line)',
                                    background: selectedCategory === cat ? 'var(--primary)' : 'var(--surface)',
                                    color: selectedCategory === cat ? '#fff' : 'var(--ink-soft)',
                                    padding: '6px 14px',
                                    borderRadius: '8px',
                                    fontSize: '13px',
                                    fontWeight: 500,
                                    cursor: 'pointer',
                                    transition: 'all 0.15s ease'
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <input
                        type="text"
                        placeholder="Search document title or provider..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            padding: '8px 14px',
                            border: '1.5px solid var(--line)',
                            borderRadius: '8px',
                            fontSize: '13.5px',
                            width: '260px',
                            background: '#F8FCFD'
                        }}
                    />
                </div>
            </div>

            {/* Document List Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
                {filteredDocs.map(doc => (
                    <div key={doc.id} style={{
                        background: 'var(--surface)',
                        border: '1px solid var(--line)',
                        borderRadius: '12px',
                        padding: '18px',
                        display: 'flex',
                        flexDirection: 'column',
                        justify: 'space-between',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
                    }}>
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--primary-dark)', background: 'var(--primary-tint)', padding: '2px 8px', borderRadius: '4px' }}>
                                    {doc.category}
                                </span>
                                <span style={{ fontSize: '12px', color: 'var(--ink-faint)', fontFamily: 'IBM Plex Mono, monospace' }}>
                                    {doc.date}
                                </span>
                            </div>

                            <h4 style={{ fontSize: '16px', margin: '10px 0 6px 0', color: 'var(--ink)' }}>{doc.title}</h4>
                            <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--ink-soft)' }}>
                                Provider: <strong>{doc.provider}</strong>
                            </p>
                        </div>

                        <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ fontSize: '12px', color: 'var(--ink-faint)' }}>
                                {doc.fileType} • {doc.size}
                            </div>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <button
                                    onClick={() => setActiveDocModal(doc)}
                                    style={{
                                        border: 'none',
                                        background: 'var(--primary-tint)',
                                        color: 'var(--primary-dark)',
                                        padding: '6px 12px',
                                        borderRadius: '6px',
                                        fontSize: '12px',
                                        fontWeight: 600,
                                        cursor: 'pointer'
                                    }}
                                >
                                    View
                                </button>
                                <button
                                    onClick={() => alert(`Downloading ${doc.title}...`)}
                                    style={{
                                        border: '1px solid var(--line)',
                                        background: 'var(--surface)',
                                        color: 'var(--ink)',
                                        padding: '6px 12px',
                                        borderRadius: '6px',
                                        fontSize: '12px',
                                        fontWeight: 600,
                                        cursor: 'pointer'
                                    }}
                                >
                                    Download
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Document Viewer Modal */}
            {activeDocModal && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.4)',
                    backdropFilter: 'blur(4px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 100
                }} onClick={() => setActiveDocModal(null)}>
                    <div style={{
                        background: '#fff',
                        borderRadius: '16px',
                        padding: '24px',
                        maxWidth: '500px',
                        width: '90%',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
                    }} onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)' }}>{activeDocModal.title}</h3>
                            <button onClick={() => setActiveDocModal(null)} style={{ border: 'none', background: 'transparent', fontSize: '20px', cursor: 'pointer' }}>&times;</button>
                        </div>
                        <div style={{ padding: '16px', background: '#F8FCFD', borderRadius: '10px', border: '1px solid var(--line)', fontSize: '13.5px' }}>
                            <p style={{ margin: '0 0 8px 0' }}><strong>Document ID:</strong> {activeDocModal.id}</p>
                            <p style={{ margin: '0 0 8px 0' }}><strong>Provider:</strong> {activeDocModal.provider}</p>
                            <p style={{ margin: '0 0 8px 0' }}><strong>Date:</strong> {activeDocModal.date}</p>
                            <p style={{ margin: '0 0 8px 0' }}><strong>Encrypted Hash:</strong> <code>0x8f392...a901e</code></p>
                            <p style={{ margin: 0, color: 'var(--primary-dark)', fontWeight: 600 }}>✓ Digitally Signed & Verified</p>
                        </div>
                        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                            <button onClick={() => setActiveDocModal(null)} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--line)', background: '#fff', cursor: 'pointer' }}>Close</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Upload Document Modal */}
            {showUploadModal && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.4)',
                    backdropFilter: 'blur(4px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 100
                }} onClick={() => setShowUploadModal(false)}>
                    <div style={{
                        background: '#fff',
                        borderRadius: '16px',
                        padding: '24px',
                        maxWidth: '460px',
                        width: '90%',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
                    }} onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)' }}>Upload Medical Document</h3>
                            <button onClick={() => setShowUploadModal(false)} style={{ border: 'none', background: 'transparent', fontSize: '20px', cursor: 'pointer' }}>&times;</button>
                        </div>

                        <form onSubmit={handleUploadSubmit} style={{ display: 'grid', gap: '14px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--ink-soft)', marginBottom: '6px', textTransform: 'uppercase' }}>Document Title</label>
                                <input
                                    type="text"
                                    required
                                    value={uploadForm.title}
                                    onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                                    placeholder="e.g. Cardiology Consultation Report"
                                    style={{ width: '100%', padding: '10px 14px', border: '1.5px solid var(--line)', borderRadius: '10px', fontSize: '13.5px', background: '#F8FCFD' }}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--ink-soft)', marginBottom: '6px', textTransform: 'uppercase' }}>Category</label>
                                <select
                                    value={uploadForm.category}
                                    onChange={(e) => setUploadForm({ ...uploadForm, category: e.target.value })}
                                    style={{ width: '100%', padding: '10px 14px', border: '1.5px solid var(--line)', borderRadius: '10px', fontSize: '13.5px', background: '#F8FCFD' }}
                                >
                                    {categories.filter(c => c !== 'All').map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--ink-soft)', marginBottom: '6px', textTransform: 'uppercase' }}>Provider / Facility</label>
                                <input
                                    type="text"
                                    value={uploadForm.provider}
                                    onChange={(e) => setUploadForm({ ...uploadForm, provider: e.target.value })}
                                    placeholder="e.g. Asiri Central Hospital"
                                    style={{ width: '100%', padding: '10px 14px', border: '1.5px solid var(--line)', borderRadius: '10px', fontSize: '13.5px', background: '#F8FCFD' }}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--ink-soft)', marginBottom: '6px', textTransform: 'uppercase' }}>File</label>
                                <input
                                    type="file"
                                    accept=".pdf,.png,.jpg,.jpeg,.dcm"
                                    onChange={(e) => setUploadForm({ ...uploadForm, file: e.target.files[0] || null })}
                                    style={{ width: '100%', fontSize: '13px' }}
                                />
                            </div>

                            <div style={{ marginTop: '6px', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                                <button type="button" onClick={() => setShowUploadModal(false)} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--line)', background: '#fff', cursor: 'pointer', fontSize: '13.5px' }}>Cancel</button>
                                <button type="submit" style={{ padding: '8px 18px', borderRadius: '8px', border: 'none', background: 'var(--primary)', color: '#fff', fontWeight: 600, cursor: 'pointer', fontSize: '13.5px' }}>Upload</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default DocumentVault;