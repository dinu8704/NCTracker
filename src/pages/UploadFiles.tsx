import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import InteractiveTitle from '../components/InteractiveTitle';
import { Upload, File, X, CheckCircle } from 'lucide-react';

const UploadFiles = () => {
  const [dragActive, setDragActive] = useState(false);
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([
    { id: 1, name: 'document.pdf', size: '2.5 MB', status: 'completed' },
    { id: 2, name: 'image.jpg', size: '1.2 MB', status: 'uploading', progress: 65 },
  ]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="flex-1 p-4 sm:p-6 pt-20 sm:pt-24 overflow-y-auto">
          <div className="max-w-8xl mx-auto">
            <InteractiveTitle 
              icon={Upload}
              title="Upload Files"
              subtitle="Drag and drop files or click to browse"
              iconColor="text-green-600"
              iconBg="bg-green-50"
            />

            {/* Upload Area */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-8 mb-8">
              <div
                className={`border-2 border-dashed rounded-lg p-6 sm:p-12 text-center transition-colors ${
                  dragActive
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrag}
              >
                <Upload className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">
                  Drop files here or click to upload
                </h3>
                <p className="text-gray-600 mb-6 text-sm sm:text-base">
                  Support for a single or bulk upload. Strictly prohibit from uploading company data or other banned files.
                </p>
                <button className="bg-blue-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base">
                  Choose Files
                </button>
              </div>
            </div>

            {/* Upload Progress */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">Upload Progress</h2>
              <div className="space-y-4">
                {uploadedFiles.map((file) => (
                  <div key={file.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <File className="w-8 h-8 text-gray-500" />
                      <div>
                        <p className="font-medium text-gray-800">{file.name}</p>
                        <p className="text-sm text-gray-600">{file.size}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 w-full sm:w-auto">
                      {file.status === 'completed' ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <div className="flex items-center space-x-2 flex-1 sm:flex-none">
                          <div className="w-32 sm:w-32 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${file.progress}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600">{file.progress}%</span>
                        </div>
                      )}
                      <button className="text-gray-400 hover:text-red-500 ml-auto sm:ml-0">
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default UploadFiles;
