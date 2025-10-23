import React from "react";
import { X } from "lucide-react";

const FeedbackModal = ({ candidate, feedback, setFeedback, onClose, onSubmit }) => {
  if (!candidate) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
        >
          <X size={20} />
        </button>

        <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b border-gray-300 pb-2">
          Submit Feedback
        </h2>

        <div className="mb-3">
          <p className="text-sm text-gray-600">Candidate</p>
          <p className="font-medium text-gray-800">{candidate.name}</p>
        </div>

        <div className="mb-3">
          <p className="text-sm text-gray-600">Position</p>
          <p className="font-medium text-gray-800">{candidate.position}</p>
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-1">Feedback</p>
          <textarea
            className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-400 outline-none"
            rows={4}
            placeholder="Enter your feedback here..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />
        </div>

        <div className="flex justify-end gap-8">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm bg-gray-200 rounded-md hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={onSubmit}
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Submit Feedback
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackModal;
