
import React from 'react';

interface ResultDisplayProps {
  outputImage: string | null;
  outputText: string | null;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ outputImage, outputText }) => {
  if (!outputImage && !outputText) {
    return (
      <div className="text-center text-content-100">
        <h3 className="text-xl font-semibold">Your results will appear here</h3>
        <p className="mt-2">Upload an image and provide a prompt to get started.</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col gap-4 items-center justify-center">
      {outputImage && (
        <div className="w-full max-w-lg aspect-square rounded-lg overflow-hidden shadow-md">
          <img src={outputImage} alt="AI generated result" className="w-full h-full object-contain" />
        </div>
      )}
      {outputText && (
        <div className="w-full max-w-lg bg-base-100 p-4 rounded-lg">
          <p className="text-content-200 whitespace-pre-wrap">{outputText}</p>
        </div>
      )}
    </div>
  );
};
