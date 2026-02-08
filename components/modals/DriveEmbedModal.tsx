
import React from 'react';
import type { GoogleDriveFile } from '../../types';

interface DriveEmbedModalProps {
    file: GoogleDriveFile;
    onClose: () => void;
}

const getEmbedUrl = (file: GoogleDriveFile): string => {
    if (file.mimeType?.includes('google-apps.document')) {
        return `https://docs.google.com/document/d/${file.id}/preview`;
    }
    if (file.mimeType?.includes('google-apps.spreadsheet')) {
        return `https://docs.google.com/spreadsheets/d/${file.id}/preview`;
    }
    if (file.mimeType?.includes('google-apps.presentation')) {
        return `https://docs.google.com/presentation/d/${file.id}/preview`;
    }
    // For PDFs, images, and other viewable files, this is a common preview URL.
    // It is more reliable for embedding than webViewLink.
    return `https://drive.google.com/file/d/${file.id}/preview`;
};

const DriveEmbedModal: React.FC<DriveEmbedModalProps> = ({ file, onClose }) => {
    const embedUrl = getEmbedUrl(file);
    const viewUrl = file.webViewLink || file.url;

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4" 
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-lg shadow-2xl w-full h-full max-w-6xl flex flex-col" 
                onClick={e => e.stopPropagation()}
            >
                <div className="p-4 border-b flex justify-between items-center flex-shrink-0">
                    <h2 className="text-lg font-bold text-gray-800 truncate pr-4" title={file.name}>{file.name}</h2>
                    <div className="flex items-center space-x-4">
                         {viewUrl && (
                            <a href={viewUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-teal-600 hover:text-teal-800 font-semibold">
                                Open in New Tab
                            </a>
                        )}
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>
                </div>

                <div className="flex-grow bg-gray-200">
                    <iframe
                        src={embedUrl}
                        className="w-full h-full border-0"
                        title={file.name}
                        allow="fullscreen"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default DriveEmbedModal;