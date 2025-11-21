import React, { useState, useEffect } from 'react';
import { Brain, Phone, MessageCircle, Activity, Menu, X, AlertCircle, Globe } from 'lucide-react';
import KnowledgeCenter from "./components/KnowledgeCenter";

// Simulated helplines database
const HELPLINES_DB = {
  US: [
    { name: "988 Suicide & Crisis Lifeline", number: "988", available: "24/7" },
    { name: "Crisis Text Line", number: "Text HOME to 741741", available: "24/7" },
    { name: "SAMHSA Helpline", number: "1-800-662-4357", available: "24/7" }
  ],
  UK: [
    { name: "Samaritans", number: "116 123", available: "24/7" },
    { name: "Crisis Text Line UK", number: "Text SHOUT to 85258", available: "24/7" },
    { name: "NHS Mental Health", number: "111", available: "24/7" }
  ],
  CA: [
    { name: "Canada Suicide Prevention", number: "1-833-456-4566", available: "24/7" },
    { name: "Kids Help Phone", number: "1-800-668-6868", available: "24/7" }
  ],
  AU: [
    { name: "Lifeline Australia", number: "13 11 14", available: "24/7" },
    { name: "Beyond Blue", number: "1300 22 4636", available: "24/7" }
  ],
  IN: [
    { name: "Vandrevala Foundation", number: "1860 2662 345", available: "24/7" },
    { name: "iCall", number: "9152987821", available: "8am-10pm IST" }
  ],
  GLOBAL: [
    { name: "International Association for Suicide Prevention", number: "Visit iasp.info", available: "Directory" }
  ]
};

const STRESS_QUESTIONS = [
  { id: 1, text: "How often have you felt nervous or stressed in the past week?", weight: 1 },
  { id: 2, text: "How difficult has it been to relax?", weight: 1.2 },
  { id: 3, text: "How often have you felt overwhelmed?", weight: 1.3 },
  { id: 4, text: "How much have physical symptoms (headaches, tension) affected you?", weight: 1.1 },
  { id: 5, text: "How well have you been sleeping?", weight: 1.2 },
  { id: 6, text: "How confident do you feel about handling your problems?", weight: 1, reverse: true }
];

const STRESS_REMEDIES = {
  low: {
    level: "Low Stress",
    color: "text-green-600",
    message: "You're managing well! Keep up your healthy habits.",
    recommendations: [
      "Continue your current self-care routine",
      "Practice gratitude journaling",
      "Maintain social connections",
      "Keep regular exercise and sleep schedules"
    ]
  },
  moderate: {
    level: "Moderate Stress",
    color: "text-yellow-600",
    message: "You're experiencing some stress. It's time to prioritize self-care.",
    recommendations: [
      "Try deep breathing exercises (4-7-8 technique)",
      "Take short breaks throughout the day",
      "Limit caffeine and get more sleep",
      "Talk to someone you trust",
      "Consider starting a mindfulness practice"
    ]
  },
  high: {
    level: "High Stress",
    color: "text-orange-600",
    message: "You're under significant stress. Please consider professional support.",
    recommendations: [
      "Reach out to a mental health professional",
      "Use our A.F.H helplines for immediate support",
      "Practice progressive muscle relaxation",
      "Reduce non-essential commitments",
      "Connect with our volunteer therapists"
    ]
  },
  severe: {
    level: "Severe Stress",
    color: "text-red-600",
    message: "You're experiencing severe stress. Please seek professional help immediately.",
    recommendations: [
      "URGENT: Contact a mental health professional today",
      "Call a crisis helpline from our A.F.H section",
      "Reach out to trusted friends or family",
      "Don't stay alone - seek immediate support",
      "Consider emergency mental health services"
    ]
  }
};

