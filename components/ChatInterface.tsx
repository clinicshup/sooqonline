import React, { useState, useRef, useEffect } from 'react';
import { Message, User } from '../types';
import { Send, Shield } from 'lucide-react';

interface ChatInterfaceProps {
  currentUser: User;
  otherUserName: string;
  messages: Message[];
  onSendMessage: (content: string) => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ currentUser, otherUserName, messages, onSendMessage }) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    onSendMessage(newMessage);
    setNewMessage('');
  };

  return (
    <div className="flex flex-col h-[400px] bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
      {/* Chat Header */}
      <div className="bg-white p-3 border-b border-gray-200 flex justify-between items-center shadow-sm">
        <div>
            <h4 className="font-medium text-gray-900">{otherUserName}</h4>
            <p className="text-xs text-green-600 flex items-center">
                <span className="h-2 w-2 rounded-full bg-green-500 mr-1"></span>
                Online
            </p>
        </div>
        <div className="flex items-center text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
            <Shield className="h-3 w-3 mr-1" />
            Secure Chat
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
            <div className="text-center text-gray-400 mt-10">
                <p>Start the conversation securely.</p>
                <p className="text-xs">No need to share your phone number immediately.</p>
            </div>
        ) : (
            messages.map((msg) => {
                const isMe = msg.senderId === currentUser.id;
                return (
                    <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] px-4 py-2 rounded-lg text-sm ${
                            isMe 
                            ? 'bg-blue-600 text-white rounded-br-none' 
                            : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm'
                        }`}>
                            <p>{msg.content}</p>
                            <p className={`text-[10px] mt-1 text-right ${isMe ? 'text-blue-200' : 'text-gray-400'}`}>
                                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                        </div>
                    </div>
                );
            })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSend} className="bg-white p-3 border-t border-gray-200 flex items-center gap-2">
        <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Write a message..."
            className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
        />
        <button 
            type="submit" 
            disabled={!newMessage.trim()}
            className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
            <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
};

export default ChatInterface;