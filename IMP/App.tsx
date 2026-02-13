
import React, { useState, useEffect, useRef } from 'react';
import { Sun, Moon, LogIn, UserPlus, Image as ImageIcon, Copy, Download, ChevronRight, ArrowLeft, Loader2, RefreshCw, Film, Play, AlertCircle, Sparkles, Palette, CheckCircle2, Type, FileText, Zap, Box, Star, Heart } from 'lucide-react';
import { AppView, Theme, LogoRequirement, TaglineRequirement, DescriptionRequirement } from './types';
import { generateLogos, generateTaglines, generateDescription, generateVideo } from './geminiService';

export default function App() {
  const [theme, setTheme] = useState<Theme>(Theme.DARK);
  const [view, setView] = useState<AppView>('home');
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const featureSectionRef = useRef<HTMLDivElement>(null);

  // Logo Flow State
  const [logoStep, setLogoStep] = useState(1);
  const [logoReq, setLogoReq] = useState<LogoRequirement>({ 
    brandName: '', 
    keywords: '', 
    logoColor: '#ffffff', 
    bgColor: '#3b82f6' 
  });
  const [generatedLogosList, setGeneratedLogosList] = useState<string[]>([]);

  // Tagline Flow State
  const [taglineInput, setTaglineInput] = useState('');
  const [generatedTaglines, setGeneratedTaglines] = useState<string[]>([]);

  // Description Flow State
  const [descInput, setDescInput] = useState('');
  const [descImage, setDescImage] = useState<string | null>(null);
  const [generatedDesc, setGeneratedDesc] = useState('');

  // Video Flow State
  const [videoInputImage, setVideoInputImage] = useState<string | null>(null);
  const [videoPrompt, setVideoPrompt] = useState('');
  const [videoAspectRatio, setVideoAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === Theme.DARK);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === Theme.LIGHT ? Theme.DARK : Theme.LIGHT);

  const scrollToFeatures = () => {
    featureSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const checkAndOpenKey = async () => {
    const hasKey = await (window as any).aistudio.hasSelectedApiKey();
    if (!hasKey) {
      await (window as any).aistudio.openSelectKey();
    }
    return true;
  };

  const handleLogoSubmit = async () => {
    setLoading(true);
    setStatusMessage('Generating 12 separate logo concepts for your brand...');
    try {
      const urls = await generateLogos(logoReq.brandName, logoReq.keywords, logoReq.logoColor, logoReq.bgColor);
      setGeneratedLogosList(urls);
      setLogoStep(4);
    } catch (err) {
      console.error(err);
      alert("Logo generation failed. Please try again.");
    } finally {
      setLoading(false);
      setStatusMessage('');
    }
  };

  const handleVideoSubmit = async () => {
    if (!videoInputImage) return;
    
    await checkAndOpenKey();
    setLoading(true);
    setStatusMessage('Bringing your brand to life with Veo 3.1... This usually takes 1-2 minutes.');
    try {
      const url = await generateVideo(videoInputImage, videoPrompt, videoAspectRatio);
      setGeneratedVideoUrl(url);
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        await (window as any).aistudio.openSelectKey();
      } else {
        alert("Video generation failed. Please ensure you have selected a paid API key.");
      }
    } finally {
      setLoading(false);
      setStatusMessage('');
    }
  };

  const handleTaglineSubmit = async () => {
    setLoading(true);
    try {
      const tags = await generateTaglines(taglineInput);
      setGeneratedTaglines(tags);
    } catch (err) {
      console.error(err);
      alert("Failed to generate taglines.");
    } finally {
      setLoading(false);
    }
  };

  const handleDescSubmit = async () => {
    setLoading(true);
    try {
      const desc = await generateDescription(descInput, descImage || undefined);
      setGeneratedDesc(desc);
    } catch (err) {
      console.error(err);
      alert("Failed to generate description.");
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'desc' | 'video') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (target === 'desc') setDescImage(reader.result as string);
        else setVideoInputImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const downloadImage = (url: string, index: number) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `${logoReq.brandName || 'markova'}-logo-${index + 1}.png`;
    link.click();
  };

  const downloadAllLogos = () => {
    generatedLogosList.forEach((url, i) => {
      setTimeout(() => downloadImage(url, i), i * 300);
    });
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const renderHome = () => (
    <div className="flex flex-col items-center relative overflow-hidden">
      {/* Decorative Animated Blobs */}
      <div className="absolute top-20 -left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] animate-blob pointer-events-none"></div>
      <div className="absolute bottom-20 -right-20 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] animate-blob animation-delay-2000 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none"></div>

      <section className="min-h-[100vh] w-full flex flex-col items-center justify-center text-center px-4 space-y-12 relative z-10">
        
        {/* Awareness Floating Visuals - Left Side */}
        <div className="hidden 2xl:block absolute left-20 top-1/2 -translate-y-1/2 space-y-16 pointer-events-none">
          {/* Logo Card 1: Tech */}
          <div className="animate-float-slow bg-white dark:bg-gray-800 p-6 rounded-[3rem] shadow-2xl w-64 border border-gray-100 dark:border-gray-700 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-full aspect-square bg-blue-600 rounded-[2rem] flex items-center justify-center mb-6 shadow-inner relative overflow-hidden">
               <Zap className="text-white w-16 h-16 relative z-10" />
               <div className="absolute inset-0 bg-white/20 animate-spin-slow"></div>
            </div>
            <div className="space-y-2">
              <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto"></div>
              <div className="h-3 w-1/2 bg-gray-100 dark:bg-gray-800 rounded-full mx-auto opacity-50"></div>
            </div>
          </div>

          {/* Tagline Awareness strip */}
          <div className="animate-float-reverse bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-5 rounded-full shadow-2xl ml-12 border-4 border-white dark:border-gray-950 flex items-center space-x-4">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
              <Star className="text-white w-5 h-5 fill-current" />
            </div>
            <span className="text-lg font-black italic text-white tracking-tight">"Beyond Boundaries"</span>
          </div>

          {/* Logo Card 2: Luxury */}
          <div className="animate-float-slow delay-500 bg-white dark:bg-gray-800 p-6 rounded-[3rem] shadow-2xl w-56 border border-gray-100 dark:border-gray-700 ml-4">
             <div className="w-full aspect-square bg-gradient-to-br from-amber-200 via-yellow-400 to-amber-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                <span className="text-white text-5xl font-serif">M</span>
             </div>
             <div className="h-3 w-2/3 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto"></div>
          </div>
        </div>

        {/* Awareness Floating Visuals - Right Side */}
        <div className="hidden 2xl:block absolute right-20 top-1/2 -translate-y-1/2 space-y-16 pointer-events-none">
          {/* Brand Story Mockup */}
          <div className="animate-float-reverse bg-white dark:bg-gray-800 p-8 rounded-[4rem] shadow-2xl w-80 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-4 h-4 rounded-full bg-red-400"></div>
              <div className="w-4 h-4 rounded-full bg-yellow-400"></div>
              <div className="w-4 h-4 rounded-full bg-green-400"></div>
            </div>
            <div className="w-full h-40 bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-500 rounded-[2.5rem] mb-6 shadow-xl relative overflow-hidden group">
               <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="absolute inset-0 flex items-center justify-center">
                  <Box className="text-white/40 w-20 h-20" />
               </div>
            </div>
            <div className="space-y-4">
              <div className="h-4 w-full bg-indigo-500/20 rounded-full"></div>
              <div className="h-4 w-5/6 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
              <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded-full"></div>
              <div className="h-4 w-2/3 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
            </div>
          </div>

          {/* Brand Motion Preview */}
          <div className="animate-float-slow bg-gray-900 p-4 rounded-[2.5rem] shadow-2xl mr-16 border-8 border-gray-800/50 flex flex-col items-center">
             <div className="w-48 h-32 bg-indigo-900 rounded-2xl relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/40 to-transparent"></div>
                <Play className="text-white w-12 h-12 fill-current opacity-80" />
                <div className="absolute bottom-2 left-2 right-2 h-1 bg-white/20 rounded-full overflow-hidden">
                   <div className="h-full bg-blue-500 w-2/3 animate-pulse"></div>
                </div>
             </div>
             <span className="mt-4 text-[11px] font-black text-blue-400 uppercase tracking-widest">Motion Asset V1.0</span>
          </div>

          {/* Social Feedback Mockup */}
          <div className="animate-float-reverse delay-300 bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 flex items-center space-x-4">
             <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center shadow-inner">
                <Heart className="text-pink-600 w-6 h-6 fill-current" />
             </div>
             <div>
                <p className="text-sm font-bold">"Stunning Identity!"</p>
                <p className="text-[10px] text-gray-400 italic">Generated by Markova AI</p>
             </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="animate-float flex flex-col items-center">
          <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 via-blue-600 to-purple-600 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-blue-500/50 relative overflow-hidden group mb-10 scale-125">
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Sparkles className="text-white w-12 h-12" />
          </div>
          
          <div className="space-y-6 max-w-5xl mx-auto">
            <h1 className="text-7xl md:text-[10rem] font-black tracking-tighter animate-reveal animate-shimmer leading-[0.85] pb-4">
              Markova AI
            </h1>
            <p className="text-2xl md:text-3xl text-gray-600 dark:text-gray-300 font-light leading-tight animate-reveal delay-200 max-w-3xl mx-auto">
              Automate your brand's soul. Logos, narratives, and cinematic motion powered by elite intelligence.
            </p>
          </div>
        </div>

        <div className="animate-reveal delay-300 flex flex-col items-center space-y-6">
          <button 
            onClick={scrollToFeatures}
            className="px-12 py-6 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-black text-xl shadow-[0_20px_50px_rgba(59,130,246,0.3)] transition-all hover:scale-110 active:scale-95 flex items-center space-x-3 group"
          >
            <span>Start Crafting</span>
            <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest animate-pulse">Scroll to explore automation tools</p>
        </div>
      </section>

      {/* Feature Grid Section */}
      <section ref={featureSectionRef} className="py-40 w-full max-w-7xl px-4 relative z-10">
        <div className="animate-reveal delay-400">
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-center text-gray-800 dark:text-white tracking-tighter">The Design Suite</h2>
          <p className="text-xl text-gray-500 text-center mb-24 max-w-2xl mx-auto font-medium">Four core pillars of brand automation, engineered for maximum impact and aesthetic precision.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {[
            { id: 'logo', title: 'Logo Engine', desc: '12 high-fidelity visual concepts tailored to your brand keywords.', icon: <ImageIcon size={32} />, delay: 'delay-100', color: 'blue' },
            { id: 'video', title: 'Brand Motion', desc: 'Transform static logos into cinematic 720p brand films with Veo 3.1.', icon: <Film size={32} />, delay: 'delay-200', color: 'indigo' },
            { id: 'tagline', title: 'Tagline Lab', desc: 'Short, punchy, and memorable catchphrases that stick to the mind.', icon: <Copy size={32} />, delay: 'delay-300', color: 'purple' },
            { id: 'description', title: 'Narrative AI', desc: 'Deep, rich, and professional company stories and product descriptions.', icon: <ChevronRight size={32} />, delay: 'delay-400', color: 'pink' }
          ].map((feature) => (
            <div 
              key={feature.id}
              onClick={() => setView(feature.id as AppView)}
              className={`staggered-item animate-reveal ${feature.delay} group relative p-12 bg-white/40 dark:bg-gray-900/40 backdrop-blur-3xl rounded-[3.5rem] border border-gray-100 dark:border-gray-800 hover:border-blue-500/50 transition-all cursor-pointer shadow-sm hover:shadow-[0_40px_80px_rgba(0,0,0,0.15)] hover:-translate-y-6 flex flex-col items-center text-center space-y-8 overflow-hidden`}
            >
              {/* Card Decoration */}
              <div className={`absolute -top-20 -right-20 w-40 h-40 bg-${feature.color}-500/10 rounded-full blur-[40px] group-hover:bg-${feature.color}-500/30 transition-colors`}></div>
              
              <div className={`p-6 bg-${feature.color}-50 dark:bg-${feature.color}-900/30 text-${feature.color}-600 dark:text-${feature.color}-400 rounded-[2rem] group-hover:rotate-12 transition-transform duration-700 shadow-lg`}>
                {feature.icon}
              </div>
              <div className="space-y-3">
                <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">{feature.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-base font-medium">{feature.desc}</p>
              </div>
              <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 font-bold opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-4 transition-all duration-500">
                <span>Try Tool</span>
                <ArrowLeft size={18} className="rotate-180" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const renderLogoFlow = () => (
    <div className="max-w-6xl mx-auto py-20 px-4 w-full">
      <div className="flex items-center space-x-4 mb-12">
        <button onClick={() => setView('home')} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-gray-600 dark:text-gray-400" />
        </button>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Logo Generator</h2>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-6">
          <Loader2 className="animate-spin text-blue-600" size={64} />
          <p className="text-lg text-gray-600 dark:text-gray-400 text-center font-medium max-w-md">{statusMessage}</p>
          <p className="text-sm text-gray-400 animate-pulse">Running multiple parallel generations for maximum variety...</p>
        </div>
      ) : (
        <>
          {logoStep === 1 && (
            <div className="max-w-xl mx-auto space-y-6 animate-reveal">
              <label className="block text-xl font-medium text-gray-700 dark:text-gray-200">What's your Brand Name?</label>
              <input 
                type="text" 
                value={logoReq.brandName}
                onChange={(e) => setLogoReq({ ...logoReq, brandName: e.target.value })}
                placeholder="e.g. Renlar"
                className="w-full p-4 bg-gray-50 dark:bg-gray-800 border-b-2 border-gray-200 dark:border-gray-700 focus:border-blue-600 outline-none text-2xl transition-all font-bold"
              />
              <button 
                disabled={!logoReq.brandName}
                onClick={() => setLogoStep(2)}
                className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold disabled:opacity-50 hover:bg-blue-700 transition-colors"
              >
                Next
              </button>
            </div>
          )}

          {logoStep === 2 && (
            <div className="max-w-xl mx-auto space-y-6 animate-reveal">
              <label className="block text-xl font-medium text-gray-700 dark:text-gray-200">Give us some keywords</label>
              <textarea 
                value={logoReq.keywords}
                onChange={(e) => setLogoReq({ ...logoReq, keywords: e.target.value })}
                placeholder="e.g. tech, innovative, luxury, minimal..."
                className="w-full p-6 h-48 bg-gray-50 dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-3xl focus:border-blue-600 outline-none text-lg font-medium"
              />
              <div className="flex space-x-4">
                <button onClick={() => setLogoStep(1)} className="flex-1 py-4 bg-gray-200 dark:bg-gray-700 rounded-xl font-bold">Back</button>
                <button 
                  disabled={!logoReq.keywords}
                  onClick={() => setLogoStep(3)}
                  className="flex-[2] py-4 bg-blue-600 text-white rounded-xl font-bold disabled:opacity-50 hover:bg-blue-700"
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {logoStep === 3 && (
            <div className="max-w-4xl mx-auto space-y-12 animate-reveal">
              <div className="text-center">
                <h3 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">Brand Palette</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">Define your visual colors for maximum aesthetic impact.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-8 p-10 bg-white dark:bg-gray-800 rounded-[3rem] border border-gray-100 dark:border-gray-700 shadow-2xl">
                  {/* Logo Color Picker */}
                  <div className="space-y-4">
                    <label className="flex items-center space-x-2 text-xl font-black text-gray-700 dark:text-gray-200">
                      <Palette size={24} className="text-indigo-500" />
                      <span>Logo Element</span>
                    </label>
                    <div className="flex items-center space-x-4">
                      <input 
                        type="color" 
                        value={logoReq.logoColor}
                        onChange={(e) => setLogoReq({ ...logoReq, logoColor: e.target.value })}
                        className="w-20 h-20 rounded-full cursor-pointer border-4 border-white dark:border-gray-600 shadow-lg shrink-0 hover:scale-110 transition-transform"
                      />
                      <input 
                        type="text" 
                        value={logoReq.logoColor}
                        onChange={(e) => setLogoReq({ ...logoReq, logoColor: e.target.value })}
                        className="flex-1 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl outline-none font-mono uppercase font-black text-xl text-blue-600"
                      />
                    </div>
                  </div>

                  {/* Background Color Picker */}
                  <div className="space-y-4">
                    <label className="flex items-center space-x-2 text-xl font-black text-gray-700 dark:text-gray-200">
                      <div className="w-6 h-6 border-4 border-indigo-500 rounded-lg" />
                      <span>Canvas Color</span>
                    </label>
                    <div className="flex items-center space-x-4">
                      <input 
                        type="color" 
                        value={logoReq.bgColor}
                        onChange={(e) => setLogoReq({ ...logoReq, bgColor: e.target.value })}
                        className="w-20 h-20 rounded-full cursor-pointer border-4 border-white dark:border-gray-600 shadow-lg shrink-0 hover:scale-110 transition-transform"
                      />
                      <input 
                        type="text" 
                        value={logoReq.bgColor}
                        onChange={(e) => setLogoReq({ ...logoReq, bgColor: e.target.value })}
                        className="flex-1 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl outline-none font-mono uppercase font-black text-xl text-blue-600"
                      />
                    </div>
                  </div>
                </div>

                {/* Combined Preview */}
                <div className="flex flex-col items-center space-y-6">
                  <p className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Real-time Mood Preview</p>
                  <div 
                    className="w-80 h-80 rounded-[4rem] shadow-[0_50px_100px_rgba(0,0,0,0.2)] flex items-center justify-center transition-all duration-500 border-8 border-white dark:border-gray-800 hover:scale-105"
                    style={{ backgroundColor: logoReq.bgColor }}
                  >
                    <div className="flex flex-col items-center">
                      <Sparkles className="w-24 h-24 mb-4 transition-colors duration-500" style={{ color: logoReq.logoColor }} />
                      <span className="text-4xl font-black transition-colors duration-500 tracking-tighter" style={{ color: logoReq.logoColor }}>
                        {logoReq.brandName || "Renlar"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-6 max-w-xl mx-auto">
                <button onClick={() => setLogoStep(2)} className="flex-1 py-5 bg-gray-200 dark:bg-gray-700 rounded-2xl font-black text-lg hover:bg-gray-300 transition-colors">Back</button>
                <button 
                  onClick={handleLogoSubmit}
                  className="flex-[2] py-5 bg-blue-600 text-white rounded-2xl font-black text-xl shadow-2xl shadow-blue-500/30 hover:scale-[1.02] active:scale-95 transition-transform"
                >
                  Generate 12 Logos
                </button>
              </div>
            </div>
          )}

          {logoStep === 4 && (
            <div className="space-y-12 animate-reveal">
              <div className="flex flex-col md:flex-row justify-between items-center gap-6 px-2">
                <div className="space-y-1 text-center md:text-left">
                  <h3 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter">Asset Library</h3>
                  <p className="text-lg text-gray-500 dark:text-gray-400 font-medium">12 bespoke concepts generated for "{logoReq.brandName}"</p>
                </div>
                <div className="flex items-center space-x-4">
                  <button 
                    onClick={downloadAllLogos}
                    className="flex items-center space-x-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-black text-lg transition-all shadow-xl active:scale-95"
                  >
                    <Download size={22} />
                    <span>Download All</span>
                  </button>
                  <button 
                    onClick={handleLogoSubmit}
                    className="flex items-center space-x-3 px-8 py-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-800 dark:text-white rounded-full font-black text-lg transition-all shadow-sm active:scale-95"
                  >
                    <RefreshCw size={20} />
                    <span>Regenerate</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
                {generatedLogosList.length > 0 ? (
                  generatedLogosList.map((url, i) => (
                    <div key={i} className="group relative rounded-[3rem] overflow-hidden bg-white shadow-2xl aspect-square border-8 border-white dark:border-gray-800 hover:scale-[1.05] transition-all hover:z-20">
                      <img src={url} alt={`Logo variation ${i + 1}`} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[6px]">
                        <button 
                          onClick={() => downloadImage(url, i)}
                          className="p-6 bg-white text-black rounded-full hover:scale-110 active:scale-90 transition-transform flex items-center space-x-4 shadow-2xl"
                        >
                          <Download size={28} />
                          <span className="font-black text-xl">Save</span>
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full py-20 text-center text-gray-500 bg-gray-50 dark:bg-gray-900/50 rounded-[4rem] border-4 border-dashed border-gray-100 dark:border-gray-800">
                    No assets generated. Try refreshing or changing your keywords!
                  </div>
                )}
              </div>
              
              <div className="flex flex-col md:flex-row gap-8 pt-20 border-t border-gray-100 dark:border-gray-800">
                <button onClick={() => setView('video')} className="flex-1 py-6 bg-gradient-to-r from-indigo-600 to-indigo-800 text-white rounded-3xl font-black text-xl flex items-center justify-center space-x-4 shadow-2xl hover:scale-[1.02] transition-transform">
                  <Film size={28} /> <span>Create Brand Film</span>
                </button>
                <button onClick={() => setView('tagline')} className="flex-1 py-6 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-3xl font-black text-xl flex items-center justify-center space-x-4 shadow-2xl hover:scale-[1.02] transition-transform">
                  <Sparkles size={28} /> <span>Define Taglines</span>
                </button>
                <button onClick={() => { setLogoStep(1); setView('home'); }} className="flex-1 py-6 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white rounded-3xl font-black text-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                  Exit to Home
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );

  const renderVideoView = () => (
    <div className="max-w-4xl mx-auto py-20 px-4 w-full">
      <div className="flex items-center space-x-4 mb-12">
        <button onClick={() => setView('home')} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-gray-600 dark:text-gray-400" />
        </button>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Brand Motion (Veo 3.1)</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8 animate-reveal">
          <div className="space-y-4">
            <label className="block text-lg font-medium">1. Upload Image (Logo or Product)</label>
            <div className="relative h-64 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-3xl flex flex-col items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-all overflow-hidden bg-white dark:bg-gray-900 shadow-inner">
              {videoInputImage ? (
                <>
                  <img src={videoInputImage} className="w-full h-full object-contain" alt="Preview" />
                  <button onClick={() => setVideoInputImage(null)} className="absolute top-4 right-4 p-2 bg-red-500 text-white rounded-full hover:scale-110 transition-transform shadow-lg"><RefreshCw size={16}/></button>
                </>
              ) : (
                <>
                  <ImageIcon size={48} className="text-gray-300 mb-2" />
                  <p className="text-sm text-gray-400 font-bold">Drop asset here</p>
                  <input type="file" onChange={(e) => handleImageUpload(e, 'video')} className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" />
                </>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-lg font-medium">2. Animation Style</label>
            <textarea 
              value={videoPrompt}
              onChange={(e) => setVideoPrompt(e.target.value)}
              placeholder="e.g. Elegant liquid metal animation with cinematic lighting..."
              className="w-full p-5 h-32 bg-gray-50 dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-3xl outline-none focus:border-indigo-600 transition-all shadow-sm font-medium"
            />
          </div>

          <div className="space-y-4">
            <label className="block text-lg font-medium">3. Frame Format</label>
            <div className="flex gap-4">
              <button 
                onClick={() => setVideoAspectRatio('16:9')}
                className={`flex-1 py-4 rounded-2xl border-2 font-black transition-all shadow-sm ${videoAspectRatio === '16:9' ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
              >
                Landscape
              </button>
              <button 
                onClick={() => setVideoAspectRatio('9:16')}
                className={`flex-1 py-4 rounded-2xl border-2 font-black transition-all shadow-sm ${videoAspectRatio === '9:16' ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
              >
                Portrait
              </button>
            </div>
          </div>

          <button 
            onClick={handleVideoSubmit}
            disabled={loading || !videoInputImage}
            className="w-full py-6 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-3xl font-black text-xl shadow-2xl flex items-center justify-center space-x-3 disabled:opacity-50 hover:scale-[1.01] transition-transform"
          >
            {loading ? <Loader2 className="animate-spin" /> : <><Play size={24} /> <span>Animate Film</span></>}
          </button>
        </div>

        <div className="flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 rounded-[4rem] p-10 border border-gray-100 dark:border-gray-800 relative min-h-[450px] shadow-2xl overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full animate-spin-slow bg-[conic-gradient(from_0deg,_transparent,_rgba(59,130,246,0.05))] pointer-events-none"></div>
          {loading ? (
            <div className="flex flex-col items-center space-y-6 text-center p-10 bg-white dark:bg-gray-800 rounded-[3rem] shadow-2xl z-10">
              <Loader2 className="animate-spin text-indigo-600" size={56} />
              <div className="space-y-2">
                <p className="text-xl font-black text-gray-900 dark:text-white">{statusMessage}</p>
                <p className="text-sm text-gray-500 font-bold uppercase tracking-widest animate-pulse">Encoding Cinematic Frames</p>
              </div>
            </div>
          ) : generatedVideoUrl ? (
            <div className="w-full h-full flex flex-col items-center animate-reveal z-10">
              <video src={generatedVideoUrl} controls className="w-full rounded-[2.5rem] shadow-[0_50px_100px_rgba(0,0,0,0.3)] border-8 border-white dark:border-gray-800" />
              <a 
                href={generatedVideoUrl} 
                download="markova-motion.mp4" 
                className="mt-10 flex items-center space-x-3 px-10 py-4 bg-white text-black rounded-full font-black text-lg shadow-2xl hover:scale-105 transition-all border border-gray-200"
              >
                <Download size={24} />
                <span>Export Film</span>
              </a>
            </div>
          ) : (
            <div className="text-center space-y-6 z-10">
              <div className="w-24 h-24 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <Film size={48} className="text-gray-400 dark:text-gray-600" />
              </div>
              <p className="text-gray-400 dark:text-gray-600 font-bold text-lg">Cinema output will render here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderTaglineView = () => (
    <div className="max-w-3xl mx-auto py-20 px-4 w-full animate-reveal">
      <div className="flex items-center space-x-4 mb-12">
        <button onClick={() => setView('home')} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-gray-600 dark:text-gray-400" />
        </button>
        <h2 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter">Tagline Laboratory</h2>
      </div>

      <div className="space-y-8">
        <div className="space-y-4">
          <label className="block text-xl font-bold text-gray-700 dark:text-gray-200">What are you building?</label>
          <textarea 
            value={taglineInput}
            onChange={(e) => setTaglineInput(e.target.value)}
            placeholder="e.g. A fast grocery delivery service for urban busy professionals..."
            className="w-full p-8 h-48 bg-gray-50 dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-[2.5rem] focus:border-blue-600 outline-none text-xl shadow-sm transition-all font-medium"
          />
        </div>
        <button 
          onClick={handleTaglineSubmit}
          disabled={loading || !taglineInput}
          className="w-full py-6 bg-blue-600 text-white rounded-3xl font-black text-xl shadow-2xl shadow-blue-500/30 flex items-center justify-center space-x-3 disabled:opacity-50 hover:scale-[1.01] transition-transform"
        >
          {loading ? <Loader2 className="animate-spin" /> : <><Sparkles size={24} /> <span>Synthesize Taglines</span></>}
        </button>
      </div>

      {generatedTaglines.length > 0 && (
        <div className="mt-20 space-y-8">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Curated Concepts</h3>
          </div>
          {generatedTaglines.map((tag, i) => (
            <div 
              key={i} 
              className="group p-10 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[3rem] flex flex-col md:flex-row items-center justify-between hover:border-blue-500 transition-all shadow-xl hover:shadow-[0_50px_100px_rgba(0,0,0,0.1)] animate-reveal"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <p className="text-3xl font-black text-gray-900 dark:text-white italic text-center md:text-left tracking-tight">"{tag}"</p>
              <button 
                onClick={() => copyToClipboard(tag, `tag-${i}`)}
                className={`mt-8 md:mt-0 flex items-center space-x-3 px-8 py-4 rounded-full font-black text-lg transition-all border-4 shadow-lg active:scale-95 ${copiedId === `tag-${i}` ? 'bg-green-600 text-white border-green-400' : 'bg-blue-600 text-white border-blue-400 hover:bg-blue-700'}`}
              >
                {copiedId === `tag-${i}` ? (
                  <>
                    <CheckCircle2 size={24} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={24} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderDescriptionView = () => (
    <div className="max-w-4xl mx-auto py-20 px-4 w-full animate-reveal">
      <div className="flex items-center space-x-4 mb-12">
        <button onClick={() => setView('home')} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-gray-600 dark:text-gray-400" />
        </button>
        <h2 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter">Narrative Engine</h2>
      </div>

      <div className="space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
                <label className="block text-xl font-bold text-gray-700 dark:text-gray-200">Core Mission & Values</label>
                <textarea 
                    value={descInput}
                    onChange={(e) => setDescInput(e.target.value)}
                    placeholder="Tell us about your brand's mission, values, and products..."
                    className="w-full p-8 h-72 bg-gray-50 dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-[2.5rem] focus:border-blue-600 outline-none text-lg shadow-sm font-medium"
                />
            </div>
            <div className="space-y-4">
                <label className="block text-xl font-bold text-gray-700 dark:text-gray-200">Visual DNA (Optional)</label>
                <div className="relative h-72 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-[2.5rem] flex flex-col items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-all overflow-hidden bg-white dark:bg-gray-900 shadow-inner group">
                    {descImage ? (
                        <>
                            <img src={descImage} className="w-full h-full object-cover" alt="Preview" />
                            <button onClick={() => setDescImage(null)} className="absolute top-4 right-4 p-3 bg-red-500 text-white rounded-full hover:scale-110 transition-transform shadow-2xl z-10"><RefreshCw size={20}/></button>
                        </>
                    ) : (
                        <>
                            <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-3xl mb-4 group-hover:scale-110 transition-transform">
                              <ImageIcon size={48} className="text-gray-400" />
                            </div>
                            <p className="text-sm text-gray-400 font-black uppercase tracking-widest">Upload Mood Asset</p>
                            <input type="file" onChange={(e) => handleImageUpload(e, 'desc')} className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" />
                        </>
                    )}
                </div>
            </div>
        </div>

        <button 
          onClick={handleDescSubmit}
          disabled={loading || !descInput}
          className="w-full py-6 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white rounded-[2rem] font-black text-2xl shadow-2xl flex items-center justify-center space-x-3 disabled:opacity-50 hover:scale-[1.01] transition-transform"
        >
          {loading ? <Loader2 className="animate-spin" /> : <><FileText size={28} /> <span>Write Brand Story</span></>}
        </button>

        {generatedDesc && (
          <div className="mt-20 p-12 bg-white dark:bg-gray-900 rounded-[4rem] border border-gray-100 dark:border-gray-800 shadow-[0_50px_100px_rgba(0,0,0,0.2)] animate-reveal relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600" />
            
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
                <div className="space-y-2 text-center md:text-left">
                  <h3 className="text-5xl font-black text-gray-900 dark:text-white tracking-tighter">Your Brand Soul</h3>
                  <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">Elite Intelligence Copywriting</p>
                </div>
                <button 
                  onClick={() => copyToClipboard(generatedDesc, 'desc-main')} 
                  className={`flex items-center space-x-4 px-10 py-5 rounded-full font-black text-xl transition-all shadow-2xl active:scale-95 ${copiedId === 'desc-main' ? 'bg-green-600 text-white shadow-green-500/20' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-500/20'}`}
                >
                    {copiedId === 'desc-main' ? <><CheckCircle2 size={28} /> <span>Story Saved</span></> : <><Copy size={28} /> <span>Copy Narrative</span></>}
                </button>
            </div>
            
            <div className="prose prose-2xl dark:prose-invert max-w-none text-gray-700 dark:text-gray-200 leading-[2] font-medium whitespace-pre-wrap selection:bg-blue-600 selection:text-white tracking-tight">
              {generatedDesc}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen transition-colors duration-500 ${theme === Theme.DARK ? 'bg-gray-950 text-white' : 'bg-white text-gray-900'}`}>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 dark:bg-gray-950/70 backdrop-blur-3xl border-b border-gray-100 dark:border-gray-800 shadow-sm transition-all h-24 flex items-center">
        <div className="max-w-7xl mx-auto px-8 w-full flex items-center justify-between">
          <div className="flex items-center space-x-4 cursor-pointer group" onClick={() => setView('home')}>
            <div className="w-12 h-12 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center group-hover:rotate-[15deg] transition-transform shadow-xl shadow-indigo-500/20">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            <span className="text-3xl font-black tracking-tighter group-hover:text-blue-600 transition-colors">Markova AI</span>
          </div>

          <div className="flex items-center space-x-6">
            <button 
              onClick={toggleTheme}
              className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-600 dark:text-gray-300 hover:scale-110 transition-all border border-gray-200 dark:border-gray-700 shadow-lg"
              aria-label="Toggle Theme"
            >
              {theme === Theme.DARK ? <Sun size={24} /> : <Moon size={24} />}
            </button>
            
            <div className="hidden md:flex items-center space-x-4">
              <button className="px-6 py-3 text-base font-black hover:text-blue-600 transition-colors">Login</button>
              <button className="px-8 py-3 bg-gray-950 dark:bg-white text-white dark:text-black rounded-full text-base font-black hover:scale-105 transition-all shadow-xl active:scale-95">Register</button>
              <button className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors shadow-blue-500/30 shadow-2xl active:scale-90" aria-label="Portal Access">
                <LogIn size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24">
        {view === 'home' && renderHome()}
        {view === 'logo' && renderLogoFlow()}
        {view === 'video' && renderVideoView()}
        {view === 'tagline' && renderTaglineView()}
        {view === 'description' && renderDescriptionView()}
      </main>

      <footer className="py-32 border-t border-gray-100 dark:border-gray-900 text-center text-gray-500 dark:text-gray-400 bg-gray-50/50 dark:bg-gray-900/20 transition-all">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-[1.5rem] flex items-center justify-center mb-6 shadow-2xl shadow-indigo-500/20 animate-float">
              <Sparkles className="text-white w-8 h-8" />
            </div>
            <p className="text-2xl font-black text-gray-900 dark:text-white tracking-tighter">Markova AI Branding</p>
            <p className="text-sm font-bold uppercase tracking-widest mt-2 text-gray-400">GenAI Brand Automation</p>
          </div>
          <p className="text-lg font-medium italic">Empowering the next generation of founders through elite intelligence.</p>
          <div className="flex justify-center items-center space-x-10 mt-12">
            <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 underline decoration-blue-600/30 underline-offset-8 font-black transition-colors uppercase text-sm tracking-widest">Billing Info</a>
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            <a href="#" className="hover:text-blue-600 font-black transition-colors uppercase text-sm tracking-widest">Privacy</a>
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            <a href="#" className="hover:text-blue-600 font-black transition-colors uppercase text-sm tracking-widest">Terms</a>
          </div>
          <p className="mt-20 text-xs font-bold text-gray-400/50">© 2025 Markova AI. All Rights Reserved. Built with Gemini 3 Pro.</p>
        </div>
      </footer>
    </div>
  );
}
