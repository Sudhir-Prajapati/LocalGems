import React from 'react';
import { X, User, MapPin, Calendar, IndianRupee, FileText } from 'lucide-react';

const RequestDetailsModal = ({ request, onClose }) => {

  // console.log("requerst " , request)  

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-8 space-y-8">
          <div className="flex justify-between items-start">
            <div className="flex gap-4">
              <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600">
                <User size={28}/>
              </div>
              <div>
                <h2 className="text-2xl font-black text-gray-900">{request.name}</h2>
                <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">{request.type}</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <X size={24} className="text-gray-400" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6 bg-gray-50 p-6 rounded-[2rem]">
             <DetailBox icon={<Calendar size={18}/>} label="Date & Time" value={`${request.date} ,  ${request.time}`} />
             <DetailBox icon={<MapPin size={18}/>} label="Location" value={request.location} />
             <DetailBox icon={<IndianRupee size={18}/>} label="Final Budget" value={`₹${request.budget}`} />
             <DetailBox icon={<FileText size={18}/>} label="Status" value={request.status} />
          </div>

          <div className="space-y-3">
             <h4 className="font-black text-gray-900 uppercase text-xs tracking-widest">Client Message</h4>
             <div className="bg-purple-50 p-6 rounded-3xl border border-purple-100">
                <p className="text-gray-700 font-medium leading-relaxed italic">
                  "{request.clientNote || "No specific note provided by client."}"
                </p>
             </div>
          </div>

          {/* <div className="flex gap-4 pt-4">
             <button className="flex-1 py-4 rounded-2xl bg-purple-600 text-white font-black hover:bg-purple-700 transition-all shadow-xl shadow-purple-100">
                Contact Client
             </button>
             <button className="flex-1 py-4 rounded-2xl bg-gray-100 text-gray-700 font-black hover:bg-gray-200 transition-all">
                Download PDF
             </button>
          </div> */}
        </div>
      </div>
    </div>
  );
};

const DetailBox = ({ icon, label, value }) => (
  <div className="flex items-center gap-3">
    <div className="text-purple-500">{icon}</div>
    <div>
      <p className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">{label}</p>
      <p className="text-sm font-bold text-gray-900">{value}</p>
    </div>
  </div>
);

export default RequestDetailsModal;