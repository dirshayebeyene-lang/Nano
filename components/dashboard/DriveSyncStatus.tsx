import React from 'react';
import type { GoogleDriveFile } from '../../types';
import { Card, CardContent } from '../ui/Card';
import { DocIcon, SheetIcon, SlideIcon, FolderIcon, FileIcon } from '../../icons';

interface DriveSyncStatusProps {
  files: GoogleDriveFile[];
}

const getFileIcon = (mimeType: string) => {
    const className = "w-5 h-5 mr-3 text-gray-500 flex-shrink-0";
    if (mimeType.includes('spreadsheet')) return <SheetIcon className={className} />;
    if (mimeType.includes('document')) return <DocIcon className={className} />;
    if (mimeType.includes('presentation')) return <SlideIcon className={className} />;
    if (mimeType.includes('folder')) return <FolderIcon className={className} />;
    return <FileIcon className={className} />;
}

const getStatusBadge = (status: GoogleDriveFile['status']) => {
    switch (status) {
        case 'queued':
            return <span className="ml-4 px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Queued for processing</span>;
        case 'downloading':
            return <span className="ml-4 px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">Downloading...</span>;
        case 'failed':
             return <span className="ml-4 px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">Failed</span>;
        default:
            return null;
    }
}

const DriveSyncStatus: React.FC<DriveSyncStatusProps> = ({ files }) => {
  return (
    <Card>
      <CardContent className="p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-2">Selected Drive Files Status</h3>
        <ul className="space-y-1">
            {files.map(file => (
                <li key={file.id} className="p-2 rounded-md hover:bg-gray-50 text-sm">
                    <div className="flex items-center">
                        {getFileIcon(file.mimeType)}
                        <span className="flex-grow truncate" title={file.name}>
                            {file.name}
                        </span>
                        {getStatusBadge(file.status)}
                    </div>
                    {file.status === 'failed' && file.error && (
                        <p className="text-xs text-red-600 ml-8 truncate" title={file.error}>
                           Error: {file.error}
                        </p>
                    )}
                </li>
            ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default DriveSyncStatus;