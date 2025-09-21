
import React, { useState, useCallback } from 'react';
import { analyzeImage, enhanceImage } from './services/geminiService';
import { ImageUploader } from './components/ImageUploader';
import { ResultDisplay } from './components/ResultDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { SparklesIcon, EyeIcon } from './components/icons';
import type { AppState, ImageFile } from './types';
import { OperationType } from './types';


const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>({
    imageFile: null,
    prompt: '',
    isLoading: false,
    error: null,
    outputImage: null,
    outputText: null,
  });

  const handleImageUpload = (file: ImageFile) => {
    setAppState(prevState => ({
      ...prevState,
      imageFile: file,
      error: null,
      outputImage: null,
      outputText: null,
    }));
  };

  const handleOperation = useCallback(async (operation: OperationType) => {
    if (!appState.imageFile) {
      setAppState(prevState => ({ ...prevState, error: 'Please upload an image first.' }));
      return;
    }

    const { base64, mimeType } = appState.imageFile;
    const currentPrompt = appState.prompt;

    setAppState(prevState => ({
      ...prevState,
      isLoading: true,
      error: null,
      outputImage: null,
      outputText: null,
    }));

    try {
      if (operation === OperationType.ANALYZE) {
        const analysisPrompt = currentPrompt.trim() === '' ? 'Describe this image in detail.' : currentPrompt;
        const text = await analyzeImage(base64, mimeType, analysisPrompt);
        setAppState(prevState => ({ ...prevState, outputText: text }));
      } else if (operation === OperationType.ENHANCE) {
        if (currentPrompt.trim() === '') {
            throw new Error('Please provide a prompt describing the changes you want to make.');
        }
        const { imageUrl, text } = await enhanceImage(base64, mimeType, currentPrompt);
        setAppState(prevState => ({ ...prevState, outputImage: imageUrl, outputText: text }));
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setAppState(prevState => ({ ...prevState, error: `Operation failed: ${errorMessage}` }));
    } finally {
      setAppState(prevState => ({ ...prevState, isLoading: false }));
    }
  }, [appState.imageFile, appState.prompt]);

  return (
    <div className="min-h-screen bg-base-100 font-sans p-4 sm:p-6 lg:p-8">
      <main className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
            AI Image Enhancer & Analyzer
          </h1>
          <p className="mt-2 text-lg text-content-100">
            Upload an image and use AI to fix, modify, or understand it.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Control Panel */}
          <div className="bg-base-200 p-6 rounded-2xl shadow-lg flex flex-col gap-6 h-fit">
            <ImageUploader onImageUpload={handleImageUpload} />
            
            {appState.imageFile && (
              <>
                <div>
                  <label htmlFor="prompt" className="block text-sm font-medium text-content-200 mb-2">
                    Your Prompt
                  </label>
                  <textarea
                    id="prompt"
                    rows={4}
                    value={appState.prompt}
                    onChange={(e) => setAppState(prevState => ({ ...prevState, prompt: e.target.value }))}
                    placeholder="e.g., 'Add a sunset in the background' or 'What kind of flower is this?'"
                    className="w-full bg-base-300 border border-base-300 rounded-lg p-3 text-content-200 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-200"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => handleOperation(OperationType.ENHANCE)}
                    disabled={appState.isLoading}
                    className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-primary hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary disabled:bg-base-300 disabled:cursor-not-allowed transition-colors"
                  >
                    <SparklesIcon className="w-5 h-5 mr-2" />
                    Enhance Image
                  </button>
                  <button
                    onClick={() => handleOperation(OperationType.ANALYZE)}
                    disabled={appState.isLoading}
                    className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-secondary hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-secondary disabled:bg-base-300 disabled:cursor-not-allowed transition-colors"
                  >
                    <EyeIcon className="w-5 h-5 mr-2" />
                    Analyze Image
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Result Panel */}
          <div className="bg-base-200 p-6 rounded-2xl shadow-lg flex items-center justify-center min-h-[400px] lg:min-h-0">
            {appState.isLoading && <LoadingSpinner />}
            {!appState.isLoading && appState.error && (
              <div className="text-center text-red-400">
                <h3 className="text-lg font-semibold">Error</h3>
                <p>{appState.error}</p>
              </div>
            )}
            {!appState.isLoading && !appState.error && (
                <ResultDisplay outputImage={appState.outputImage} outputText={appState.outputText} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
