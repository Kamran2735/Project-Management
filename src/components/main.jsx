"use client";

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Area, AreaChart } from 'recharts';
import { CheckCircle, Circle, Clock, DollarSign, Code, Palette, Brain, Book, Users, BarChart3, TrendingUp, Star, AlertTriangle, Lightbulb, Target, Calendar, Zap, Settings, Eye, AlertCircle, CheckSquare, Timer, Flame, Award, Plus, Edit3, Trash2, Save, X, Play, Pause, RotateCcw, Filter, Search } from 'lucide-react';

const ProjectDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [completedTasks, setCompletedTasks] = useState(new Set());
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [timeTracking, setTimeTracking] = useState({});
  const [activeTimer, setActiveTimer] = useState(null);
  const [currentSprint, setCurrentSprint] = useState(1);
  const [notes, setNotes] = useState({});
  const [editingTask, setEditingTask] = useState(null);
  const [newTaskInput, setNewTaskInput] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentWeek, setCurrentWeek] = useState(1);
  const [actualProgress, setActualProgress] = useState({});

  // Project data structure - starting from scratch
  const [projectData, setProjectData] = useState({
    components: [
      {
        id: 'frontend',
        name: 'Interactive Web Frontend',
        icon: <Palette className="w-6 h-6" />,
        description: 'Immersive fantasy-themed website capturing your novel\'s essence',
        timeEstimate: '6-8 weeks',
        cost: '$2,000-4,000',
        difficulty: 'Medium-High',
        priority: 'High',
        status: 'Not Started',
        completion: 0,
        startWeek: 1,
        endWeek: 8,
        features: [
          'Responsive fantasy-themed design',
          'Interactive character galleries',
          'Immersive world maps with Three.js',
          'Chapter previews with visual elements',
          'User authentication system',
          'Reading progress tracking',
          'Dark/light theme toggle',
          'Mobile-optimized experience',
          'Animation and micro-interactions',
          'SEO optimization'
        ],
        techStack: [
          'Next.js 14+', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 
          'Three.js', 'Supabase', 'Vercel', 'Prisma ORM'
        ],
        risks: [
          { level: 'Medium', description: 'Performance issues with 3D elements', mitigation: 'Use LOD and optimization techniques' },
          { level: 'Low', description: 'Cross-browser compatibility', mitigation: 'Comprehensive testing strategy' },
          { level: 'Medium', description: 'Mobile optimization complexity', mitigation: 'Mobile-first design approach' }
        ],
        tasks: [
          { id: 'fe1', name: 'Design system & wireframes', estimate: '1 week', priority: 'High', dependencies: [], status: 'todo' },
          { id: 'fe2', name: 'Component library development', estimate: '2 weeks', priority: 'High', dependencies: ['fe1'], status: 'todo' },
          { id: 'fe3', name: 'Character gallery implementation', estimate: '1 week', priority: 'Medium', dependencies: ['fe2'], status: 'todo' },
          { id: 'fe4', name: 'Interactive world map with Three.js', estimate: '2 weeks', priority: 'Medium', dependencies: ['fe2'], status: 'todo' },
          { id: 'fe5', name: 'Reading interface', estimate: '1 week', priority: 'High', dependencies: ['fe2'], status: 'todo' },
          { id: 'fe6', name: 'User system integration', estimate: '1 week', priority: 'High', dependencies: ['fe5'], status: 'todo' },
          { id: 'fe7', name: 'Performance optimization', estimate: '1 week', priority: 'Medium', dependencies: ['fe3', 'fe4'], status: 'todo' }
        ]
      },
      {
        id: 'novel',
        name: 'Digital Novel Platform',
        icon: <Book className="w-6 h-6" />,
        description: 'Enhanced reading experience with multimedia integration',
        timeEstimate: '4-6 weeks',
        cost: '$1,500-3,000',
        difficulty: 'Medium',
        priority: 'High',
        status: 'Not Started',
        completion: 0,
        startWeek: 3,
        endWeek: 9,
        features: [
          'Chapter-by-chapter release system',
          'Interactive character profiles',
          'Embedded artwork and illustrations',
          'Audio narration integration',
          'Reader comments and discussions',
          'Bookmark and note-taking',
          'Progress tracking and statistics',
          'Mobile reading optimization',
          'Offline reading capability',
          'Social sharing features'
        ],
        techStack: [
          'MDX', 'Prisma', 'PostgreSQL', 'Cloudinary', 
          'Socket.io', 'Stripe', 'PWA technologies'
        ],
        risks: [
          { level: 'Low', description: 'Content management complexity', mitigation: 'Use proven CMS solutions' },
          { level: 'Medium', description: 'Reader engagement retention', mitigation: 'Implement gamification elements' },
          { level: 'Low', description: 'Media file management', mitigation: 'Cloud storage with CDN' }
        ],
        tasks: [
          { id: 'nv1', name: 'Content management system', estimate: '2 weeks', priority: 'High', dependencies: [], status: 'todo' },
          { id: 'nv2', name: 'Reading interface design', estimate: '1 week', priority: 'High', dependencies: ['fe2'], status: 'todo' },
          { id: 'nv3', name: 'Character database schema', estimate: '1 week', priority: 'Medium', dependencies: ['nv1'], status: 'todo' },
          { id: 'nv4', name: 'Comment and discussion system', estimate: '1 week', priority: 'Medium', dependencies: ['nv1'], status: 'todo' },
          { id: 'nv5', name: 'Progress tracking implementation', estimate: '1 week', priority: 'Low', dependencies: ['nv2'], status: 'todo' },
          { id: 'nv6', name: 'Media integration system', estimate: '1 week', priority: 'Medium', dependencies: ['nv1'], status: 'todo' }
        ]
      },
      {
        id: 'ai-models',
        name: 'AI Character Analysis',
        icon: <Brain className="w-6 h-6" />,
        description: 'ML models trained on your novel for personality analysis',
        timeEstimate: '8-12 weeks',
        cost: '$3,000-6,000',
        difficulty: 'High',
        priority: 'Medium-High',
        status: 'Not Started',
        completion: 0,
        startWeek: 9,
        endWeek: 21,
        features: [
          'Advanced personality quiz (non-binary logic)',
          'Dynamic trait prediction',
          'Character compatibility matching',
          'Writing style analysis',
          'Sentiment analysis integration',
          'Personalized character recommendations',
          'Behavioral pattern recognition',
          'Adaptive questioning system'
        ],
        techStack: [
          'Python', 'TensorFlow/PyTorch', 'Hugging Face', 'FastAPI', 
          'Redis', 'Docker', 'OpenAI API', 'Scikit-learn'
        ],
        risks: [
          { level: 'High', description: 'Model accuracy and bias issues', mitigation: 'Extensive testing and validation datasets' },
          { level: 'High', description: 'Training data quality', mitigation: 'Professional data curation and cleaning' },
          { level: 'Medium', description: 'API costs scaling', mitigation: 'Implement caching and rate limiting' }
        ],
        tasks: [
          { id: 'ai1', name: 'Novel text preprocessing & analysis', estimate: '2 weeks', priority: 'High', dependencies: [], status: 'todo' },
          { id: 'ai2', name: 'Character trait extraction system', estimate: '3 weeks', priority: 'High', dependencies: ['ai1'], status: 'todo' },
          { id: 'ai3', name: 'Personality prediction model training', estimate: '4 weeks', priority: 'High', dependencies: ['ai2'], status: 'todo' },
          { id: 'ai4', name: 'API development and deployment', estimate: '2 weeks', priority: 'Medium', dependencies: ['ai3'], status: 'todo' },
          { id: 'ai5', name: 'Model evaluation and fine-tuning', estimate: '2 weeks', priority: 'Medium', dependencies: ['ai4'], status: 'todo' },
          { id: 'ai6', name: 'Integration with frontend', estimate: '1 week', priority: 'High', dependencies: ['ai4', 'fe6'], status: 'todo' }
        ]
      },
      {
        id: 'chatbot',
        name: 'Novel Assistant AI',
        icon: <Users className="w-6 h-6" />,
        description: 'AI assistant that understands your novel\'s world',
        timeEstimate: '6-8 weeks',
        cost: '$2,500-4,500',
        difficulty: 'High',
        priority: 'Medium',
        status: 'Not Started',
        completion: 0,
        startWeek: 13,
        endWeek: 21,
        features: [
          'Context-aware conversations',
          'Character lore explanations',
          'Plot analysis and theories',
          'Spoiler-free intelligent responses',
          'Multi-modal interaction (text/voice)',
          'Personalized reading suggestions',
          'Fan theory discussions',
          'World-building Q&A'
        ],
        techStack: [
          'LangChain', 'Pinecone/Weaviate', 'OpenAI GPT-4', 
          'FastAPI', 'WebSocket', 'Speech APIs'
        ],
        risks: [
          { level: 'High', description: 'Spoiler management complexity', mitigation: 'Progressive disclosure system' },
          { level: 'Medium', description: 'Context consistency', mitigation: 'Robust knowledge graph' },
          { level: 'High', description: 'API usage costs', mitigation: 'Smart caching and usage optimization' }
        ],
        tasks: [
          { id: 'cb1', name: 'Knowledge base architecture', estimate: '2 weeks', priority: 'High', dependencies: ['ai1'], status: 'todo' },
          { id: 'cb2', name: 'Vector database setup', estimate: '1 week', priority: 'High', dependencies: ['cb1'], status: 'todo' },
          { id: 'cb3', name: 'Conversation flow engine', estimate: '2 weeks', priority: 'High', dependencies: ['cb2'], status: 'todo' },
          { id: 'cb4', name: 'Spoiler detection system', estimate: '2 weeks', priority: 'High', dependencies: ['cb3'], status: 'todo' },
          { id: 'cb5', name: 'Voice integration', estimate: '1 week', priority: 'Low', dependencies: ['cb3'], status: 'todo' },
          { id: 'cb6', name: 'Frontend integration & testing', estimate: '1 week', priority: 'Medium', dependencies: ['cb4', 'fe6'], status: 'todo' }
        ]
      },
      {
        id: 'analytics',
        name: 'Data Science Dashboard',
        icon: <BarChart3 className="w-6 h-6" />,
        description: 'Analytics and insights about readers and content',
        timeEstimate: '4-6 weeks',
        cost: '$1,000-2,500',
        difficulty: 'Medium',
        priority: 'Medium',
        status: 'Not Started',
        completion: 0,
        startWeek: 17,
        endWeek: 23,
        features: [
          'Reader engagement heatmaps',
          'Character popularity analytics',
          'Reading pattern insights',
          'Sentiment analysis dashboards',
          'A/B testing framework',
          'Predictive analytics',
          'Real-time usage monitoring',
          'Content performance metrics'
        ],
        techStack: [
          'D3.js', 'Chart.js', 'Python', 'Pandas', 
          'Apache Airflow', 'BigQuery', 'Grafana'
        ],
        risks: [
          { level: 'Medium', description: 'Data privacy compliance', mitigation: 'GDPR/CCPA compliance framework' },
          { level: 'Low', description: 'Analytics accuracy', mitigation: 'Multiple data validation layers' },
          { level: 'Medium', description: 'Performance impact', mitigation: 'Asynchronous processing' }
        ],
        tasks: [
          { id: 'da1', name: 'Analytics architecture design', estimate: '1 week', priority: 'Medium', dependencies: [], status: 'todo' },
          { id: 'da2', name: 'Data collection pipeline', estimate: '2 weeks', priority: 'Medium', dependencies: ['da1'], status: 'todo' },
          { id: 'da3', name: 'Visualization dashboard', estimate: '2 weeks', priority: 'Medium', dependencies: ['da2'], status: 'todo' },
          { id: 'da4', name: 'Automated reporting', estimate: '1 week', priority: 'Low', dependencies: ['da3'], status: 'todo' }
        ]
      }
    ],
    sprints: [
      { id: 1, name: 'Foundation Sprint', weeks: [1, 2, 3, 4], focus: 'Core infrastructure & design', status: 'current' },
      { id: 2, name: 'Content Sprint', weeks: [5, 6, 7, 8], focus: 'Novel platform & reading experience', status: 'planned' },
      { id: 3, name: 'Intelligence Sprint', weeks: [9, 10, 11, 12], focus: 'AI models & character analysis', status: 'planned' },
      { id: 4, name: 'Interaction Sprint', weeks: [13, 14, 15, 16], focus: 'Chatbot & user engagement', status: 'planned' },
      { id: 5, name: 'Analytics Sprint', weeks: [17, 18, 19, 20], focus: 'Data science & insights', status: 'planned' },
      { id: 6, name: 'Polish Sprint', weeks: [21, 22, 23, 24], focus: 'Integration & optimization', status: 'planned' }
    ]
  });

  // Timer functionality
  useEffect(() => {
    let interval;
    if (activeTimer) {
      interval = setInterval(() => {
        setTimeTracking(prev => ({
          ...prev,
          [activeTimer]: (prev[activeTimer] || 0) + 1
        }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeTimer]);

  const toggleTimer = (taskId) => {
    if (activeTimer === taskId) {
      setActiveTimer(null);
    } else {
      setActiveTimer(taskId);
    }
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTask = (taskId) => {
    const newCompleted = new Set(completedTasks);
    if (newCompleted.has(taskId)) {
      newCompleted.delete(taskId);
    } else {
      newCompleted.add(taskId);
    }
    setCompletedTasks(newCompleted);
    
    // Update component completion based on completed tasks
    setProjectData(prev => ({
      ...prev,
      components: prev.components.map(comp => {
        const componentTasks = comp.tasks;
        const completedCount = componentTasks.filter(task => newCompleted.has(task.id)).length;
        const newCompletion = Math.round((completedCount / componentTasks.length) * 100);
        return { ...comp, completion: newCompletion };
      })
    }));
  };

  const addTask = (componentId) => {
    if (!newTaskInput.trim()) return;
    
    setProjectData(prev => ({
      ...prev,
      components: prev.components.map(comp => 
        comp.id === componentId ? {
          ...comp,
          tasks: [...comp.tasks, {
            id: `${componentId}-${Date.now()}`,
            name: newTaskInput.trim(),
            estimate: '1 week',
            priority: 'Medium',
            dependencies: [],
            status: 'todo'
          }]
        } : comp
      )
    }));
    setNewTaskInput('');
  };

  const deleteTask = (componentId, taskId) => {
    setProjectData(prev => ({
      ...prev,
      components: prev.components.map(comp => 
        comp.id === componentId ? {
          ...comp,
          tasks: comp.tasks.filter(task => task.id !== taskId)
        } : comp
      )
    }));
    
    // Also remove from completed tasks
    const newCompleted = new Set(completedTasks);
    newCompleted.delete(taskId);
    setCompletedTasks(newCompleted);
  };

  const updateTaskStatus = (componentId, taskId, newStatus) => {
    setProjectData(prev => ({
      ...prev,
      components: prev.components.map(comp => 
        comp.id === componentId ? {
          ...comp,
          tasks: comp.tasks.map(task => 
            task.id === taskId ? { ...task, status: newStatus } : task
          )
        } : comp
      )
    }));
  };

  const addNote = (componentId, note, type = 'note') => {
    setNotes(prev => ({
      ...prev,
      [componentId]: [...(prev[componentId] || []), { 
        id: Date.now(), 
        text: note, 
        timestamp: new Date().toISOString(),
        type
      }]
    }));
  };

  // Generate realistic empty state data
  const generateEmptyTimelineData = () => {
    const weeks = Array.from({ length: 24 }, (_, i) => i + 1);
    return weeks.map(week => {
      const sprint = projectData.sprints.find(s => s.weeks.includes(week));
      return {
        week,
        sprintName: sprint?.name.split(' ')[0] || '',
        plannedProgress: Math.min(100, (week / 24) * 100),
        actualProgress: week <= currentWeek ? (actualProgress[week] || 0) : 0,
        effort: 0, // No effort logged yet
        focus: sprint?.focus || ''
      };
    });
  };

  const OverviewDashboard = () => {
    const totalTasks = projectData.components.reduce((acc, comp) => acc + comp.tasks.length, 0);
    const avgCompletion = projectData.components.reduce((acc, comp) => acc + comp.completion, 0) / projectData.components.length;
    
    return (
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 rounded-xl p-4 border border-slate-700/50 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Overall Progress</p>
                <p className="text-2xl font-bold text-slate-300">0%</p>
                <p className="text-xs text-slate-500">Ready to begin!</p>
              </div>
              <Target className="w-8 h-8 text-slate-400" />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-900/90 to-indigo-900/90 rounded-xl p-4 border border-blue-700/50 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-300 text-sm">Current Week</p>
                <p className="text-2xl font-bold text-blue-200">Week {currentWeek}</p>
                <p className="text-xs text-blue-400">Foundation phase</p>
              </div>
              <Calendar className="w-8 h-8 text-blue-300" />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-violet-900/90 to-purple-900/90 rounded-xl p-4 border border-violet-700/50 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-violet-300 text-sm">Tasks Ready</p>
                <p className="text-2xl font-bold text-violet-200">{totalTasks}</p>
                <p className="text-xs text-violet-400">{completedTasks.size} completed</p>
              </div>
              <CheckSquare className="w-8 h-8 text-violet-300" />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-emerald-900/90 to-teal-900/90 rounded-xl p-4 border border-emerald-700/50 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-300 text-sm">Time Logged</p>
                <p className="text-2xl font-bold text-emerald-200">
                  {Object.values(timeTracking).reduce((acc, time) => acc + time, 0) > 0 
                    ? `${Math.floor(Object.values(timeTracking).reduce((acc, time) => acc + time, 0) / 3600)}h` 
                    : '0h'
                  }
                </p>
                <p className="text-xs text-emerald-400">
                  {activeTimer ? 'Timer running' : 'No active timer'}
                </p>
              </div>
              <Timer className="w-8 h-8 text-emerald-300" />
            </div>
          </div>
        </div>

        {/* Project Roadmap Visualization */}
        <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
          <h3 className="text-xl font-bold mb-4 flex items-center text-slate-100">
            <TrendingUp className="w-5 h-5 mr-2 text-emerald-400" />
            Project Roadmap - 24 Week Journey
          </h3>
          <div className="mb-4 flex items-center gap-4">
            <button 
              onClick={() => setCurrentWeek(Math.max(1, currentWeek - 1))}
              className="bg-slate-800/80 hover:bg-slate-700/80 px-3 py-1 rounded-lg text-sm transition-colors border border-slate-600/50"
            >
              ← Previous Week
            </button>
            <span className="text-emerald-400 font-bold">Current: Week {currentWeek}</span>
            <button 
              onClick={() => setCurrentWeek(Math.min(24, currentWeek + 1))}
              className="bg-slate-800/80 hover:bg-slate-700/80 px-3 py-1 rounded-lg text-sm transition-colors border border-slate-600/50"
            >
              Next Week →
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={generateEmptyTimelineData()}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="week" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(15, 23, 42, 0.95)', 
                  border: '1px solid rgba(71, 85, 105, 0.5)',
                  borderRadius: '8px',
                  color: '#e2e8f0'
                }}
                formatter={(value, name) => [
                  `${value.toFixed(1)}%`, 
                  name === 'plannedProgress' ? 'Planned Progress' : 'Actual Progress'
                ]}
              />
              <Area type="monotone" dataKey="plannedProgress" stackId="1" stroke="#10b981" fill="rgba(16, 185, 129, 0.1)" />
              <Area type="monotone" dataKey="actualProgress" stackId="2" stroke="#3b82f6" fill="rgba(59, 130, 246, 0.1)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Component Status Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectData.components.map((component) => (
            <div key={component.id} className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="text-slate-300">{component.icon}</div>
                  <h4 className="text-lg font-semibold ml-3 text-slate-100">{component.name}</h4>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-slate-400">0%</div>
                  <div className="text-xs text-red-400">Not Started</div>
                </div>
              </div>
              
              <div className="w-full bg-slate-800/80 rounded-full h-2 mb-4">
                <div className="h-full bg-slate-600/50 rounded-full w-0 transition-all duration-500" />
              </div>
              
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="flex items-center">
                  <Clock className="w-3 h-3 mr-1 text-amber-400" />
                  <span className="text-slate-300">{component.timeEstimate}</span>
                </div>
                <div className="flex items-center">
                  <DollarSign className="w-3 h-3 mr-1 text-emerald-400" />
                  <span className="text-slate-300">{component.cost}</span>
                </div>
              </div>
              
              <div className="mt-3 text-xs text-slate-400">
                Weeks {component.startWeek}-{component.endWeek}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Start Guide */}
        <div className="bg-gradient-to-r from-emerald-900/80 to-teal-900/80 rounded-xl p-6 border border-emerald-700/50 backdrop-blur-sm">
          <h3 className="text-xl font-bold mb-4 flex items-center text-slate-100">
            <Lightbulb className="w-5 h-5 mr-2 text-amber-400" />
            🚀 Getting Started Guide
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-900/60 rounded-lg p-4 border border-slate-700/30">
              <div className="text-emerald-400 font-bold mb-2">Step 1: Plan</div>
              <p className="text-sm text-slate-300">Review components and adjust timelines in the Components tab</p>
            </div>
            <div className="bg-slate-900/60 rounded-lg p-4 border border-slate-700/30">
              <div className="text-blue-400 font-bold mb-2">Step 2: Start Tasks</div>
              <p className="text-sm text-slate-300">Begin with high-priority tasks and start time tracking</p>
            </div>
            <div className="bg-slate-900/60 rounded-lg p-4 border border-slate-700/30">
              <div className="text-violet-400 font-bold mb-2">Step 3: Track Progress</div>
              <p className="text-sm text-slate-300">Mark tasks as complete and monitor component progress</p>
            </div>
            <div className="bg-slate-900/60 rounded-lg p-4 border border-slate-700/30">
              <div className="text-amber-400 font-bold mb-2">Step 4: Adapt</div>
              <p className="text-sm text-slate-300">Use analytics to optimize workflow and adjust plans</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ComponentDetailView = ({ component }) => {
    const filteredTasks = component.tasks.filter(task => {
      const matchesPriority = filterPriority === 'all' || task.priority.toLowerCase() === filterPriority;
      const matchesSearch = searchTerm === '' || task.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesPriority && matchesSearch;
    });

    return (
      <div className="space-y-6">
        {/* Component Header with Progress */}
        <div className="bg-gradient-to-r from-slate-900/95 to-slate-800/95 rounded-xl p-6 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <div className="text-slate-300">{component.icon}</div>
              <h2 className="text-2xl font-bold ml-3 text-slate-100">{component.name}</h2>
            </div>
            <div className="text-right">
              <div className="text-sm text-slate-400">Completion</div>
              <div className="text-3xl font-bold text-slate-400">{component.completion}%</div>
              <div className="text-xs text-red-400">Not Started</div>
            </div>
          </div>
          <p className="text-slate-300 mb-4">{component.description}</p>
          
          {/* Enhanced Progress Bar */}
          <div className="w-full bg-slate-800/80 rounded-full h-4 mb-4 relative overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-400 to-blue-400 rounded-full transition-all duration-500"
              style={{ width: `${component.completion}%` }}
            />
            <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-100">
              {component.completion}% Complete
            </div>
          </div>
          
          {/* Status badges */}
          <div className="flex flex-wrap gap-2">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              component.status === 'Not Started' ? 'bg-red-900/50 text-red-300 border border-red-700/50' :
              component.status === 'In Progress' ? 'bg-amber-900/50 text-amber-300 border border-amber-700/50' :
              component.status === 'Ready' ? 'bg-emerald-900/50 text-emerald-300 border border-emerald-700/50' :
              'bg-slate-800/50 text-slate-300 border border-slate-700/50'
            }`}>
              {component.status}
            </span>
            <span className="bg-violet-900/50 text-violet-300 px-3 py-1 rounded-full text-sm border border-violet-700/50">
              {component.priority} Priority
            </span>
            <span className="bg-orange-900/50 text-orange-300 px-3 py-1 rounded-full text-sm border border-orange-700/50">
              {component.difficulty} Difficulty
            </span>
            <span className="bg-blue-900/50 text-blue-300 px-3 py-1 rounded-full text-sm border border-blue-700/50">
              Weeks {component.startWeek}-{component.endWeek}
            </span>
          </div>
        </div>

        {/* Interactive Task Management */}
        <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold flex items-center text-slate-100">
              <CheckSquare className="w-5 h-5 mr-2 text-emerald-400" />
              Task Management
            </h3>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-slate-800/80 border border-slate-600/50 rounded-lg pl-10 pr-3 py-2 text-sm text-slate-200 placeholder-slate-400 focus:border-blue-500 focus:outline-none"
                />
              </div>
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="bg-slate-800/80 border border-slate-600/50 rounded-lg px-3 py-2 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
              >
                <option value="all">All Priorities</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>
          
          <div className="space-y-3">
            {filteredTasks.map((task) => (
              <div 
                key={task.id}
                className="flex items-center justify-between p-4 bg-slate-800/40 rounded-lg hover:bg-slate-700/40 transition-all duration-200 group border border-slate-700/30"
              >
                <div className="flex items-center flex-1">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="mr-3 hover:scale-110 transition-transform"
                  >
                    {completedTasks.has(task.id) ? (
                      <CheckCircle className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-400" />
                    )}
                  </button>
                  <div className="flex-1">
                    <span className={completedTasks.has(task.id) ? 'line-through text-slate-400' : 'text-slate-200'}>
                      {task.name}
                    </span>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-xs text-slate-400">{task.estimate}</span>
                      <span className={`text-xs px-2 py-1 rounded border ${
                        task.priority === 'High' ? 'bg-red-900/50 text-red-300 border-red-700/50' :
                        task.priority === 'Medium' ? 'bg-amber-900/50 text-amber-300 border-amber-700/50' :
                        'bg-emerald-900/50 text-emerald-300 border-emerald-700/50'
                      }`}>
                        {task.priority}
                      </span>
                      {task.dependencies.length > 0 && (
                        <span className="text-xs text-orange-300">
                          Depends on: {task.dependencies.length} task(s)
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => toggleTimer(task.id)}
                    className={`p-2 rounded-lg transition-colors border ${
                      activeTimer === task.id 
                        ? 'bg-red-900/50 text-red-300 hover:bg-red-800/50 border-red-700/50' 
                        : 'bg-emerald-900/50 text-emerald-300 hover:bg-emerald-800/50 border-emerald-700/50'
                    }`}
                  >
                    {activeTimer === task.id ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <div className="text-xs text-slate-400 min-w-[60px]">
                    {formatTime(timeTracking[task.id] || 0)}
                  </div>
                  <button
                    onClick={() => deleteTask(component.id, task.id)}
                    className="p-2 rounded-lg bg-red-900/50 text-red-300 hover:bg-red-800/50 transition-colors border border-red-700/50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            
            {/* Add New Task */}
            <div className="flex gap-2 mt-4">
              <input
                type="text"
                placeholder="Add new task..."
                value={newTaskInput}
                onChange={(e) => setNewTaskInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTask(component.id)}
                className="flex-1 bg-slate-800/80 border border-slate-600/50 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-400 focus:border-blue-500 focus:outline-none"
              />
              <button
                onClick={() => addTask(component.id)}
                className="bg-emerald-900/50 hover:bg-emerald-800/50 text-emerald-300 px-4 py-2 rounded-lg transition-colors flex items-center border border-emerald-700/50"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add
              </button>
            </div>
          </div>
        </div>

        {/* Features & Tech Stack Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
            <h3 className="text-lg font-bold mb-4 flex items-center text-slate-100">
              <Star className="w-5 h-5 mr-2 text-amber-400" />
              Key Features ({component.features.length})
            </h3>
            <ul className="space-y-2 max-h-64 overflow-y-auto">
              {component.features.map((feature, idx) => (
                <li key={idx} className="text-sm text-slate-300 flex items-center p-2 hover:bg-slate-800/40 rounded transition-colors">
                  <div className="w-2 h-2 bg-amber-400 rounded-full mr-3" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
            <h3 className="text-lg font-bold mb-4 flex items-center text-slate-100">
              <Code className="w-5 h-5 mr-2 text-blue-400" />
              Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {component.techStack.map((tech, idx) => (
                <span key={idx} className="bg-blue-900/50 text-blue-300 px-3 py-1 rounded-full text-sm hover:bg-blue-800/50 transition-colors cursor-pointer border border-blue-700/50">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-4 text-xs text-slate-400">
              Click any technology to learn more or find documentation
            </div>
          </div>
        </div>

        {/* Risk Management */}
        <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
          <h3 className="text-lg font-bold mb-4 flex items-center text-slate-100">
            <AlertTriangle className="w-5 h-5 mr-2 text-red-400" />
            Risk Assessment & Mitigation
          </h3>
          <div className="space-y-3">
            {component.risks.map((risk, idx) => (
              <div key={idx} className="p-4 bg-slate-800/40 rounded-lg border-l-4 border-red-400">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-200 font-medium">{risk.description}</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${
                    risk.level === 'High' ? 'bg-red-900/50 text-red-300 border-red-700/50' :
                    risk.level === 'Medium' ? 'bg-amber-900/50 text-amber-300 border-amber-700/50' :
                    'bg-emerald-900/50 text-emerald-300 border-emerald-700/50'
                  }`}>
                    {risk.level} Risk
                  </span>
                </div>
                <div className="text-sm text-slate-300">
                  <strong>Mitigation:</strong> {risk.mitigation}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notes & Observations */}
        <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
          <h3 className="text-lg font-bold mb-4 flex items-center text-slate-100">
            <Edit3 className="w-5 h-5 mr-2 text-violet-400" />
            Notes & Observations
          </h3>
          <div className="space-y-3">
            {(notes[component.id] || []).map((note) => (
              <div key={note.id} className={`p-3 rounded-lg border-l-4 ${
                note.type === 'risk' ? 'bg-red-900/20 border-red-400' : 
                note.type === 'idea' ? 'bg-blue-900/20 border-blue-400' :
                'bg-violet-900/20 border-violet-400'
              }`}>
                <div className="flex justify-between items-start">
                  <p className="text-slate-200 flex-1">{note.text}</p>
                  <button
                    onClick={() => setNotes(prev => ({
                      ...prev,
                      [component.id]: prev[component.id].filter(n => n.id !== note.id)
                    }))}
                    className="text-red-400 hover:text-red-300 ml-2"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <p className="text-xs text-slate-400">
                    {new Date(note.timestamp).toLocaleDateString()} at {new Date(note.timestamp).toLocaleTimeString()}
                  </p>
                  <span className={`text-xs px-2 py-1 rounded border ${
                    note.type === 'risk' ? 'bg-red-900/50 text-red-300 border-red-700/50' :
                    note.type === 'idea' ? 'bg-blue-900/50 text-blue-300 border-blue-700/50' :
                    'bg-violet-900/50 text-violet-300 border-violet-700/50'
                  }`}>
                    {note.type}
                  </span>
                </div>
              </div>
            ))}
            
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Add note, idea, or observation..."
                className="flex-1 bg-slate-800/80 border border-slate-600/50 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-400 focus:border-blue-500 focus:outline-none"
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && e.target.value.trim()) {
                    addNote(component.id, e.target.value.trim(), 'note');
                    e.target.value = '';
                  }
                }}
              />
              <button 
                onClick={() => {
                  const input = document.querySelector('input[placeholder="Add note, idea, or observation..."]');
                  if (input.value.trim()) {
                    addNote(component.id, input.value.trim(), 'idea');
                    input.value = '';
                  }
                }}
                className="bg-blue-900/50 hover:bg-blue-800/50 text-blue-300 px-4 py-2 rounded-lg transition-colors border border-blue-700/50"
              >
                Idea
              </button>
              <button 
                onClick={() => {
                  const input = document.querySelector('input[placeholder="Add note, idea, or observation..."]');
                  if (input.value.trim()) {
                    addNote(component.id, input.value.trim(), 'risk');
                    input.value = '';
                  }
                }}
                className="bg-red-900/50 hover:bg-red-800/50 text-red-300 px-4 py-2 rounded-lg transition-colors border border-red-700/50"
              >
                Risk
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const BudgetView = () => {
    const budgetData = [
      { category: 'Development', planned: 8000, spent: 0, remaining: 8000 },
      { category: 'AI/ML Services', planned: 4000, spent: 0, remaining: 4000 },
      { category: 'Infrastructure', planned: 2000, spent: 0, remaining: 2000 },
      { category: 'Design Assets', planned: 1500, spent: 0, remaining: 1500 },
      { category: 'Tools & Licenses', planned: 500, spent: 0, remaining: 500 }
    ];

    const totalBudget = budgetData.reduce((acc, item) => acc + item.planned, 0);
    const totalSpent = budgetData.reduce((acc, item) => acc + item.spent, 0);

    return (
      <div className="space-y-6">
        {/* Budget Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-emerald-900/90 to-teal-900/90 rounded-xl p-6 border border-emerald-700/50 backdrop-blur-sm">
            <div className="text-center">
              <p className="text-emerald-300 text-sm mb-2">Total Budget</p>
              <p className="text-3xl font-bold text-emerald-200">${totalBudget.toLocaleString()}</p>
              <p className="text-xs text-emerald-400">Ready to allocate</p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-900/90 to-indigo-900/90 rounded-xl p-6 border border-blue-700/50 backdrop-blur-sm">
            <div className="text-center">
              <p className="text-blue-300 text-sm mb-2">Spent</p>
              <p className="text-3xl font-bold text-blue-200">${totalSpent.toLocaleString()}</p>
              <p className="text-xs text-blue-400">0% of budget used</p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-violet-900/90 to-purple-900/90 rounded-xl p-6 border border-violet-700/50 backdrop-blur-sm">
            <div className="text-center">
              <p className="text-violet-300 text-sm mb-2">Remaining</p>
              <p className="text-3xl font-bold text-violet-200">${(totalBudget - totalSpent).toLocaleString()}</p>
              <p className="text-xs text-violet-400">100% available</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Budget Allocation Chart */}
          <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
            <h3 className="text-xl font-bold mb-4 text-slate-100">Budget Allocation</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={budgetData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="category" stroke="#64748b" angle={-45} textAnchor="end" height={80} />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(71, 85, 105, 0.5)', color: '#e2e8f0' }} />
                <Bar dataKey="planned" fill="#3b82f6" name="Planned" />
                <Bar dataKey="spent" fill="#ef4444" name="Spent" />
                <Bar dataKey="remaining" fill="#10b981" name="Remaining" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Budget Breakdown */}
          <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
            <h3 className="text-xl font-bold mb-4 text-slate-100">Financial Breakdown</h3>
            <div className="space-y-4">
              {budgetData.map((item, idx) => (
                <div key={idx} className="bg-slate-800/40 rounded-lg p-4 hover:bg-slate-700/40 transition-colors border border-slate-700/30">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-slate-200">{item.category}</h4>
                    <div className="text-right">
                      <div className="text-sm text-emerald-400">${item.remaining.toLocaleString()} available</div>
                      <div className="text-xs text-slate-400">${item.planned.toLocaleString()} budgeted</div>
                    </div>
                  </div>
                  <div className="w-full bg-slate-800/60 rounded-full h-3 relative">
                    <div 
                      className="h-full bg-gradient-to-r from-slate-500 to-slate-600 rounded-full transition-all duration-500"
                      style={{ width: `${(item.spent / item.planned) * 100}%` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-200">
                      {item.spent === 0 ? 'Unspent' : `${Math.round((item.spent / item.planned) * 100)}% used`}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cost Projection & Budget Planning */}
        <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
          <h3 className="text-xl font-bold mb-4 text-slate-100">Monthly Operating Costs Projection</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={Array.from({length: 12}, (_, i) => ({
              month: `Month ${i + 1}`,
              hosting: i === 0 ? 0 : 50 + (i * 5),
              ai: i === 0 ? 0 : 100 + (i * 25),
              tools: i === 0 ? 0 : 80 + (i * 10),
              total: i === 0 ? 0 : 230 + (i * 40)
            }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(71, 85, 105, 0.5)', color: '#e2e8f0' }} />
              <Line type="monotone" dataKey="hosting" stroke="#10b981" strokeWidth={2} name="Hosting" />
              <Line type="monotone" dataKey="ai" stroke="#ef4444" strokeWidth={2} name="AI Services" />
              <Line type="monotone" dataKey="tools" stroke="#3b82f6" strokeWidth={2} name="Tools" />
              <Line type="monotone" dataKey="total" stroke="#f59e0b" strokeWidth={3} name="Total" />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 text-sm text-slate-400">
            💡 Projected costs start at $0 and scale with usage as features go live
          </div>
        </div>
      </div>
    );
  };

  const TimelineView = () => {
    const weeks = Array.from({length: 24}, (_, i) => i + 1);
    
    return (
      <div className="space-y-6">
        {/* Interactive Week Navigator */}
        <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-slate-100">Week Navigator</h3>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setCurrentWeek(Math.max(1, currentWeek - 1))}
                className="bg-slate-800/80 hover:bg-slate-700/80 px-3 py-2 rounded-lg transition-colors border border-slate-600/50"
                disabled={currentWeek === 1}
              >
                ← Previous
              </button>
              <span className="bg-amber-900/50 text-amber-300 px-4 py-2 rounded-lg font-bold border border-amber-700/50">
                Week {currentWeek} of 24
              </span>
              <button 
                onClick={() => setCurrentWeek(Math.min(24, currentWeek + 1))}
                className="bg-slate-800/80 hover:bg-slate-700/80 px-3 py-2 rounded-lg transition-colors border border-slate-600/50"
                disabled={currentWeek === 24}
              >
                Next →
              </button>
            </div>
          </div>
          
          {/* Week Progress Bar */}
          <div className="w-full bg-slate-800/60 rounded-full h-6 relative mb-4">
            <div 
              className="h-full bg-gradient-to-r from-violet-400 to-blue-400 rounded-full transition-all duration-500"
              style={{ width: `${(currentWeek / 24) * 100}%` }}
            />
            <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-slate-100">
              {Math.round((currentWeek / 24) * 100)}% through project timeline
            </div>
          </div>
          
          {/* Current Week Details */}
          <div className="bg-slate-800/40 rounded-lg p-4 border border-slate-700/30">
            <h4 className="font-bold mb-2 text-slate-200">Week {currentWeek} Focus:</h4>
            {currentWeek <= 4 && <p className="text-slate-300">🏗️ Foundation Sprint - Setting up core infrastructure and design systems</p>}
            {currentWeek >= 5 && currentWeek <= 8 && <p className="text-slate-300">📚 Content Sprint - Building the novel platform and reading experience</p>}
            {currentWeek >= 9 && currentWeek <= 12 && <p className="text-slate-300">🧠 Intelligence Sprint - Developing AI models and character analysis</p>}
            {currentWeek >= 13 && currentWeek <= 16 && <p className="text-slate-300">💬 Interaction Sprint - Creating chatbot and user engagement features</p>}
            {currentWeek >= 17 && currentWeek <= 20 && <p className="text-slate-300">📊 Analytics Sprint - Building data science and insights platform</p>}
            {currentWeek >= 21 && currentWeek <= 24 && <p className="text-slate-300">✨ Polish Sprint - Integration, optimization, and final touches</p>}
          </div>
        </div>

        {/* Enhanced Gantt Chart */}
        <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
          <h3 className="text-xl font-bold mb-4 text-slate-100">Interactive Gantt Timeline</h3>
          <div className="overflow-x-auto">
            <div className="min-w-[1000px]">
              {/* Week headers with sprint indicators */}
              <div className="flex border-b border-slate-700/50 pb-2 mb-4">
                <div className="w-56 font-semibold text-slate-200">Component</div>
                {weeks.map(week => {
                  const sprint = projectData.sprints.find(s => s.weeks.includes(week));
                  return (
                    <div key={week} className="w-10 text-center relative">
                      <div className={`text-xs mb-1 ${week === currentWeek ? 'text-amber-400 font-bold' : 'text-slate-400'}`}>
                        W{week}
                      </div>
                      {sprint && week === sprint.weeks[0] && (
                        <div className="absolute -bottom-6 left-0 right-0 text-xs text-center text-cyan-400">
                          {sprint.name.split(' ')[0]}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              
              {/* Component timelines with interactive elements */}
              <div className="mt-6">
                {projectData.components.map((component) => (
                  <div key={component.id} className="flex items-center mb-4 group">
                    <div className="w-56 text-sm font-medium pr-4 text-slate-200">
                      <div className="flex items-center">
                        <div className="text-slate-300">{component.icon}</div>
                        <span className="ml-2">{component.name}</span>
                      </div>
                      <div className="text-xs text-slate-400 mt-1">
                        {component.completion}% complete
                      </div>
                    </div>
                    <div className="flex">
                      {weeks.map(week => {
                        const isInRange = week >= component.startWeek && week <= component.endWeek;
                        const isCurrentWeek = week === currentWeek;
                        const isCompleted = false; // No progress yet
                        const isFuture = week > currentWeek;
                        
                        return (
                          <div 
                            key={week} 
                            className={`w-10 h-8 border cursor-pointer transition-all hover:scale-110 ${
                              isCurrentWeek ? 'ring-2 ring-amber-400 bg-amber-900/40 border-amber-600' :
                              isCompleted ? 'bg-emerald-600/60 border-emerald-500' :
                              isInRange && !isFuture ? 'bg-blue-600/40 hover:bg-blue-500/60 border-blue-600/50' :
                              isInRange && isFuture ? 'bg-violet-600/30 hover:bg-violet-500/50 border-violet-600/50' :
                              'bg-slate-800/40 hover:bg-slate-700/60 border-slate-700/50'
                            }`}
                            title={`Week ${week}: ${isInRange ? component.name : 'Not scheduled'}`}
                            onClick={() => setCurrentWeek(week)}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Timeline Legend */}
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-emerald-600/60 rounded mr-2" />
              <span className="text-slate-300">Completed</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-blue-600/40 rounded mr-2" />
              <span className="text-slate-300">In Progress</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-violet-600/30 rounded mr-2" />
              <span className="text-slate-300">Planned</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-slate-800/40 rounded mr-2" />
              <span className="text-slate-300">Not Scheduled</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 ring-2 ring-amber-400 rounded mr-2" />
              <span className="text-slate-300">Current Week</span>
            </div>
          </div>
        </div>

        {/* Sprint Planning */}
        <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
          <h3 className="text-xl font-bold mb-4 text-slate-100">Sprint Planning & Milestones</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projectData.sprints.map((sprint) => (
              <div 
                key={sprint.id} 
                className={`p-4 rounded-lg border-2 transition-all cursor-pointer hover:scale-105 ${
                  currentSprint === sprint.id 
                    ? 'bg-amber-900/40 border-amber-600 shadow-lg shadow-amber-500/20' 
                    : sprint.status === 'current'
                    ? 'bg-blue-900/40 border-blue-600'
                    : 'bg-slate-800/40 border-slate-700/50 hover:border-violet-600/50'
                }`}
                onClick={() => setCurrentSprint(sprint.id)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-slate-100">{sprint.name}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full border ${
                    sprint.status === 'current' ? 'bg-emerald-900/50 text-emerald-300 border-emerald-700/50' :
                    'bg-slate-800/50 text-slate-400 border-slate-700/50'
                  }`}>
                    {sprint.status}
                  </span>
                </div>
                <p className="text-sm text-slate-300 mb-3">{sprint.focus}</p>
                <div className="text-xs text-slate-400 mb-2">
                  Weeks {sprint.weeks[0]}-{sprint.weeks[sprint.weeks.length - 1]}
                </div>
                <div className="w-full bg-slate-800/60 rounded-full h-2">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      sprint.status === 'current' ? 'bg-gradient-to-r from-blue-400 to-cyan-400' :
                      'bg-gradient-to-r from-slate-500 to-slate-600'
                    }`}
                    style={{ width: sprint.status === 'current' ? '15%' : '0%' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Major Milestones */}
        <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
          <h3 className="text-xl font-bold mb-4 text-slate-100">Major Milestones & Deliverables</h3>
          <div className="space-y-4">
            {[
              { milestone: 'Project Kickoff & Setup', week: 1, status: 'current', description: 'Repository setup, initial planning, design mockups', deliverable: 'Development environment ready' },
              { milestone: 'MVP Website Launch', week: 6, status: 'upcoming', description: 'Basic website with novel content and core features', deliverable: 'Functional website with reading interface' },
              { milestone: 'AI Character Quiz Beta', week: 12, status: 'planned', description: 'First AI-powered feature release for testing', deliverable: 'Working personality analysis system' },
              { milestone: 'Chatbot Integration', week: 16, status: 'planned', description: 'Interactive AI assistant goes live', deliverable: 'Novel-aware chatbot with context understanding' },
              { milestone: 'Analytics Dashboard', week: 20, status: 'planned', description: 'Full data insights platform', deliverable: 'Comprehensive analytics and reporting system' },
              { milestone: 'Full Platform Launch', week: 24, status: 'planned', description: 'Complete integrated experience', deliverable: 'Production-ready platform with all features' }
            ].map((milestone, idx) => (
              <div 
                key={idx} 
                className={`p-4 rounded-lg border-l-4 transition-all hover:bg-slate-800/30 ${
                  milestone.status === 'current' ? 'bg-blue-900/20 border-blue-400' :
                  milestone.status === 'upcoming' ? 'bg-amber-900/20 border-amber-400' :
                  'bg-violet-900/20 border-violet-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`w-4 h-4 rounded-full mr-4 ${
                      milestone.status === 'current' ? 'bg-blue-400 animate-pulse' :
                      milestone.status === 'upcoming' ? 'bg-amber-400' :
                      'bg-violet-400'
                    }`} />
                    <div>
                      <h4 className="font-semibold text-slate-100">{milestone.milestone}</h4>
                      <p className="text-sm text-slate-300">{milestone.description}</p>
                      <p className="text-xs text-emerald-300 mt-1">
                        <strong>Deliverable:</strong> {milestone.deliverable}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-amber-400 font-bold">Week {milestone.week}</div>
                    <div className={`text-xs capitalize px-2 py-1 rounded border ${
                      milestone.status === 'current' ? 'bg-blue-900/50 text-blue-300 border-blue-700/50' :
                      milestone.status === 'upcoming' ? 'bg-amber-900/50 text-amber-300 border-amber-700/50' :
                      'bg-violet-900/50 text-violet-300 border-violet-700/50'
                    }`}>
                      {milestone.status}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dependencies Visualization */}
        <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
          <h3 className="text-xl font-bold mb-4 text-slate-100">Task Dependencies Map</h3>
          <div className="text-sm text-slate-400 mb-4">
            Understanding task relationships and blocking dependencies
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projectData.components.slice(0, 2).map((component) => (
              <div key={component.id} className="bg-slate-800/40 rounded-lg p-4 border border-slate-700/30">
                <h4 className="font-bold mb-3 text-amber-400">{component.name}</h4>
                <div className="space-y-2">
                  {component.tasks.map((task, idx) => (
                    <div key={task.id} className="flex items-center text-sm">
                      <div className={`w-3 h-3 rounded-full mr-3 ${
                        task.dependencies.length === 0 ? 'bg-emerald-400' : 'bg-red-400'
                      }`} />
                      <span className="flex-1 text-slate-300">{task.name}</span>
                      {task.dependencies.length > 0 && (
                        <span className="text-xs text-orange-400">
                          Blocked by {task.dependencies.length}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const AnalyticsView = () => {
    // Empty state analytics showing potential
    const emptyMetrics = [
      { name: 'Tasks', current: 0, target: 100, unit: 'completed' },
      { name: 'Velocity', current: 0, target: 15, unit: 'tasks/week' },
      { name: 'Quality', current: 0, target: 95, unit: '% bug-free' },
      { name: 'Budget', current: 0, target: 16000, unit: '$ spent' }
    ];

    return (
      <div className="space-y-6">
        {/* Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {emptyMetrics.map((metric, idx) => (
            <div key={idx} className="bg-slate-900/95 backdrop-blur-md rounded-xl p-4 border border-slate-700/50">
              <div className="text-center">
                <h4 className="text-sm text-slate-400 mb-2">{metric.name}</h4>
                <div className="text-2xl font-bold text-slate-300 mb-1">
                  {metric.current}
                  <span className="text-sm text-slate-400">/{metric.target}</span>
                </div>
                <div className="text-xs text-slate-500">{metric.unit}</div>
                <div className="w-full bg-slate-800/60 rounded-full h-2 mt-2">
                  <div className="h-full bg-slate-600/50 rounded-full w-0 transition-all duration-500" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Productivity Insights (Empty State) */}
        <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
          <h3 className="text-xl font-bold mb-4 text-slate-100">Productivity Insights</h3>
          <div className="text-center py-12">
            <BarChart3 className="w-16 h-16 text-slate-400 mx-auto mb-4 opacity-50" />
            <h4 className="text-xl font-semibold text-slate-300 mb-2">No Data Yet</h4>
            <p className="text-slate-400 max-w-md mx-auto">
              Start completing tasks and tracking time to see detailed productivity insights, 
              velocity trends, and performance analytics.
            </p>
            <button className="mt-4 bg-violet-900/50 hover:bg-violet-800/50 text-violet-300 px-6 py-2 rounded-lg transition-colors border border-violet-700/50">
              View Sample Analytics
            </button>
          </div>
        </div>

        {/* Time Tracking Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
            <h3 className="text-xl font-bold mb-4 text-slate-100">Time Tracking Summary</h3>
            {Object.keys(timeTracking).length > 0 ? (
              <div className="space-y-3">
                {Object.entries(timeTracking).map(([taskId, seconds]) => {
                  const task = projectData.components
                    .flatMap(c => c.tasks)
                    .find(t => t.id === taskId);
                  return (
                    <div key={taskId} className="flex justify-between items-center p-3 bg-slate-800/40 rounded-lg border border-slate-700/30">
                      <span className="text-slate-300">{task?.name || taskId}</span>
                      <span className="text-amber-400 font-mono">{formatTime(seconds)}</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <Timer className="w-12 h-12 text-slate-400 mx-auto mb-3 opacity-50" />
                <p className="text-slate-400">No time logged yet</p>
                <p className="text-sm text-slate-500">Start a timer on any task to track your progress</p>
              </div>
            )}
          </div>

          <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
            <h3 className="text-xl font-bold mb-4 text-slate-100">Weekly Goals</h3>
            <div className="space-y-3">
              <div className="p-3 bg-slate-800/40 rounded-lg border-l-4 border-blue-400">
                <h4 className="font-semibold text-blue-300">Week {currentWeek} Goals</h4>
                <ul className="text-sm text-slate-300 mt-2 space-y-1">
                  <li>• Set up development environment</li>
                  <li>• Create initial wireframes</li>
                  <li>• Define component architecture</li>
                  <li>• Begin design system</li>
                </ul>
              </div>
              <div className="p-3 bg-slate-800/40 rounded-lg border border-slate-700/30">
                <h4 className="font-semibold text-violet-300">Success Metrics</h4>
                <p className="text-sm text-slate-300 mt-1">
                  Complete 3-5 foundation tasks, establish development workflow, 
                  and create first visual mockups.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ResourcesView = () => (
    <div className="space-y-6">
      {/* Learning Resources */}
      <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
        <h3 className="text-xl font-bold mb-4 flex items-center text-slate-100">
          <Book className="w-5 h-5 mr-2 text-emerald-400" />
          Learning Resources & Documentation
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { category: 'Frontend Development', resources: ['Next.js Docs', 'Three.js Tutorials', 'Tailwind CSS Guide', 'React Best Practices'], color: 'blue' },
            { category: 'AI/ML Development', resources: ['TensorFlow Guides', 'Hugging Face Hub', 'LangChain Docs', 'OpenAI API Reference'], color: 'violet' },
            { category: 'Novel Platform', resources: ['MDX Documentation', 'Prisma ORM Guide', 'Socket.io Docs', 'PWA Development'], color: 'emerald' }
          ].map((category, idx) => (
            <div key={idx} className={`bg-slate-800/40 rounded-lg p-4 border border-slate-700/30`}>
              <h4 className={`font-bold text-slate-200 mb-3`}>{category.category}</h4>
              <ul className="space-y-2">
                {category.resources.map((resource, ridx) => (
                  <li key={ridx} className={`text-sm text-slate-300 hover:text-slate-200 cursor-pointer transition-colors`}>
                    📚 {resource}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Tools & Environment Setup */}
      <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50">
        <h3 className="text-xl font-bold mb-4 text-slate-100">Development Environment Checklist</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h4 className="font-semibold text-amber-400">Essential Tools</h4>
            {[
              'Node.js 18+ installed',
              'VS Code with extensions',
              'Git repository created',
              'Package.json configured',
              'Environment variables set',
              'Database connection tested'
            ].map((tool, idx) => (
              <div key={idx} className="flex items-center p-2 hover:bg-slate-800/40 rounded transition-colors">
                <Circle className="w-4 h-4 text-slate-400 mr-3" />
                <span className="text-slate-300">{tool}</span>
              </div>
            ))}
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold text-amber-400">Optional Enhancements</h4>
            {[
              'Docker setup for containers',
              'CI/CD pipeline configuration',
              'Testing framework setup',
              'Code quality tools',
              'Monitoring and logging',
              'Backup and deployment scripts'
            ].map((tool, idx) => (
              <div key={idx} className="flex items-center p-2 hover:bg-slate-800/40 rounded transition-colors">
                <Circle className="w-4 h-4 text-slate-400 mr-3" />
                <span className="text-slate-300">{tool}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const tabs = [
    { id: 'overview', name: 'Overview', icon: <Eye className="w-4 h-4" /> },
    { id: 'components', name: 'Components', icon: <Settings className="w-4 h-4" /> },
    { id: 'budget', name: 'Budget', icon: <DollarSign className="w-4 h-4" /> },
    { id: 'timeline', name: 'Timeline', icon: <Calendar className="w-4 h-4" /> },
    { id: 'analytics', name: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'resources', name: 'Resources', icon: <Book className="w-4 h-4" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent mb-4">
            🏰 Fantasy Novel Project Control Center
          </h1>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto">
            Your comprehensive mission control dashboard for building the ultimate fusion of storytelling, 
            web development, and AI-powered reader engagement. Ready to begin your journey!
          </p>
          <div className="mt-4 bg-emerald-900/50 border border-emerald-700/50 rounded-lg p-3 inline-block backdrop-blur-sm">
            <p className="text-emerald-300 text-sm">
              🚀 <strong>Project Status:</strong> Ready to launch! All systems prepared for development.
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-6 py-3 rounded-full transition-all duration-300 font-medium ${
                activeTab === tab.id 
                  ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-500/25 scale-105 border border-violet-500/50' 
                  : 'bg-slate-800/60 text-slate-300 hover:bg-slate-700/60 hover:text-slate-200 hover:scale-105 border border-slate-700/50'
              }`}
            >
              {tab.icon}
              <span className="ml-2">{tab.name}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        {activeTab === 'overview' && <OverviewDashboard />}
        
        {activeTab === 'components' && (
          <div className="space-y-6">
            {/* Component Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {projectData.components.map((component) => (
                <div 
                  key={component.id}
                  className={`bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border cursor-pointer transition-all duration-300 hover:bg-slate-800/60 hover:scale-105 ${
                    selectedComponent === component.id ? 'border-amber-400 bg-slate-800/60 scale-105 shadow-lg shadow-amber-400/20' : 'border-slate-700/50'
                  }`}
                  onClick={() => setSelectedComponent(selectedComponent === component.id ? null : component.id)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <div className="text-slate-300">{component.icon}</div>
                      <h3 className="text-lg font-semibold ml-3 text-slate-100">{component.name}</h3>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-slate-400">0%</div>
                      <div className="text-xs text-red-400">Not Started</div>
                    </div>
                  </div>
                  
                  <div className="w-full bg-slate-800/60 rounded-full h-3 mb-4">
                    <div className="h-full bg-slate-600/50 rounded-full w-0 transition-all duration-500" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center">
                      <Clock className="w-3 h-3 mr-1 text-amber-400" />
                      <span className="text-slate-300">{component.timeEstimate}</span>
                    </div>
                    <div className="flex items-center">
                      <DollarSign className="w-3 h-3 mr-1 text-emerald-400" />
                      <span className="text-slate-300">{component.cost}</span>
                    </div>
                  </div>
                  
                  <div className="mt-3 flex justify-between items-center">
                    <span className="text-xs text-slate-400">
                      {component.tasks.length} tasks ready
                    </span>
                    <span className="text-xs text-blue-400">
                      Week {component.startWeek}-{component.endWeek}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Detailed Component View */}
            {selectedComponent && (
              <ComponentDetailView 
                component={projectData.components.find(c => c.id === selectedComponent)} 
              />
            )}
          </div>
        )}
        
        {activeTab === 'budget' && <BudgetView />}
        {activeTab === 'timeline' && <TimelineView />}
        {activeTab === 'analytics' && <AnalyticsView />}
        {activeTab === 'resources' && <ResourcesView />}

        {/* Enhanced Quick Actions Panel */}
        <div className="fixed bottom-6 right-6 space-y-3">
          {/* Active Timer Display */}
          {activeTimer && (
            <div className="bg-gradient-to-r from-emerald-800 to-teal-800 rounded-xl p-3 shadow-2xl border border-emerald-600/50 backdrop-blur-sm">
              <div className="text-center">
                <div className="text-xs text-emerald-300">Active Timer</div>
                <div className="text-lg font-bold text-emerald-100">
                  {formatTime(timeTracking[activeTimer] || 0)}
                </div>
                <button
                  onClick={() => setActiveTimer(null)}
                  className="text-xs bg-slate-800/60 hover:bg-slate-700/60 px-2 py-1 rounded mt-1 transition-colors border border-slate-600/50"
                >
                  Stop
                </button>
              </div>
            </div>
          )}
          
          {/* Quick Actions */}
          <div className="bg-gradient-to-r from-violet-800 to-purple-800 rounded-xl p-4 shadow-2xl border border-violet-600/50 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setActiveTab('components')}
                className="bg-slate-800/60 hover:bg-slate-700/60 p-2 rounded-lg transition-colors border border-slate-600/50" 
                title="Quick Tasks"
              >
                <CheckSquare className="w-5 h-5" />
              </button>
              <button 
                onClick={() => {
                  const firstTask = projectData.components[0].tasks[0];
                  if (firstTask) toggleTimer(firstTask.id);
                }}
                className="bg-slate-800/60 hover:bg-slate-700/60 p-2 rounded-lg transition-colors border border-slate-600/50"
                title="Start Timer"
              >
                <Timer className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setActiveTab('timeline')}
                className="bg-slate-800/60 hover:bg-slate-700/60 p-2 rounded-lg transition-colors border border-slate-600/50"
                title="Timeline"
              >
                <Calendar className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setActiveTab('analytics')}
                className="bg-slate-800/60 hover:bg-slate-700/60 p-2 rounded-lg transition-colors border border-slate-600/50"
                title="Analytics"
              >
                <BarChart3 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Enhanced Status Footer */}
        <div className="mt-8 text-center">
          <div className="bg-slate-900/95 backdrop-blur-md rounded-xl p-6 border border-slate-700/50 inline-block">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-400 mb-1">0</div>
                <div className="text-slate-400">Tasks Completed</div>
                <div className="w-8 h-1 bg-slate-600 rounded mx-auto mt-2" />
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400 mb-1">{projectData.components.length}</div>
                <div className="text-slate-400">Components Ready</div>
                <div className="w-8 h-1 bg-blue-500 rounded mx-auto mt-2" />
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-400 mb-1">24</div>
                <div className="text-slate-400">Weeks Planned</div>
                <div className="w-8 h-1 bg-amber-500 rounded mx-auto mt-2" />
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-400 mb-1">$16K</div>
                <div className="text-slate-400">Budget Available</div>
                <div className="w-8 h-1 bg-emerald-500 rounded mx-auto mt-2" />
              </div>
            </div>
          </div>
        </div>

        {/* Motivational Call-to-Action */}
        <div className="mt-6 bg-gradient-to-r from-amber-900/60 to-orange-900/60 rounded-xl p-6 border border-amber-700/50 backdrop-blur-sm">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4 flex items-center justify-center text-slate-100">
              <Flame className="w-6 h-6 mr-2 text-amber-400" />
              Ready to Build Something Amazing?
            </h3>
            <p className="text-slate-300 mb-4 max-w-2xl mx-auto">
              Your fantasy novel project is perfectly planned and ready to begin. Start with the Foundation Sprint, 
              track your progress, and watch your vision come to life week by week.
            </p>
            <div className="flex justify-center gap-4">
              <button 
                onClick={() => {
                  setActiveTab('components');
                  setSelectedComponent('frontend');
                }}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 px-6 py-3 rounded-lg font-bold transition-all hover:scale-105 shadow-lg border border-emerald-500/50"
              >
                🚀 Start First Task
              </button>
              <button 
                onClick={() => setActiveTab('timeline')}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 px-6 py-3 rounded-lg font-bold transition-all hover:scale-105 shadow-lg border border-blue-500/50"
              >
                📅 View Timeline
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDashboard;
