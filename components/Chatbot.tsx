import React, { useState, useEffect, useRef } from 'react';
import { CreditProfile, BusinessCreditProfile, ChatMessage } from '../types';
import { getChatResponse } from '../services/geminiService';
import { MicrophoneIcon } from './icons';

// --- Voice Recognition Setup ---
const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
let recognition: any | null = null;
if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.lang = 'en-IN';
  recognition.interimResults = false;
}

interface ChatbotProps {
  profile: CreditProfile | BusinessCreditProfile;
  profileType: 'personal' | 'business';
  title: string;
  titleIcon: React.ReactNode;
  initialMessage: string;
}

const Chatbot: React.FC<ChatbotProps> = ({ profile, profileType, title, titleIcon, initialMessage }) => {
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [placeholder, setPlaceholder] = useState('Ask a question...');
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setChatHistory([
      { id: 'initial', sender: 'ai', text: initialMessage }
    ]);
  }, [initialMessage]);

  useEffect(() => {
    // Scroll to the bottom of the chat container when a new message is added
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatHistory]);
  
  const speak = (text: string) => {
    if (!('speechSynthesis' in window) || !text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const messageText = userInput.trim();
    if (!messageText || isLoading) return;

    const newUserMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: messageText,
    };

    setChatHistory(prev => [...prev, newUserMessage]);
    setUserInput('');
    setIsLoading(true);

    try {
      const aiResponseText = await getChatResponse(profile, profileType, [...chatHistory, newUserMessage], messageText);
      const newAiMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: aiResponseText,
      };
      setChatHistory(prev => [...prev, newAiMessage]);
      speak(aiResponseText);
    } catch (error) {
      console.error("Chatbot error:", error);
      const errorMessage: ChatMessage = {
        id: `ai-error-${Date.now()}`,
        sender: 'ai',
        text: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment.",
      };
      setChatHistory(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleListening = () => {
    if (!recognition || isLoading) return;

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      window.speechSynthesis.cancel();
      setIsListening(true);
      recognition.start();

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setUserInput(transcript);
      };
      recognition.onerror = (event: any) => {
        console.warn('Speech recognition event:', event.error);
        if (event.error === 'no-speech' || event.error === 'audio-capture') {
            setPlaceholder("Sorry, I couldn't hear you. Please try again.");
            // Reset placeholder after a few seconds
            setTimeout(() => setPlaceholder('Ask a question...'), 3000);
        }
      };
      recognition.onend = () => setIsListening(false);
    }
  };

  return (
    <>
      <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
        {titleIcon}
        {title}
      </h2>
      
      <div ref={chatContainerRef} className="flex-grow bg-gray-50 rounded-lg p-4 overflow-y-auto text-gray-700 text-sm h-96 mb-4 flex flex-col space-y-3">
        {chatHistory.map(msg => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs md:max-w-md lg:max-w-sm rounded-xl px-4 py-2 ${msg.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-800'}`}>
              <p>{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="bg-gray-200 rounded-xl px-4 py-2 flex items-center space-x-2">
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
             </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
        <button
          type="button"
          onClick={handleToggleListening}
          disabled={!recognition || isLoading}
          className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isListening ? 'bg-red-500' : 'bg-gray-200 hover:bg-gray-300'} disabled:bg-gray-100`}
          aria-label={isListening ? 'Stop listening' : 'Start listening'}
        >
          <MicrophoneIcon className={`w-5 h-5 ${isListening ? 'text-white' : 'text-gray-600'}`} />
        </button>
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder={placeholder}
          disabled={isLoading}
          className="flex-grow w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-gray-100"
        />
        <button
          type="submit"
          disabled={isLoading || !userInput.trim()}
          className="flex-shrink-0 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center hover:bg-indigo-700 disabled:bg-indigo-300"
          aria-label="Send message"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
          </svg>
        </button>
      </form>
    </>
  );
};

export default Chatbot;