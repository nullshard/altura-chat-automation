'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { iconMap } from '@/lib/iconMapping';
import {
  AudioLines,
  Link2,
  LucideImage,
  Pencil,
  Send,
  Sparkles,
  X,
  Paperclip,
  Mic,
} from 'lucide-react';
import { agentsApi } from '@/lib/api';

interface Agent {
  id: string;
  name: string;
  description: string;
  model: string;
  memory: string;
  tools: string;
  icon: string;
  instructions: string;
  toolsInstructions: string;
  response: string;
  createdAt: Date;
}

interface TestAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  agent: Agent | null;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  image?: string; // optional image preview
}

export default function TestAgentModal({ isOpen, onClose, agent }: TestAgentModalProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Reset chat when modal opens with a new agent
  useEffect(() => {
    if (isOpen && agent) {
      setMessages([
        {
          id: 'welcome',
          role: 'assistant',
          content: `Hello! I'm ${agent.name}. How can I help you today?`,
          timestamp: new Date(),
        },
      ]);
      setInputValue('');
      setSelectedImage(null);
      setImagePreview(null);
      setShowBanner(true);
    }
  }, [isOpen, agent]);

  const handleSendMessage = async () => {
    if ((!inputValue.trim() && !selectedImage) || isLoading || !agent) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
      image: imagePreview || undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setSelectedImage(null);
    setImagePreview(null);
    setIsLoading(true);

    try {
      // Trigger real backend execution (which in turn triggers n8n)
      const execution = await agentsApi.execute({
        agentType: agent.id,
        input: {
          query: userMessage.content,
          image: userMessage.image ?? null,
          agentId: agent.id,
          agentName: agent.name,
        },
      });

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content:
          execution?.output ??
          `Execution started for ${agent.name}. Execution ID: ${execution?.id ?? 'unknown'}.`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error: any) {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content:
          error?.response?.data?.message ??
          'Failed to execute agent. Please try again or check the logs.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Image upload handler
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerImageUpload = () => {
    fileInputRef.current?.click();
  };

  // Audio upload handler (simulated)
  const handleAudioUpload = () => {
    // In a real app, you'd open a file picker or start recording
    alert('Audio upload is not implemented in this demo.');
  };

  // Left button handlers (placeholders)
  const handlePencilClick = () => {
    alert('Edit mode clicked – you could enable editing of the last message here.');
  };

  const handleLinkClick = () => {
    alert('Attach link – you could open a dialog to paste a URL.');
  };

  const handleSparklesClick = () => {
    alert('AI suggestions – you could show a list of suggested prompts.');
  };

  const removeImagePreview = () => {
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  if (!isOpen || !agent) return null;

  return (
    <div className="flex flex-col h-full">
      {/* Agent Header */}
      <div className="flex justify-center flex-col items-center gap-3 p-4 border-b border-gray-200">
        <div className="w-10 h-10 relative rounded-lg overflow-hidden bg-gray-100">
          {agent.icon && iconMap[agent.icon] ? (
            <Image
              src={iconMap[agent.icon]}
              alt={agent.name}
              width={40}
              height={40}
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-500">
              {agent.name.charAt(0)}
            </div>
          )}
        </div>
        <div>
          <h3 className="font-bold text-center text-gray-900 text-2xl">{agent.name}</h3>
          <p className="text-center text-sm text-gray-600">
            Get Started by Script a task and chat can do the rest.
            <br /> Not sure where to start?
          </p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg px-4 py-2 ${
                message.role === 'user'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-800'
              }`}
            >
              {message.image && (
                <div className="mb-2">
                  <img
                    src={message.image}
                    alt="Uploaded"
                    className="max-w-full max-h-40 rounded object-cover"
                  />
                </div>
              )}
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              <p className="text-xs mt-1 opacity-70">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 rounded-lg px-4 py-2">
              <div className="flex gap-1">
                <span
                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: '0ms' }}
                />
                <span
                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: '150ms' }}
                />
                <span
                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: '300ms' }}
                />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 p-4">
        <div
          className={`border rounded-xl p-1 transition-all ${
            isFocused ? 'border-green-500 ring-1 ring-green-500' : 'border-gray-200'
          }`}
        >
          {/* Dismissible Banner */}
          {showBanner && (
            <div className="bg-[#22C55E] text-white px-4 py-2 rounded-lg flex items-center justify-between mb-1">
              <p className="text-sm">
                By select a feature, it will make you goal easily to achieve
              </p>
              <button onClick={() => setShowBanner(false)}>
                <X className="w-4 h-4 opacity-70 hover:opacity-100" />
              </button>
            </div>
          )}

          {/* Image preview inside input area */}
          {imagePreview && (
            <div className="relative inline-block m-2">
              <img
                src={imagePreview}
                alt="Preview"
                className="h-16 w-16 object-cover rounded-lg border"
              />
              <button
                onClick={removeImagePreview}
                className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          )}

          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyDown={handleKeyDown}
            placeholder="Write your message ..."
            className="w-full resize-none p-3 text-sm focus:outline-none"
            rows={3}
            disabled={isLoading}
          />

          <div id="buttonsArea" className="flex justify-between items-center px-2 pb-2">
            <div id="lefts" className="flex items-center gap-3">
              <div className="flex items-center gap-1 border border-green-200 bg-green-50 px-2 py-0.5 rounded-full">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span className="text-[10px] font-medium text-green-700">Speed</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <button onClick={handlePencilClick} className="hover:text-gray-600">
                  <Pencil className="w-4 h-4" />
                </button>
                <button onClick={handleLinkClick} className="hover:text-gray-600">
                  <Link2 className="w-4 h-4" />
                </button>
                <button onClick={handleSparklesClick} className="hover:text-gray-600">
                  <Sparkles className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 text-gray-400">
              <div className="flex items-center gap-2">
                <button onClick={triggerImageUpload} className="hover:text-gray-600">
                  <LucideImage className="w-5 h-5" />
                </button>
                <button onClick={handleAudioUpload} className="hover:text-gray-600">
                  <AudioLines className="w-5 h-5" />
                </button>
                {/* Hidden file input for image upload */}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />
              </div>
              <div className="h-4 w-[1px] bg-gray-300" />
              <button
                onClick={handleSendMessage}
                disabled={isLoading || (!inputValue.trim() && !selectedImage)}
                className="disabled:opacity-40"
              >
                <Send className="w-5 h-5 text-[#22C55E] fill-current" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
