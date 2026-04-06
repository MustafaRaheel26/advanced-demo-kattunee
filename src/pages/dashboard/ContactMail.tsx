import React, { useState } from 'react';
import { Button } from '../../components/Button';
import { Mail, Search, Plus, Send, Trash2, Clock, User, Filter, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export const ContactMail: React.FC = () => {
  const [selectedId, setSelectedId] = useState(1);
  const [activeTab, setActiveTab] = useState('All');

  const messages = [
    {
      id: 1,
      sender: 'Support Team',
      subject: 'Order Update: ORD-1001',
      preview: 'Your order ORD-1001 has been processed and is now ready for shipping...',
      content: 'Hello cnfinds,\n\nYour order ORD-1001 has been processed and is now ready for shipping. Please review your shipping address and confirm the details.\n\nBest regards,\nKatune Support Team',
      date: '2024-03-20',
      time: '14:30',
      unread: false,
      status: 'Completed',
      type: 'Orders',
      enquiryNo: 'ENQ-20240320-001'
    },
    {
      id: 2,
      sender: 'System Notification',
      subject: 'Account Verified',
      preview: 'Your account has been verified successfully. You can now enjoy full access...',
      content: 'Congratulations!\n\nYour account has been verified successfully. You can now enjoy full access to all our features including priority shipping and exclusive discounts.\n\nThank you for choosing Katune.',
      date: '2024-03-18',
      time: '09:15',
      unread: true,
      status: 'Completed',
      type: 'Others',
      enquiryNo: 'ENQ-20240318-005'
    },
    {
      id: 3,
      sender: 'Order Update',
      subject: 'ORD-1003 in Warehouse',
      preview: 'ORD-1003 is now in our warehouse. You can check the QC photos in your dashboard...',
      content: 'Hi there,\n\nGood news! Your order ORD-1003 has arrived at our warehouse. We have uploaded the QC photos for your review. Please check them and let us know if everything looks correct.\n\nCheers!',
      date: '2024-03-15',
      time: '11:45',
      unread: false,
      status: 'Processing',
      type: 'Packages',
      enquiryNo: 'ENQ-20240315-012'
    },
  ];

  const selectedMessage = messages.find(m => m.id === selectedId) || messages[0];

  return (
    <div className="h-full lg:h-[calc(100vh-12rem)] flex flex-col space-y-4 lg:space-y-6 pb-20 lg:pb-0">
      {/* Mobile Header */}
      <div className="lg:hidden space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-black text-zinc-900">Enquiries</h2>
            <div className="relative">
              <span className="text-sm font-bold text-zinc-400">Reviews</span>
              <span className="absolute -right-6 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-primary px-1 text-[8px] font-bold text-white">99+</span>
            </div>
          </div>
          <Button size="sm" className="h-9 rounded-full px-4 font-black bg-primary">
            <Plus className="mr-1 h-4 w-4" />
            NEW
          </Button>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Please enter enquiry number" 
              className="h-10 w-full rounded-xl bg-zinc-100 pl-10 pr-4 text-xs font-bold outline-none focus:bg-white focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-500">
            <Filter className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center gap-6 border-b border-zinc-100 overflow-x-auto no-scrollbar">
          {['All', 'Orders', 'Packages', 'Others'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative whitespace-nowrap pb-3 text-xs font-bold transition-all ${
                activeTab === tab ? 'text-primary' : 'text-zinc-400'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div layoutId="activeEnquiryTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Header */}
      <div className="hidden lg:flex items-center justify-between">
        <h2 className="text-2xl font-black text-zinc-900">Contact / Mail</h2>
        <Button className="h-11 rounded-xl px-6 font-black bg-primary">
          <Plus className="mr-2 h-5 w-5" />
          COMPOSE
        </Button>
      </div>
      
      {/* Mobile Message List */}
      <div className="lg:hidden space-y-4">
        {messages.filter(m => activeTab === 'All' || m.type === activeTab).map((msg) => (
          <div key={msg.id} className="rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm active:scale-[0.98] transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{msg.enquiryNo}</span>
              <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${
                msg.status === 'Completed' ? 'bg-orange-100 text-orange-600' : 'bg-primary/10 text-primary'
              }`}>
                {msg.status}
              </span>
            </div>
            
            <div className="flex gap-3">
              <div className="h-12 w-12 flex-shrink-0 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-400">
                <User className="h-6 w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-black text-zinc-900 truncate">{msg.subject}</h4>
                <p className="text-xs text-zinc-500 line-clamp-2 mt-1 leading-relaxed">{msg.preview}</p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[8px] font-black text-orange-600 uppercase tracking-widest">{msg.type}</span>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-zinc-400">
                      <MessageSquare className="h-3 w-3" />
                      <span>Agent: System</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-zinc-400">{msg.date}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop View */}
      <div className="hidden lg:flex flex-1 overflow-hidden rounded-[2rem] border border-zinc-100 bg-white shadow-sm">
        {/* Sidebar */}
        <div className="w-80 border-r border-zinc-100 flex flex-col">
          <div className="p-6 border-b border-zinc-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input 
                type="text" 
                placeholder="Search messages..." 
                className="h-10 w-full rounded-xl bg-zinc-50 pl-10 pr-4 text-xs font-bold outline-none focus:bg-white focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {messages.map((msg) => (
              <button
                key={msg.id}
                onClick={() => setSelectedId(msg.id)}
                className={`w-full p-6 text-left transition-all border-b border-zinc-50 ${
                  selectedId === msg.id ? 'bg-primary/5 border-l-4 border-l-primary' : 'hover:bg-zinc-50'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <p className={`text-xs font-black ${selectedId === msg.id ? 'text-primary' : 'text-zinc-900'}`}>{msg.sender}</p>
                  <p className="text-[10px] font-bold text-zinc-400">{msg.date}</p>
                </div>
                <h4 className={`text-sm font-bold truncate ${msg.unread ? 'text-zinc-900' : 'text-zinc-500'}`}>{msg.subject}</h4>
                <p className="text-xs text-zinc-400 truncate mt-1">{msg.preview}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col bg-zinc-50/30">
          <div className="p-8 border-b border-zinc-100 bg-white flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                <User className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-zinc-900">{selectedMessage.sender}</h3>
                <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{selectedMessage.date} at {selectedMessage.time}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="h-10 w-10 flex items-center justify-center rounded-xl bg-zinc-50 text-zinc-400 hover:text-primary transition-all">
                <Send className="h-5 w-5" />
              </button>
              <button className="h-10 w-10 flex items-center justify-center rounded-xl bg-zinc-50 text-zinc-400 hover:text-rose-500 transition-all">
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div className="flex-1 p-10 overflow-y-auto">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-black text-zinc-900 mb-8">{selectedMessage.subject}</h2>
              <div className="prose prose-zinc max-w-none">
                {selectedMessage.content.split('\n').map((line, i) => (
                  <p key={i} className="text-zinc-600 leading-relaxed mb-4">{line}</p>
                ))}
              </div>
            </div>
          </div>
          <div className="p-8 bg-white border-t border-zinc-100">
            <div className="flex gap-4">
              <input 
                type="text" 
                placeholder="Type your reply..." 
                className="h-12 flex-1 rounded-xl bg-zinc-50 px-6 text-sm font-bold outline-none focus:bg-white focus:ring-2 focus:ring-primary/20"
              />
              <Button className="h-12 rounded-xl px-8 font-black bg-primary">SEND</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