export default function M11Platform() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCountry, setSelectedCountry] = useState('US');
  const [menuOpen, setMenuOpen] = useState(false);
  
  // Stress Test State
  const [testAnswers, setTestAnswers] = useState({});
  const [testComplete, setTestComplete] = useState(false);
  const [stressResult, setStressResult] = useState(null);
  
  // Talk to Someone State
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hello, I'm here to listen and support you. This is a safe, judgment-free space where you can share whatever is on your mind. How are you feeling today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const calculateStress = () => {
    let totalScore = 0;
    let maxScore = 0;
    
    STRESS_QUESTIONS.forEach(q => {
      const answer = testAnswers[q.id] || 0;
      const score = q.reverse ? (5 - answer) : answer;
      totalScore += score * q.weight;
      maxScore += 5 * q.weight;
    });
    
    const percentage = (totalScore / maxScore) * 100;
    
    let result;
    if (percentage < 30) result = STRESS_REMEDIES.low;
    else if (percentage < 50) result = STRESS_REMEDIES.moderate;
    else if (percentage < 70) result = STRESS_REMEDIES.high;
    else result = STRESS_REMEDIES.severe;
    
    setStressResult(result);
    setTestComplete(true);
  };

  const handleStressAnswer = (questionId, value) => {
    setTestAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const resetTest = () => {
    setTestAnswers({});
    setTestComplete(false);
    setStressResult(null);
  };

  const sendMessage = async () => {
    if (!input.trim() || isTyping) return;
    
    const userMessage = input.trim();
    setInput('');
    
    const updatedMessages = [...messages, { role: 'user', content: userMessage }];
    setMessages(updatedMessages);
    setIsTyping(true);

    try {
      // Crisis detection
      const crisisKeywords = ['suicide', 'suicidal', 'kill myself', 'end my life', 'want to die', 'self harm', 'hurt myself', 'cut myself'];
      const hasCrisis = crisisKeywords.some(keyword => userMessage.toLowerCase().includes(keyword));
      
      if (hasCrisis) {
        const crisisResponse = `I'm really concerned about what you're sharing. Please reach out for immediate help:

🆘 **US Crisis Helplines:**
• 988 Suicide & Crisis Lifeline: Call/Text 988  
• Crisis Text Line: Text HOME to 741741

🌍 **International:** Visit our A.F.H section for helplines in your country

Your life matters, and there are people ready to help you right now. Will you contact one of these resources?`;
        
        setMessages([...updatedMessages, { role: 'assistant', content: crisisResponse }]);
        setIsTyping(false);
        return;
      }

      // Call Claude AI API
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1024,
          system: 'You are a compassionate mental health support companion. Provide empathetic, supportive responses. Listen actively, validate feelings, and ask thoughtful follow-up questions. Keep responses concise (2-4 sentences typically). You are NOT a therapist - if asked for therapy, clarify you are a supportive listener and recommend professional help. Always encourage seeking professional support for serious concerns.',
          messages: updatedMessages.map(msg => ({ role: msg.role, content: msg.content }))
        })
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.content && data.content[0]) {
        setMessages([...updatedMessages, { 
          role: 'assistant', 
          content: data.content[0].text 
        }]);
      } else {
        throw new Error('Invalid response format');
      }

    } catch (error) {
      console.error('Error:', error);
      setMessages([...updatedMessages, { 
        role: 'assistant', 
        content: "I'm having trouble connecting right now. If you need immediate support, please use our A.F.H helplines. Otherwise, please try sending your message again in a moment." 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const renderHome = () => (
    <div className="space-y-6">
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-teal-600 mb-2">M-1-1</h1>
        <p className="text-xl text-gray-600">Mental Health Support for Everyone</p>
        <p className="text-sm text-gray-500 mt-2">Free. Accessible. Compassionate.</p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-4">
        <div 
          onClick={() => setActiveTab('therapy')}
          className="p-6 bg-gradient-to-br from-teal-50 to-teal-100 rounded-lg cursor-pointer hover:shadow-lg transition"
        >
          <Brain className="w-12 h-12 text-teal-600 mb-3" />
          <h3 className="text-xl font-bold mb-2">Free Therapy</h3>
          <p className="text-gray-600">Connect with volunteer therapists who care. Professional support at no cost.</p>
        </div>
        
        <div 
          onClick={() => setActiveTab('helplines')}
          className="p-6 bg-gradient-to-br from-rose-50 to-rose-100 rounded-lg cursor-pointer hover:shadow-lg transition"
        >
          <Phone className="w-12 h-12 text-rose-600 mb-3" />
          <h3 className="text-xl font-bold mb-2">A.F.H Helplines</h3>
          <p className="text-gray-600">24/7 emergency helplines from around the world. Help is just a call away.</p>
        </div>
        
        <div 
          onClick={() => setActiveTab('talk')}
          className="p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg cursor-pointer hover:shadow-lg transition"
        >
          <MessageCircle className="w-12 h-12 text-emerald-600 mb-3" />
          <h3 className="text-xl font-bold mb-2">Talk to Someone</h3>
          <p className="text-gray-600">AI-powered support companion available 24/7. Share your thoughts in a safe space.</p>
        </div>
        
        <div 
          onClick={() => setActiveTab('stress')}
          className="p-6 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg cursor-pointer hover:shadow-lg transition"
        >
          <Activity className="w-12 h-12 text-indigo-600 mb-3" />
          <h3 className="text-xl font-bold mb-2">Know Myself</h3>
          <p className="text-gray-600">Quick stress assessment with personalized recommendations.</p>
        </div>
      </div>
      
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
        <div className="flex items-start">
          <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
          <div className="text-sm text-yellow-800">
            <strong>Important:</strong> If you're in crisis or having thoughts of self-harm, please contact emergency services or use our A.F.H helplines immediately. This platform is for support, not emergency intervention.
          </div>
        </div>
      </div>
    </div>
  );

  const renderTherapy = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-teal-600">Free Therapy</h2>
      <p className="text-gray-600">Connect with licensed therapists who volunteer their time to help those in need.</p>
      
      <div className="bg-teal-50 border border-teal-200 rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">How It Works</h3>
        <ol className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="font-bold mr-2">1.</span>
            <span>Create a profile and tell us about your needs</span>
          </li>
          <li className="flex items-start">
            <span className="font-bold mr-2">2.</span>
            <span>We match you with a volunteer therapist</span>
          </li>
          <li className="flex items-start">
            <span className="font-bold mr-2">3.</span>
            <span>Schedule sessions at times that work for you</span>
          </li>
          <li className="flex items-start">
            <span className="font-bold mr-2">4.</span>
            <span>Attend sessions via secure video call</span>
          </li>
        </ol>
      </div>
      
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">For Therapists</h3>
        <p className="text-gray-600 mb-4">Are you a licensed therapist interested in volunteering? We'd love to have you join our network.</p>
        <button className="bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 transition">
          Sign Up as Volunteer Therapist
        </button>
      </div>
      
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">Need Therapy?</h3>
        <p className="text-gray-600 mb-4">All services are completely free. Start your journey to better mental health today.</p>
        <button className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition">
          Request Free Therapy
        </button>
      </div>
    </div>
  );

  const renderHelplines = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-rose-600">A.F.H - Ask For Help</h2>
      <p className="text-gray-600">Emergency helplines available 24/7 worldwide. You're never alone.</p>
      
      <div className="bg-rose-50 border border-rose-200 rounded-lg p-4">
        <div className="flex items-center">
          <AlertCircle className="w-5 h-5 text-rose-600 mr-3" />
          <p className="text-rose-800 font-medium">If you're in immediate danger, call your local emergency number (911, 999, 112, etc.)</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-2 mb-4">
        <Globe className="w-5 h-5 text-gray-600" />
        <label className="font-medium text-gray-700">Select Your Country:</label>
        <select 
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
        >
          <option value="US">United States</option>
          <option value="UK">United Kingdom</option>
          <option value="CA">Canada</option>
          <option value="AU">Australia</option>
          <option value="IN">India</option>
          <option value="GLOBAL">International</option>
        </select>
      </div>
      
      <div className="space-y-4">
        {HELPLINES_DB[selectedCountry]?.map((helpline, idx) => (
          <div key={idx} className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-800">{helpline.name}</h3>
                <p className="text-2xl font-bold text-rose-600 my-2">{helpline.number}</p>
                <p className="text-sm text-gray-600">Available: {helpline.available}</p>
              </div>
              <Phone className="w-8 h-8 text-rose-600" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTalk = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-emerald-600">Talk to Someone</h2>
      <p className="text-gray-600">A safe space to express your thoughts and feelings. We're here to listen.</p>
      
      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
        <p className="text-emerald-800 text-sm">
          <strong>Note:</strong> This is an AI-powered support companion trained to listen and provide emotional support. 
          It's not a replacement for professional therapy. If you're in crisis, please use our A.F.H helplines immediately.
        </p>
      </div>
      
      <div className="bg-white border border-gray-200 rounded-lg h-96 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-lg ${
              msg.role === 'user' 
                ? 'bg-teal-600 text-white' 
                : 'bg-gray-100 text-gray-800'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 text-gray-800 p-3 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <div className="flex space-x-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Type your message..."
          disabled={isTyping}
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:bg-gray-100"
        />
        <button 
          onClick={sendMessage}
          disabled={isTyping || !input.trim()}
          className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Send
        </button>
      </div>
      
      <div className="text-xs text-gray-500 text-center">
        💬 Powered by Claude AI • Your conversations are private
      </div>
    </div>
  );

  const renderStress = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-indigo-600">Know Myself - Stress Assessment</h2>
      <p className="text-gray-600">Take a quick assessment to understand your current stress level and get personalized recommendations.</p>
      
      {!testComplete ? (
        <div className="space-y-6">
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
            <p className="text-indigo-800 text-sm">
              Answer each question honestly based on how you've felt over the past week. There are no right or wrong answers.
            </p>
          </div>
          
          {STRESS_QUESTIONS.map((question) => (
            <div key={question.id} className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-medium text-gray-800 mb-3">{question.text}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Not at all</span>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map(value => (
                    <button
                      key={value}
                      onClick={() => handleStressAnswer(question.id, value)}
                      className={`w-12 h-12 rounded-full border-2 transition ${
                        testAnswers[question.id] === value
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'border-gray-300 hover:border-indigo-400'
                      }`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
                <span className="text-sm text-gray-600">Very much</span>
              </div>
            </div>
          ))}
          
          <button
            onClick={calculateStress}
            disabled={Object.keys(testAnswers).length !== STRESS_QUESTIONS.length}
            className={`w-full py-3 rounded-lg font-bold transition ${
              Object.keys(testAnswers).length === STRESS_QUESTIONS.length
                ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Calculate My Stress Level
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-white border-2 border-indigo-200 rounded-lg p-6 text-center">
            <h3 className={`text-3xl font-bold mb-2 ${stressResult.color}`}>
              {stressResult.level}
            </h3>
            <p className="text-gray-700 text-lg mb-4">{stressResult.message}</p>
          </div>
          
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6">
            <h4 className="text-xl font-bold mb-4 text-indigo-800">Recommended Actions:</h4>
            <ul className="space-y-2">
              {stressResult.recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-indigo-600 mr-2">•</span>
                  <span className="text-gray-700">{rec}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <button
            onClick={resetTest}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition"
          >
            Take Test Again
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Brain className="w-8 h-8 text-teal-600" />
            <span className="text-2xl font-bold text-teal-600">M-1-1</span>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            <button onClick={() => setActiveTab('home')} className={`font-medium ${activeTab === 'home' ? 'text-teal-600' : 'text-gray-600'}`}>Home</button>
            <button onClick={() => setActiveTab('therapy')} className={`font-medium ${activeTab === 'therapy' ? 'text-teal-600' : 'text-gray-600'}`}>Free Therapy</button>
            <button onClick={() => setActiveTab('helplines')} className={`font-medium ${activeTab === 'helplines' ? 'text-teal-600' : 'text-gray-600'}`}>A.F.H</button>
            <button onClick={() => setActiveTab('talk')} className={`font-medium ${activeTab === 'talk' ? 'text-teal-600' : 'text-gray-600'}`}>Talk</button>
            <button onClick={() => setActiveTab('stress')} className={`font-medium ${activeTab === 'stress' ? 'text-teal-600' : 'text-gray-600'}`}>Stress Test</button>
          </nav>
          
          {/* Mobile Menu Toggle */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="md:hidden bg-white border-t px-4 py-3 space-y-2">
            <button onClick={() => { setActiveTab('home'); setMenuOpen(false); }} className="block w-full text-left py-2 font-medium text-gray-600">Home</button>
            <button onClick={() => { setActiveTab('therapy'); setMenuOpen(false); }} className="block w-full text-left py-2 font-medium text-gray-600">Free Therapy</button>
            <button onClick={() => { setActiveTab('helplines'); setMenuOpen(false); }} className="block w-full text-left py-2 font-medium text-gray-600">A.F.H</button>
            <button onClick={() => { setActiveTab('talk'); setMenuOpen(false); }} className="block w-full text-left py-2 font-medium text-gray-600">Talk</button>
            <button onClick={() => { setActiveTab('stress'); setMenuOpen(false); }} className="block w-full text-left py-2 font-medium text-gray-600">Stress Test</button>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {activeTab === 'home' && renderHome()}
        {activeTab === 'therapy' && renderTherapy()}
        {activeTab === 'helplines' && renderHelplines()}
        {activeTab === 'talk' && renderTalk()}
        {activeTab === 'stress' && renderStress()}
        {activeTab === 'knowledge' && <KnowledgeCenter />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-gray-600 text-sm">
          <p>M-1-1 - Mental Health Support for Everyone</p>
          <p className="mt-2">If you're in crisis, please contact emergency services immediately.</p>
        </div>
      </footer>
    </div>
  );
  
}