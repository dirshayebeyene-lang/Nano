import React from 'react';

export const GoogleDriveIcon: React.FC = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.79982 15.3335L3.5 22.5002L7.96667 22.5002L12.2667 15.3335H7.79982Z" fill="#34A853"/>
        <path d="M13.8667 4.5H21L25.2 11.6667H17.0667L13.8667 4.5Z" fill="#FFC107"/>
        <path d="M17.0669 11.6667L21.0002 4.5H13.8669L11.5669 8.58333L14.7669 15.3333L12.2669 15.3333L9.06689 22.5H15.6002L17.0669 20.0833L19.3669 15.3333L17.0669 11.6667Z" fill="#4CAF50"/>
        <path d="M25.2001 11.6667L21.0001 22.5H15.6001L19.3668 15.3333L17.0668 11.6667H25.2001Z" fill="#FF9800"/>
        <path d="M9.06667 22.5L3.5 11.6667H11.5667L9.06667 22.5Z" fill="#2196F3"/>
        <path d="M3.5 11.6667L7.79999 4.5H13.8667L11.5667 8.58333L3.5 11.6667Z" fill="#1976D2"/>
    </svg>
);

export const DocIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M14,2H6A2,2,0,0,0,4,4V20A2,2,0,0,0,6,22H18A2,2,0,0,0,20,20V8L14,2M13,9V3.5L18.5,9H13Z" /></svg>
);

export const SheetIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M14,2H6A2,2,0,0,0,4,4V20A2,2,0,0,0,6,22H18A2,2,0,0,0,20,20V8L14,2M13,15V18H10V15H13M13,11V14H10V11H13M13,9V3.5L18.5,9H13M8,11H10V14H8V11M8,15H10V18H8V15Z" /></svg>
);

export const SlideIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M14,2H6A2,2,0,0,0,4,4V20A2,2,0,0,0,6,22H18A2,2,0,0,0,20,20V8L14,2M13,9V3.5L18.5,9H13M10,12H14V16H10V12Z" /></svg>
);

export const FolderIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M10,4H4C2.89,4,2,4.89,2,6V18A2,2,0,0,0,4,20H20A2,2,0,0,0,22,18V8C22,6.89,21.1,6,20,6H12L10,4Z" /></svg>
);

export const FileIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2,0,0,1,18,22H6C4.89,22,4,21.1,4,20V4C4,2.89,4.89,2,6,2Z" /></svg>
);

export const GearIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"/>
    </svg>
);