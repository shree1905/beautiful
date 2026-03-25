import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Trash2, Download } from 'lucide-react';

const Gallery = ({ capturedImages, onDeleteImage, onClearAll, onClose }) => {
    const [selectedImage, setSelectedImage] = useState(null);

    const downloadImage = (img) => {
        const link = document.createElement('a');
        link.href = img.src;
        link.download = img.name;
        link.click();
    };

    return (
        <motion.div
            drag
            dragMomentum={false}
            style={{
                width: '600px',
                background: 'rgba(30, 30, 50, 0.95)',
                backdropFilter: 'blur(10px)',
                border: '2px solid rgba(0, 255, 0, 0.3)',
                borderRadius: '15px',
                position: 'absolute',
                top: '20%',
                left: '25%',
                zIndex: 100,
                overflow: 'hidden',
                boxShadow: '0 0 20px rgba(0, 255, 0, 0.2)'
            }}
        >
            {/* Title Bar */}
            <div
                style={{
                    background: '#1a1a2e',
                    padding: '12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: '2px solid rgba(0, 255, 0, 0.3)'
                }}
            >
                <span style={{ color: '#0f0', fontWeight: 'bold', fontSize: '14px', fontFamily: 'monospace' }}>
                    📁 NUISANCE_GALLERY.exe
                </span>
                <X
                    size={20}
                    onClick={onClose}
                    style={{ cursor: 'pointer', color: '#ff4444' }}
                />
            </div>

            {/* Gallery Content */}
            <div style={{ padding: '20px', maxHeight: '500px', overflowY: 'auto' }}>
                {capturedImages.length === 0 ? (
                    <div
                        style={{
                            textAlign: 'center',
                            padding: '40px 20px',
                            color: '#0f0',
                            fontFamily: 'monospace'
                        }}
                    >
                        <p style={{ fontSize: '16px', marginBottom: '10px' }}>📸 NO IMAGES CAPTURED</p>
                        <p style={{ fontSize: '12px', color: '#0a0' }}>Open the camera to create nuisance images</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '15px' }}>
                        {capturedImages.map((img) => (
                            <motion.div
                                key={img.id}
                                whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(0, 255, 0, 0.6)' }}
                                onClick={() => setSelectedImage(img)}
                                style={{
                                    borderRadius: '8px',
                                    overflow: 'hidden',
                                    border: '2px solid rgba(0, 255, 0, 0.4)',
                                    cursor: 'pointer',
                                    position: 'relative',
                                    aspectRatio: '1',
                                    background: '#0a0a1a'
                                }}
                            >
                                <img
                                    src={img.src}
                                    alt={img.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                                <div
                                    style={{
                                        position: 'absolute',
                                        bottom: 0,
                                        left: 0,
                                        right: 0,
                                        background: 'rgba(0, 0, 0, 0.8)',
                                        padding: '6px',
                                        fontSize: '10px',
                                        color: '#0f0',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        whiteSpace: 'nowrap',
                                        fontFamily: 'monospace'
                                    }}
                                >
                                    {img.name}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>

            {/* Selected Image Preview */}
            {selectedImage && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0, 0, 0, 0.9)',
                        zIndex: 1000,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                    onClick={() => setSelectedImage(null)}
                >
                    <motion.div
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        style={{
                            background: '#1a1a2e',
                            border: '2px solid rgba(0, 255, 0, 0.5)',
                            borderRadius: '10px',
                            padding: '20px',
                            maxWidth: '80vw',
                            maxHeight: '80vh',
                            position: 'relative'
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={selectedImage.src}
                            alt={selectedImage.name}
                            style={{ maxWidth: '100%', maxHeight: '100%', borderRadius: '8px' }}
                        />
                        <div
                            style={{
                                display: 'flex',
                                gap: '10px',
                                marginTop: '15px',
                                justifyContent: 'center'
                            }}
                        >
                            <button
                                onClick={() => {
                                    downloadImage(selectedImage);
                                    setSelectedImage(null);
                                }}
                                style={{
                                    padding: '8px 16px',
                                    background: '#00aa00',
                                    color: '#000',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    fontWeight: 'bold',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '5px'
                                }}
                            >
                                <Download size={16} /> DOWNLOAD
                            </button>
                            <button
                                onClick={() => {
                                    onDeleteImage(selectedImage.id);
                                    setSelectedImage(null);
                                }}
                                style={{
                                    padding: '8px 16px',
                                    background: '#ff0000',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    fontWeight: 'bold',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '5px'
                                }}
                            >
                                <Trash2 size={16} /> DELETE
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}

            {/* Bottom Controls */}
            {capturedImages.length > 0 && (
                <div
                    style={{
                        background: '#1a1a2e',
                        borderTop: '2px solid rgba(0, 255, 0, 0.3)',
                        padding: '12px',
                        display: 'flex',
                        gap: '10px'
                    }}
                >
                    <button
                        onClick={onClearAll}
                        style={{
                            flex: 1,
                            padding: '10px',
                            background: '#ff0000',
                            color: '#fff',
                            border: '1px solid #ff4444',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            fontSize: '12px'
                        }}
                    >
                        DELETE ALL ({capturedImages.length})
                    </button>
                </div>
            )}
        </motion.div>
    );
};

export default Gallery;