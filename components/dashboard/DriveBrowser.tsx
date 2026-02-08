
import React, { useState, useMemo, useEffect } from 'react';
import { CONFIG } from '../../config';
import type { GoogleDriveFile } from '../../types';
import { connectAndListFiles, connectAndShowFolderPicker } from '../../utils/googleApi';
import { Card, CardContent } from '../ui/Card';
import DriveEmbedModal from '../modals/DriveEmbedModal';

const FOLDER_ID_STORAGE_KEY = 'vcp_dashboard_drive_folder_id';

const DriveBrowser: React.FC = () => {
    const [files, setFiles] = useState<GoogleDriveFile[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<GoogleDriveFile | null>(null);
    const [folderId, setFolderId] = useState<string | null>(null);

    const isApiConfigured = useMemo(() => {
        return CONFIG.CLIENT_ID && !CONFIG.CLIENT_ID.includes('...') && 
               CONFIG.API_KEY && !CONFIG.API_KEY.includes('...');
    }, []);

    const handleConnect = async (currentFolderId: string) => {
        setIsLoading(true);
        setError(null);
        setFiles([]);

        try {
            const fileList = await connectAndListFiles(currentFolderId);
            setFiles(fileList);
        } catch (err: any) {
            setError(`Failed to connect or fetch files: ${err.message}. Check browser console and configuration.`);
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    
    // Load folder ID from localStorage or config on initial render, then fetch files.
    useEffect(() => {
        const storedFolderId = localStorage.getItem(FOLDER_ID_STORAGE_KEY);
        let initialFolderId: string | null = null;
        
        if (storedFolderId) {
            initialFolderId = storedFolderId;
        } else if (CONFIG.DRIVE_FOLDER_ID && !CONFIG.DRIVE_FOLDER_ID.includes('...')) {
            initialFolderId = CONFIG.DRIVE_FOLDER_ID;
        }
        
        setFolderId(initialFolderId);

        if (isApiConfigured && initialFolderId) {
            handleConnect(initialFolderId);
        }
    }, [isApiConfigured]);

    const handleSelectFolder = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const selectedFolderId = await connectAndShowFolderPicker();
            localStorage.setItem(FOLDER_ID_STORAGE_KEY, selectedFolderId);
            setFolderId(selectedFolderId);
            await handleConnect(selectedFolderId);
        } catch (err: any) {
             if (err.message !== 'Picker closed.') {
                setError(`Failed to select folder: ${err.message}.`);
             }
        } finally {
            setIsLoading(false);
        }
    };

    const FileItem: React.FC<{ file: GoogleDriveFile }> = ({ file }) => (
        <div 
            className="flex flex-col items-center p-4 border rounded-lg hover:bg-gray-100 hover:shadow-md cursor-pointer transition-all"
            onClick={() => setSelectedFile(file)}
        >
            <img src={file.iconLink} alt="" className="w-12 h-12" />
            <p className="mt-2 text-sm text-center text-gray-700 break-all" title={file.name}>
                {file.name}
            </p>
        </div>
    );

    const renderContent = () => {
        if (!isApiConfigured) {
            return (
                <div className="text-center py-10 px-6 bg-yellow-50 rounded-lg">
                    <h3 className="text-xl font-semibold text-yellow-800">Configuration Needed</h3>
                    <p className="mt-2 text-sm text-yellow-700">To enable Google Drive features, a developer must set the Google `API_KEY` and `CLIENT_ID` in the `config.ts` file.</p>
                </div>
            );
        }
        
        if (!folderId) {
            return (
                <div className="text-center py-16">
                    <h3 className="text-xl font-semibold text-gray-700">Connect to VCP Evidence Hub</h3>
                    <p className="mt-2 text-sm text-gray-500">Select the main Google Drive folder for the VCP Ethiopia project to begin.</p>
                    <div className="mt-6">
                        <button
                            onClick={handleSelectFolder}
                            disabled={isLoading}
                            className="bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 px-6 rounded-lg shadow disabled:bg-gray-400 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Opening Picker...' : 'Select Project Folder'}
                        </button>
                    </div>
                     {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
                </div>
            );
        }

        if (isLoading) {
             return (
                <div className="text-center py-16">
                    <h3 className="text-xl font-semibold text-gray-700">Connecting to Drive...</h3>
                    <p className="mt-2 text-sm text-gray-500">Fetching file list from your VCP Evidence Hub.</p>
                </div>
            );
        }

        if (error) {
             return (
                <div className="text-center py-16">
                    <h3 className="text-xl font-semibold text-red-700">Connection Failed</h3>
                    <p className="mt-2 text-sm text-red-500">{error}</p>
                    <div className="mt-6">
                        <button
                            onClick={() => handleConnect(folderId)}
                            className="bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 px-6 rounded-lg shadow"
                        >
                            Retry Connection
                        </button>
                    </div>
                </div>
             );
        }
        
        return (
            <div>
                <div className="flex justify-end mb-4">
                    <button
                        onClick={handleSelectFolder}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-1 px-3 rounded-lg shadow text-sm"
                    >
                        Change Folder
                    </button>
                </div>
                {files.length > 0 ? (
                     <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
                        {files.map(file => <FileItem key={file.id} file={file} />)}
                    </div>
                ) : (
                    <div className="text-center py-10">
                        <h3 className="text-lg font-semibold text-gray-700">Folder is Empty</h3>
                        <p className="mt-2 text-sm text-gray-500">This Google Drive folder does not contain any files.</p>
                    </div>
                )}
            </div>
        );
    };

    return (
        <Card>
            <CardContent>
                {renderContent()}
            </CardContent>
            {selectedFile && (
                <DriveEmbedModal file={selectedFile} onClose={() => setSelectedFile(null)} />
            )}
        </Card>
    );
};

export default DriveBrowser;