import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { MessageCircle, Send, Menu, X, Github, Linkedin, Mail, Zap, Brain, Smartphone, Lock, CheckCircle, ArrowRight } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatState {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  carModel?: string;
  priceRange?: string;
  color?: string;
  deliveryDate?: string;
}

const CAR_MODELS = ['Tesla Model 3', 'BMW M440i', 'Mercedes-Benz C-Class', 'Audi A4', 'Porsche 911', 'Lamborghini Huracán'];
const PRICE_RANGES = ['Under $30k', '$30k - $50k', '$50k - $75k', '$75k - $100k', 'Above $100k'];
const COLORS = ['Black', 'White', 'Silver', 'Blue', 'Red', 'Gray', 'Midnight Blue', 'Pearl White'];
const DELIVERY_DATES = ['1-2 weeks', '2-4 weeks', '1-2 months', '2-3 months', '3+ months'];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [chatOpen, setChatOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [chatState, setChatState] = useState<ChatState>({});
  const [currentStep, setCurrentStep] = useState('greeting');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (text: string, sender: 'user' | 'bot') => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const handleChatOpen = () => {
    setChatOpen(true);
    if (messages.length === 0) {
      addMessage(
        "Hello! 👋 Welcome to the AI Car Order Assistant. I'm here to help you find and order your perfect vehicle. Let's start by collecting some information. What's your name?",
        'bot'
      );
      setCurrentStep('name');
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    addMessage(inputValue, 'user');
    setInputValue('');
    setIsLoading(true);

    setTimeout(() => {
      handleBotResponse(inputValue);
      setIsLoading(false);
    }, 500);
  };

  const handleBotResponse = (userInput: string) => {
    const input = userInput.toLowerCase().trim();

    switch (currentStep) {
      case 'name':
        setChatState((prev) => ({ ...prev, name: userInput }));
        addMessage(
          `Nice to meet you, ${userInput}! 😊 Now, what's your email address?`,
          'bot'
        );
        setCurrentStep('email');
        break;

      case 'email':
        setChatState((prev) => ({ ...prev, email: userInput }));
        addMessage(
          `Great! ${userInput} is noted. What's your phone number?`,
          'bot'
        );
        setCurrentStep('phone');
        break;

      case 'phone':
        setChatState((prev) => ({ ...prev, phone: userInput }));
        addMessage(
          `Perfect! Now, what's your address?`,
          'bot'
        );
        setCurrentStep('address');
        break;

      case 'address':
        setChatState((prev) => ({ ...prev, address: userInput }));
        addMessage(
          `Excellent! Now let's talk about your car preferences. Which car model interests you most?`,
          'bot'
        );
        addMessage(
          `Here are some popular options:\n${CAR_MODELS.map((model, i) => `${i + 1}. ${model}`).join('\n')}`,
          'bot'
        );
        setCurrentStep('carModel');
        break;

      case 'carModel':
        setChatState((prev) => ({ ...prev, carModel: userInput }));
        addMessage(
          `${userInput} is an excellent choice! What's your budget range?`,
          'bot'
        );
        addMessage(
          `Available ranges:\n${PRICE_RANGES.map((range, i) => `${i + 1}. ${range}`).join('\n')}`,
          'bot'
        );
        setCurrentStep('priceRange');
        break;

      case 'priceRange':
        setChatState((prev) => ({ ...prev, priceRange: userInput }));
        addMessage(
          `Great budget! What color would you prefer?`,
          'bot'
        );
        addMessage(
          `Color options:\n${COLORS.map((color, i) => `${i + 1}. ${color}`).join('\n')}`,
          'bot'
        );
        setCurrentStep('color');
        break;

      case 'color':
        setChatState((prev) => ({ ...prev, color: userInput }));
        addMessage(
          `${userInput} is a fantastic choice! When would you like your vehicle delivered?`,
          'bot'
        );
        addMessage(
          `Delivery timeframes:\n${DELIVERY_DATES.map((date, i) => `${i + 1}. ${date}`).join('\n')}`,
          'bot'
        );
        setCurrentStep('deliveryDate');
        break;

      case 'deliveryDate':
        setChatState((prev) => ({ ...prev, deliveryDate: userInput }));
        addMessage(
          `Perfect! Let me summarize your order details:`,
          'bot'
        );
        setCurrentStep('summary');
        break;

      default:
        addMessage(
          `I understand you want to ${input}. How can I assist you further?`,
          'bot'
        );
    }
  };

  const handleQuickReply = (action: string) => {
    addMessage(action, 'user');
    setInputValue('');
    setIsLoading(true);

    setTimeout(() => {
      handleBotResponse(action);
      setIsLoading(false);
    }, 500);
  };

  const handleConfirmOrder = () => {
    addMessage('Confirm Car Request', 'user');
    addMessage(
      `🎉 Excellent! Your car order request has been successfully submitted!\n\nOrder Confirmation:\n✓ Name: ${chatState.name}\n✓ Email: ${chatState.email}\n✓ Phone: ${chatState.phone}\n✓ Address: ${chatState.address}\n✓ Model: ${chatState.carModel}\n✓ Budget: ${chatState.priceRange}\n✓ Color: ${chatState.color}\n✓ Delivery: ${chatState.deliveryDate}\n\nWe'll contact you shortly with more details!`,
      'bot'
    );
    setCurrentStep('completed');
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-background to-purple-950 opacity-40"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-40 backdrop-blur-xl bg-background/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-lg hidden sm:inline">AI Car Order</span>
          </div>

          <div className="hidden md:flex gap-6">
            <a href="#features" className="hover:text-blue-400 transition">Features</a>
            <a href="#how-it-works" className="hover:text-blue-400 transition">How It Works</a>
            <a href="#tech" className="hover:text-blue-400 transition">Technology</a>
            <a href="#documentation" className="hover:text-blue-400 transition">Documentation</a>
            <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
          </div>

          <button
            className="md:hidden p-2 hover:bg-white/10 rounded-lg transition"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-background/95 backdrop-blur">
            <div className="px-4 py-3 space-y-3">
              <a href="#features" className="block hover:text-blue-400 transition">Features</a>
              <a href="#how-it-works" className="block hover:text-blue-400 transition">How It Works</a>
              <a href="#tech" className="block hover:text-blue-400 transition">Technology</a>
              <a href="#documentation" className="block hover:text-blue-400 transition">Documentation</a>
              <a href="#contact" className="block hover:text-blue-400 transition">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 gradient-text">
              Your Dream Car, A Conversation Away
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Experience the future of car shopping with our AI-powered chatbot. Effortless ordering, intelligent choices.
            </p>
            <Button
              onClick={handleChatOpen}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-lg transition transform hover:scale-105"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Start Chat Now
            </Button>
          </div>

          {/* Hero Image Placeholder */}
          <div className="glass-card p-8 backdrop-blur-xl">
            <img
              src="/manus-storage/hero-background_7bf9b655.png"
              alt="Hero Background"
              className="w-full h-64 sm:h-96 object-cover rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 gradient-text">
            Project Features
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Brain, title: 'Conversational AI', desc: 'Natural language processing for seamless interaction' },
              { icon: Zap, title: 'Slot-based Collection', desc: 'Intelligent information gathering system' },
              { icon: Smartphone, title: 'Responsive Design', desc: 'Perfect on desktop, tablet, and mobile' },
              { icon: Lock, title: 'Secure Data', desc: 'Your information is protected and encrypted' },
              { icon: CheckCircle, title: 'Order Confirmation', desc: 'Instant confirmation and summary' },
              { icon: ArrowRight, title: 'Seamless Flow', desc: 'Guided step-by-step car ordering process' },
            ].map((feature, i) => (
              <div key={i} className="glass-card p-6 hover:scale-105 transition">
                <feature.icon className="w-8 h-8 text-blue-400 mb-4" />
                <h3 className="font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 gradient-text">
            How It Works
          </h2>

          <div className="grid md:grid-cols-4 gap-4">
            {[
              { step: '1', label: 'Customer', icon: '👤' },
              { step: '→', label: '', icon: '' },
              { step: '2', label: 'AI Chatbot', icon: '🤖' },
              { step: '→', label: '', icon: '' },
              { step: '3', label: 'Preferences', icon: '🚗' },
              { step: '→', label: '', icon: '' },
              { step: '4', label: 'Confirmation', icon: '✓' },
            ].map((item, i) => (
              <div key={i} className={`${item.step === '→' ? 'flex items-center justify-center' : 'glass-card p-6 text-center'}`}>
                {item.step === '→' ? (
                  <ArrowRight className="w-6 h-6 text-blue-400" />
                ) : (
                  <>
                    <div className="text-3xl mb-2">{item.icon}</div>
                    <div className="font-bold">{item.label}</div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="tech" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 gradient-text">
            Powered By
          </h2>

          <div className="glass-card p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold mb-4 text-blue-400">AWS Services</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>✓ Amazon Lex V2 - Conversational AI</li>
                  <li>✓ AWS Lambda - Backend Processing</li>
                  <li>✓ AWS IAM - Access Management</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-4 text-purple-400">Frontend Stack</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>✓ React 19 - UI Framework</li>
                  <li>✓ TypeScript - Type Safety</li>
                  <li>✓ Tailwind CSS - Styling</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Documentation Section */}
      <section id="documentation" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 gradient-text">
            Project Documentation
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* AWS Lex Implementation Guide */}
            <div className="glass-card p-8">
              <h3 className="text-xl font-bold mb-6 text-blue-400 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                AWS Lex V2 Implementation
              </h3>
              <div className="space-y-4 text-sm text-gray-300">
                <div>
                  <h4 className="font-semibold text-white mb-2">Step 1: Sign into AWS Lex V2</h4>
                  <p>Access the AWS Management Console and navigate to Amazon Lex service to begin creating your chatbot.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2">Step 2: Configure Bot Settings</h4>
                  <p>Set up your bot name, IAM role, and initial configuration parameters for your car ordering chatbot.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2">Step 3: Add Language & Intent</h4>
                  <p>Select language (English), create intents for customer interactions, and define bot responses.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2">Step 4: Define Slots</h4>
                  <p>Create slots for: Name, Email, Phone, Address, Car Model, Price Range, Color, Delivery Date.</p>
                </div>
              </div>
            </div>

            {/* Project Overview */}
            <div className="glass-card p-8">
              <h3 className="text-xl font-bold mb-6 text-purple-400 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Project Overview
              </h3>
              <div className="space-y-4 text-sm text-gray-300">
                <div>
                  <h4 className="font-semibold text-white mb-2">Project Title</h4>
                  <p>Car Order Chatbot using AWS Lex V2</p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2">Core Objectives</h4>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Collect customer details seamlessly</li>
                    <li>Gather car preferences intelligently</li>
                    <li>Provide order confirmation</li>
                    <li>Demonstrate AWS Lex capabilities</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2">Key Features</h4>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Slot types for data collection</li>
                    <li>Fulfillment messages</li>
                    <li>Lambda integration support</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Implementation Steps */}
          <div className="glass-card p-8 mb-8">
            <h3 className="text-xl font-bold mb-6 text-blue-400">Complete Implementation Steps</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { num: '5', title: 'Add Welcome Message', desc: 'Create initial greeting: "Hello! Welcome to CarOrderBot. I can help you place an order for your favorite car."' },
                { num: '6', title: 'Add Sample Utterances', desc: 'Define user input variations like "I want to order a car", "Help me find a vehicle", "Place an order"' },
                { num: '7', title: 'Build the Bot', desc: 'Compile and build your bot configuration to prepare it for testing and deployment.' },
                { num: '8', title: 'Test Draft Version', desc: 'Use the test console to verify bot responses and conversation flow with sample inputs.' },
                { num: '9', title: 'Configure Slots', desc: 'Set up all required slots with appropriate types and prompts for each customer information field.' },
                { num: '10', title: 'Final Build & Test', desc: 'Build updated resources and perform comprehensive testing before production deployment.' },
              ].map((step, i) => (
                <div key={i} className="border-l-2 border-blue-500 pl-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg font-bold text-blue-400">Step {step.num}</span>
                  </div>
                  <h4 className="font-semibold text-white mb-2">{step.title}</h4>
                  <p className="text-sm text-gray-400">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Technologies */}
          <div className="glass-card p-8">
            <h3 className="text-xl font-bold mb-6 text-purple-400">Tools & Technologies Used</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold text-white mb-3 text-blue-400">AWS Services</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>✓ Amazon Lex V2</li>
                  <li>✓ AWS Lambda (Optional)</li>
                  <li>✓ AWS IAM</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-3 text-purple-400">Testing Platforms</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>✓ Amazon Lex Console</li>
                  <li>✓ Web Integration</li>
                  <li>✓ Mobile Testing</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-3 text-blue-400">Frontend Stack</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>✓ React 19</li>
                  <li>✓ TypeScript</li>
                  <li>✓ Tailwind CSS</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 gradient-text">
            Get In Touch
          </h2>

          <div className="flex justify-center gap-6 mb-8">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="glass-card p-4 hover:scale-110 transition">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="glass-card p-4 hover:scale-110 transition">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="mailto:contact@example.com" className="glass-card p-4 hover:scale-110 transition">
              <Mail className="w-6 h-6" />
            </a>
          </div>

          <p className="text-gray-400">
            This is a portfolio project demonstrating AWS Cloud Computing, conversational AI, and modern web development.
          </p>
        </div>
      </section>

      {/* Chatbot Widget */}
      {!chatOpen && (
        <button
          onClick={handleChatOpen}
          className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg hover:scale-110 transition flex items-center justify-center z-30 animate-pulse-glow"
        >
          <MessageCircle className="w-8 h-8" />
        </button>
      )}

      {/* Chatbot Interface */}
      {chatOpen && (
        <div className="fixed bottom-8 right-8 w-96 h-[600px] glass-card flex flex-col z-40 shadow-2xl animate-slide-in-right">
          {/* Chat Header */}
          <div className="flex justify-between items-center p-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-sm">AI Car Assistant</h3>
                <p className="text-xs text-gray-400">Powered by AWS Lex V2</p>
              </div>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              className="p-1 hover:bg-white/10 rounded transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : 'bg-white/10 text-gray-100 rounded-bl-none'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/10 px-4 py-2 rounded-lg rounded-bl-none">
                  <div className="typing-indicator flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          {currentStep === 'greeting' && (
            <div className="px-4 py-2 space-y-2 border-t border-white/10">
              <button
                onClick={() => handleQuickReply('Browse Cars')}
                className="w-full text-left text-sm px-3 py-2 rounded bg-white/5 hover:bg-white/10 transition"
              >
                Browse Cars
              </button>
              <button
                onClick={() => handleQuickReply('Set Budget')}
                className="w-full text-left text-sm px-3 py-2 rounded bg-white/5 hover:bg-white/10 transition"
              >
                Set Budget
              </button>
            </div>
          )}

          {currentStep === 'summary' && (
            <div className="px-4 py-3 border-t border-white/10 space-y-3">
              <div className="bg-white/5 p-3 rounded text-sm space-y-1">
                <p><strong>Name:</strong> {chatState.name}</p>
                <p><strong>Email:</strong> {chatState.email}</p>
                <p><strong>Phone:</strong> {chatState.phone}</p>
                <p><strong>Model:</strong> {chatState.carModel}</p>
                <p><strong>Budget:</strong> {chatState.priceRange}</p>
                <p><strong>Color:</strong> {chatState.color}</p>
                <p><strong>Delivery:</strong> {chatState.deliveryDate}</p>
              </div>
              <Button
                onClick={handleConfirmOrder}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Confirm Car Request
              </Button>
            </div>
          )}

          {/* Input Area */}
          {currentStep !== 'completed' && (
            <div className="p-4 border-t border-white/10 flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your response..."
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-500"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                className="bg-blue-600 hover:bg-blue-700 text-white p-2"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
