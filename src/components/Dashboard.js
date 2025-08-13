
import React, { useState, useEffect, useRef } from 'react';
import { User, Code, Briefcase, Plus, Edit, Trash2, Save, X, Github, ExternalLink, Users, UserPlus, UserCheck, UserX, Bell, Search, MessageCircle, Send, ArrowLeft, Phone, Video, MoreVertical } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Connection states
  const [discoverUsers, setDiscoverUsers] = useState([]);
  const [connections, setConnections] = useState([]);
  const [receivedRequests, setReceivedRequests] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeConnectionTab, setActiveConnectionTab] = useState('discover');
  
  // Chat states
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedChat, setSelectedChat] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState(new Set());
  const messagesEndRef = useRef(null);
  
  // Form states
  const [editingProfile, setEditingProfile] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    technologies: '',
    githubLink: '',
    liveLink: ''
  });
  const [newSkill, setNewSkill] = useState({ skill: '', level: 'Intermediate' });
  const [profileForm, setProfileForm] = useState({
    name: '',
    email: '',
    phone: '',
    place: '',
    role: ''
  });

  // Get token and user data
  const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Please login first');
      navigate('/login');
      return null;
    }
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };
  };

  const getUserId = () => {
    const userData = localStorage.getItem('user');
    if (userData) {
      return JSON.parse(userData).id;
    }
    return null;
  };

  // Simulate online status (in real app, this would come from WebSocket)
  useEffect(() => {
    const simulateOnlineUsers = () => {
      const randomUsers = connections
        .slice(0, Math.floor(Math.random() * connections.length) + 1)
        .map(conn => conn._id);
      setOnlineUsers(new Set(randomUsers));
    };

    if (connections.length > 0) {
      simulateOnlineUsers();
      const interval = setInterval(simulateOnlineUsers, 30000); // Update every 30 seconds
      return () => clearInterval(interval);
    }
  }, [connections]);

  // Auto scroll to bottom of chat
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages]);

  // Chat functions
  const startChat = (connection) => {
    setSelectedChat(connection);
    setChatOpen(true);
    loadChatMessages(connection._id);
  };

  const loadChatMessages = async (connectionId) => {
    setChatLoading(true);
    try {
      // Simulate loading messages (replace with actual API call)
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock messages - replace with actual API call
      const mockMessages = [
        {
          id: 1,
          senderId: connectionId,
          senderName: selectedChat?.name || 'User',
          message: 'Hey! How are you doing?',
          timestamp: new Date(Date.now() - 3600000),
          isOwn: false
        },
        {
          id: 2,
          senderId: getUserId(),
          senderName: user?.name || 'You',
          message: 'I\'m doing great! Just working on some new projects.',
          timestamp: new Date(Date.now() - 3000000),
          isOwn: true
        },
        {
          id: 3,
          senderId: connectionId,
          senderName: selectedChat?.name || 'User',
          message: 'That sounds awesome! What kind of projects are you working on?',
          timestamp: new Date(Date.now() - 2400000),
          isOwn: false
        }
      ];
      
      setChatMessages(mockMessages);
    } catch (error) {
      console.error('Error loading messages:', error);
      toast.error('Failed to load messages');
    } finally {
      setChatLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedChat) return;

    const messageData = {
      id: Date.now(),
      senderId: getUserId(),
      senderName: user?.name || 'You',
      message: newMessage.trim(),
      timestamp: new Date(),
      isOwn: true
    };

    // Add message to UI immediately
    setChatMessages(prev => [...prev, messageData]);
    setNewMessage('');

    try {
      // Here you would send the message to your backend API
      const headers = getAuthHeaders();
      if (!headers) return;

      // Mock API call - replace with actual endpoint
      /*
      const res = await fetch('http://localhost:5000/api/messages/send', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          recipientId: selectedChat._id,
          message: messageData.message
        })
      });
      */

      // Simulate response message after a delay
      setTimeout(() => {
        const responseMessage = {
          id: Date.now() + 1,
          senderId: selectedChat._id,
          senderName: selectedChat.name,
          message: getRandomResponse(),
          timestamp: new Date(),
          isOwn: false
        };
        setChatMessages(prev => [...prev, responseMessage]);
      }, 1000 + Math.random() * 2000);

    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message');
    }
  };

  const getRandomResponse = () => {
    const responses = [
      "That's really interesting!",
      "I'd love to hear more about that.",
      "Sounds like you're making great progress!",
      "That's awesome! Keep up the good work.",
      "I'm working on something similar too!",
      "Would love to collaborate on that sometime.",
      "Thanks for sharing!",
      "That's a great point."
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const formatTime = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(new Date(date));
  };

  const formatDate = (date) => {
    const today = new Date();
    const messageDate = new Date(date);
    
    if (messageDate.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (messageDate.toDateString() === new Date(today.getTime() - 86400000).toDateString()) {
      return 'Yesterday';
    } else {
      return messageDate.toLocaleDateString();
    }
  };

  useEffect(() => {
    fetchDashboardData();
    if (activeTab === 'connections') {
      fetchConnectionData();
    }
  }, [activeTab]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const headers = getAuthHeaders();
      if (!headers) return;

      const userId = getUserId();
      if (!userId) {
        toast.error('User data not found. Please login again.');
        navigate('/login');
        return;
      }
      
      // Fetch user profile
      const userRes = await fetch('http://localhost:5000/api/users/profile', {
        headers
      });
      
      if (userRes.ok) {
        const userData = await userRes.json();
        setUser(userData.user);
        setProfileForm({
          name: userData.user.name || '',
          email: userData.user.email || '',
          phone: userData.user.phone || '',
          place: userData.user.place || '',
          role: userData.user.role || ''
        });
      } else {
        const errorData = await userRes.json();
        toast.error(errorData.message || 'Failed to fetch profile');
      }

      // Fetch projects
      const projectsRes = await fetch(`http://localhost:5000/api/projects/user/${userId}`, {
        headers
      });
      if (projectsRes.ok) {
        const projectsData = await projectsRes.json();
        setProjects(projectsData.data || []);
      }

      // Fetch skills
      const skillsRes = await fetch(`http://localhost:5000/api/skills/${userId}`, {
        headers
      });
      if (skillsRes.ok) {
        const skillsData = await skillsRes.json();
        setSkills(skillsData.data || []);
      }
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  // Connection functions
  const fetchConnectionData = async () => {
    try {
      const headers = getAuthHeaders();
      if (!headers) return;

      // Fetch discover users
      const discoverRes = await fetch('http://localhost:5000/api/connections/discover', {
        headers
      });
      if (discoverRes.ok) {
        const discoverData = await discoverRes.json();
        setDiscoverUsers(discoverData.data || []);
      }

      // Fetch connections
      const connectionsRes = await fetch('http://localhost:5000/api/connections/my-connections', {
        headers
      });
      if (connectionsRes.ok) {
        const connectionsData = await connectionsRes.json();
        setConnections(connectionsData.data || []);
      }

      // Fetch received requests
      const receivedRes = await fetch('http://localhost:5000/api/connections/requests/received', {
        headers
      });
      if (receivedRes.ok) {
        const receivedData = await receivedRes.json();
        setReceivedRequests(receivedData.data || []);
      }

      // Fetch sent requests
      const sentRes = await fetch('http://localhost:5000/api/connections/requests/sent', {
        headers
      });
      if (sentRes.ok) {
        const sentData = await sentRes.json();
        setSentRequests(sentData.data || []);
      }
    } catch (error) {
      console.error('Error fetching connection data:', error);
      toast.error('Failed to load connection data');
    }
  };

  const sendConnectionRequest = async (recipientId) => {
    try {
      const headers = getAuthHeaders();
      if (!headers) return;

      const res = await fetch('http://localhost:5000/api/connections/request', {
        method: 'POST',
        headers,
        body: JSON.stringify({ recipientId })
      });

      const data = await res.json();

      if (res.ok) {
        toast.success('Connection request sent successfully!');
        fetchConnectionData(); // Refresh data
      } else {
        toast.error(data.message || 'Failed to send connection request');
      }
    } catch (error) {
      console.error('Error sending connection request:', error);
      toast.error('Failed to send connection request');
    }
  };

  const respondToRequest = async (connectionId, action) => {
    try {
      const headers = getAuthHeaders();
      if (!headers) return;

      const res = await fetch(`http://localhost:5000/api/connections/respond/${connectionId}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({ action })
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(`Connection request ${action}ed successfully!`);
        fetchConnectionData(); // Refresh data
      } else {
        toast.error(data.message || 'Failed to respond to connection request');
      }
    } catch (error) {
      console.error('Error responding to connection request:', error);
      toast.error('Failed to respond to connection request');
    }
  };

  const removeConnection = async (connectionId) => {
    if (!window.confirm('Are you sure you want to remove this connection?')) return;

    try {
      const headers = getAuthHeaders();
      if (!headers) return;

      const res = await fetch(`http://localhost:5000/api/connections/remove/${connectionId}`, {
        method: 'DELETE',
        headers
      });

      if (res.ok) {
        toast.success('Connection removed successfully!');
        fetchConnectionData(); // Refresh data
      } else {
        const data = await res.json();
        toast.error(data.message || 'Failed to remove connection');
      }
    } catch (error) {
      console.error('Error removing connection:', error);
      toast.error('Failed to remove connection');
    }
  };

  // Filter discover users based on search term
  const filteredDiscoverUsers = discoverUsers.filter(user => 
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.place?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const updateProfile = async () => {
    try {
      const headers = getAuthHeaders();
      if (!headers) return;

      const res = await fetch('http://localhost:5000/api/users/profile/update', {
        method: 'PUT',
        headers,
        body: JSON.stringify(profileForm)
      });

      const data = await res.json();

      if (res.ok) {
        setUser(data.user);
        setEditingProfile(false);
        toast.success('Profile updated successfully!');
        
        // Update localStorage
        const userData = JSON.parse(localStorage.getItem('user'));
        localStorage.setItem('user', JSON.stringify({...userData, ...data.user}));
      } else {
        toast.error(data.message || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    }
  };

  const addProject = async () => {
    if (!newProject.title || !newProject.description) {
      toast.error('Title and description are required');
      return;
    }

    try {
      const headers = getAuthHeaders();
      if (!headers) return;

      const userId = getUserId();
      
      // Clean up empty URLs
      const projectData = {
        ...newProject,
        userId,
        githubLink: newProject.githubLink.trim() || undefined,
        liveLink: newProject.liveLink.trim() || undefined
      };

      const res = await fetch('http://localhost:5000/api/projects', {
        method: 'POST',
        headers,
        body: JSON.stringify(projectData)
      });

      const data = await res.json();

      if (res.ok) {
        setProjects([...projects, data.data]);
        setNewProject({
          title: '',
          description: '',
          technologies: '',
          githubLink: '',
          liveLink: ''
        });
        toast.success('Project added successfully!');
      } else {
        toast.error(data.message || 'Failed to add project');
      }
    } catch (error) {
      console.error('Error adding project:', error);
      toast.error('Failed to add project');
    }
  };

  const updateProject = async () => {
    try {
      const headers = getAuthHeaders();
      if (!headers) return;

      // Clean up empty URLs
      const projectData = {
        ...editingProject,
        githubLink: editingProject.githubLink?.trim() || undefined,
        liveLink: editingProject.liveLink?.trim() || undefined
      };

      const res = await fetch(`http://localhost:5000/api/projects/${editingProject._id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(projectData)
      });

      const data = await res.json();

      if (res.ok) {
        setProjects(projects.map(p => p._id === data.data._id ? data.data : p));
        setEditingProject(null);
        toast.success('Project updated successfully!');
      } else {
        toast.error(data.message || 'Failed to update project');
      }
    } catch (error) {
      console.error('Error updating project:', error);
      toast.error('Failed to update project');
    }
  };

  const deleteProject = async (projectId) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;

    try {
      const headers = getAuthHeaders();
      if (!headers) return;

      const res = await fetch(`http://localhost:5000/api/projects/${projectId}`, {
        method: 'DELETE',
        headers
      });

      if (res.ok) {
        setProjects(projects.filter(p => p._id !== projectId));
        toast.success('Project deleted successfully!');
      } else {
        const data = await res.json();
        toast.error(data.message || 'Failed to delete project');
      }
    } catch (error) {
      console.error('Error deleting project:', error);
      toast.error('Failed to delete project');
    }
  };

  const addSkill = async () => {
    if (!newSkill.skill) {
      toast.error('Skill name is required');
      return;
    }

    try {
      const headers = getAuthHeaders();
      if (!headers) return;

      const userId = getUserId();

      const res = await fetch('http://localhost:5000/api/skills', {
        method: 'POST',
        headers,
        body: JSON.stringify({ ...newSkill, userId })
      });

      const data = await res.json();

      if (res.ok) {
        setSkills([...skills, data.data]);
        setNewSkill({ skill: '', level: 'Intermediate' });
        toast.success('Skill added successfully!');
      } else {
        toast.error(data.message || 'Failed to add skill');
      }
    } catch (error) {
      console.error('Error adding skill:', error);
      toast.error('Failed to add skill');
    }
  };

  const deleteSkill = async (skillId) => {
    try {
      const headers = getAuthHeaders();
      if (!headers) return;

      const res = await fetch(`http://localhost:5000/api/skills/${skillId}`, {
        method: 'DELETE',
        headers
      });

      if (res.ok) {
        setSkills(skills.filter(s => s._id !== skillId));
        toast.success('Skill deleted successfully!');
      } else {
        const data = await res.json();
        toast.error(data.message || 'Failed to delete skill');
      }
    } catch (error) {
      console.error('Error deleting skill:', error);
      toast.error('Failed to delete skill');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Logged out successfully!');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 relative">
      {/* Top Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <Code className="text-white" size={20} />
              </div>
              <h1 className="text-white text-xl font-semibold">DevHub</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <span className="text-gray-300 text-sm">{user?.name || 'User'}</span>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <nav className="w-64 bg-gray-800 min-h-screen border-r border-gray-700">
          <div className="p-4">
            <ul className="space-y-2">
              {[
                { id: 'overview', label: 'Overview', icon: User },
                { id: 'profile', label: 'Profile', icon: User },
                { id: 'skills', label: 'Skills', icon: Code },
                { id: 'projects', label: 'Projects', icon: Briefcase },
                { id: 'connections', label: 'Connections', icon: Users }
              ].map(({ id, label, icon: Icon }) => (
                <li key={id}>
                  <button
                    onClick={() => setActiveTab(id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      activeTab === id
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    }`}
                  >
                    <Icon size={18} />
                    <span className="font-medium">{label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Notifications at bottom */}
          <div className="absolute bottom-4 left-4 right-4">
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition-colors">
              <Bell size={18} />
              <span className="font-medium">Notifications</span>
              {receivedRequests.length > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {receivedRequests.length}
                </span>
              )}
            </button>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Overview</h1>
                <p className="text-gray-400">Welcome back! Here's what's happening with your projects.</p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-blue-600 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-blue-100">
                      <p className="text-sm font-medium">Total Projects</p>
                      <p className="text-3xl font-bold text-white">{projects.length}</p>
                    </div>
                    <Briefcase className="text-blue-200" size={24} />
                  </div>
                </div>

                <div className="bg-green-600 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-green-100">
                      <p className="text-sm font-medium">Skills</p>
                      <p className="text-3xl font-bold text-white">{skills.length}</p>
                    </div>
                    <Code className="text-green-200" size={24} />
                  </div>
                </div>

                <div className="bg-purple-600 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-purple-100">
                      <p className="text-sm font-medium">Connections</p>
                      <p className="text-3xl font-bold text-white">{connections.length}</p>
                    </div>
                    <Users className="text-purple-200" size={24} />
                  </div>
                </div>

                <div className="bg-orange-600 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-orange-100">
                      <p className="text-sm font-medium">Profile Status</p>
                      <p className="text-lg font-bold text-white">
                        {user?.name && user?.email ? 'Complete' : 'Incomplete'}
                      </p>
                    </div>
                    <User className="text-orange-200" size={24} />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Activity */}
                <div className="bg-gray-800 rounded-xl p-6">
                  <h2 className="text-xl font-semibold text-white mb-6">Recent Activity</h2>
                  <div className="space-y-4">
                    {projects.slice(0, 3).map((project, index) => (
                      <div key={project._id} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                        <div>
                          <p className="text-white font-medium">Completed Project: {project.title}</p>
                          <p className="text-gray-400 text-sm">2 weeks ago</p>
                        </div>
                      </div>
                    ))}
                    
                    {skills.slice(0, 2).map((skill, index) => (
                      <div key={skill._id} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        <div>
                          <p className="text-white font-medium">Added Skill: {skill.skill}</p>
                          <p className="text-gray-400 text-sm">1 month ago</p>
                        </div>
                      </div>
                    ))}
                    
                    {connections.slice(0, 1).map((connection, index) => (
                      <div key={connection._id} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                        <div>
                          <p className="text-white font-medium">New Connection: {connection.name}</p>
                          <p className="text-gray-400 text-sm">2 months ago</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Connection Requests */}
                <div className="bg-gray-800 rounded-xl p-6">
                  <h2 className="text-xl font-semibold text-white mb-6">Connection Requests</h2>
                  <div className="space-y-4">
                    {receivedRequests.length === 0 ? (
                      <p className="text-gray-400">No pending requests</p>
                    ) : (
                      receivedRequests.slice(0, 3).map((request) => (
                        <div key={request._id} className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                            {request.requester.name?.charAt(0)?.toUpperCase() || 'U'}
                          </div>
                          <div className="flex-1">
                            <p className="text-white font-medium">{request.requester.name}</p>
                            <p className="text-gray-400 text-sm">{request.requester.role}</p>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => respondToRequest(request._id, 'accept')}
                              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                            >
                              Accept
                            </button>
                            <button
                              onClick={() => respondToRequest(request._id, 'reject')}
                              className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-sm font-medium transition-colors"
                            >
                              Decline
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">Profile Information</h1>
                  <p className="text-gray-400">Manage your account details and preferences.</p>
                </div>
                <button
                  onClick={() => setEditingProfile(!editingProfile)}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                >
                  <Edit size={16} />
                  <span>{editingProfile ? 'Cancel' : 'Edit Profile'}</span>
                </button>
              </div>

              <div className="bg-gray-800 rounded-xl p-8">
                {editingProfile ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {[
                        { key: 'name', placeholder: 'Full Name', type: 'text' },
                        { key: 'email', placeholder: 'Email Address', type: 'email' },
                        { key: 'phone', placeholder: 'Phone Number', type: 'tel' },
                        { key: 'place', placeholder: 'Location', type: 'text' }
                      ].map((field) => (
                        <div key={field.key}>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            {field.placeholder}
                          </label>
                          <input
                            type={field.type}
                            placeholder={field.placeholder}
                            value={profileForm[field.key]}
                            onChange={(e) => setProfileForm({...profileForm, [field.key]: e.target.value})}
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                          />
                        </div>
                      ))}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Role</label>
                      <select
                        value={profileForm.role}
                        onChange={(e) => setProfileForm({...profileForm, role: e.target.value})}
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                      >
                        <option value="">Select Role</option>
                        <option value="Frontend Developer">Frontend Developer</option>
                        <option value="Backend Developer">Backend Developer</option>
                        <option value="Full Stack Developer">Full Stack Developer</option>
                        <option value="UI/UX Designer">UI/UX Designer</option>
                        <option value="DevOps Engineer">DevOps Engineer</option>
                      </select>
                    </div>
                    <div className="flex space-x-4">
                      <button
                        onClick={updateProfile}
                        className="flex items-center space-x-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
                      >
                        <Save size={16} />
                        <span>Save Changes</span>
                      </button>
                      <button
                        onClick={() => setEditingProfile(false)}
                        className="flex items-center space-x-2 px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors"
                      >
                        <X size={16} />
                        <span>Cancel</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                      { label: 'Full Name', value: user?.name || 'Not provided' },
                      { label: 'Email Address', value: user?.email || 'Not provided' },
                      { label: 'Phone Number', value: user?.phone || 'Not provided' },
                      { label: 'Location', value: user?.place || 'Not provided' },
                    ].map((field) => (
                      <div key={field.label}>
                        <label className="block text-sm font-medium text-gray-400 mb-2">{field.label}</label>
                        <p className="text-white text-lg">{field.value}</p>
                      </div>
                    ))}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-400 mb-2">Role</label>
                      <p className="text-white text-lg">{user?.role || 'Not provided'}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Skills Tab */}
          {activeTab === 'skills' && (
            <div className="space-y-8">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Skills</h1>
                <p className="text-gray-400">Manage your technical skills and expertise levels.</p>
              </div>

              {/* Add Skill Form */}
              <div className="bg-gray-800 rounded-xl p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Add New Skill</h2>
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                  <input
                    type="text"
                    placeholder="Skill name (e.g., React, Node.js)"
                    value={newSkill.skill}
                    onChange={(e) => setNewSkill({...newSkill, skill: e.target.value})}
                    className="flex-1 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                  />
                  <select
                    value={newSkill.level}
                    onChange={(e) => setNewSkill({...newSkill, level: e.target.value})}
                    className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Expert">Expert</option>
                  </select>
                  <button
                    onClick={addSkill}
                    className="flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                  >
                    <Plus size={16} />
                    <span>Add</span>
                  </button>
                </div>
              </div>

              {/* Skills List */}
              <div className="bg-gray-800 rounded-xl p-6">
                <h2 className="text-xl font-semibold text-white mb-6">Your Skills</h2>
                {skills.length === 0 ? (
                  <div className="text-center py-12">
                    <Code className="mx-auto text-gray-500 mb-4" size={48} />
                    <p className="text-gray-400">No skills added yet. Add your first skill above!</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {skills.map((skill) => (
                      <div key={skill._id} className="bg-gray-700 rounded-lg p-4 hover:bg-gray-600 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold text-white">{skill.skill}</h3>
                          <button
                            onClick={() => deleteSkill(skill._id)}
                            className="text-red-400 hover:text-red-300 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${
                          skill.level === 'Expert' ? 'bg-green-900 text-green-200' :
                          skill.level === 'Advanced' ? 'bg-blue-900 text-blue-200' :
                          skill.level === 'Intermediate' ? 'bg-yellow-900 text-yellow-200' :
                          'bg-gray-600 text-gray-200'
                        }`}>
                          {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Projects Tab */}
          {activeTab === 'projects' && (
            <div className="space-y-8">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>
                <p className="text-gray-400">Showcase your work and track your development progress.</p>
              </div>

              {/* Add Project Form */}
              <div className="bg-gray-800 rounded-xl p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Add New Project</h2>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Project Title"
                      value={newProject.title}
                      onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                      className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                    />
                    <input
                      type="text"
                      placeholder="Technologies (e.g., React, Node.js)"
                      value={newProject.technologies}
                      onChange={(e) => setNewProject({...newProject, technologies: e.target.value})}
                      className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                    />
                  </div>
                  <textarea
                    placeholder="Project Description"
                    rows={3}
                    value={newProject.description}
                    onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400 resize-none"
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="url"
                      placeholder="GitHub Repository URL (optional)"
                      value={newProject.githubLink}
                      onChange={(e) => setNewProject({...newProject, githubLink: e.target.value})}
                      className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                    />
                    <input
                      type="url"
                      placeholder="Live Demo URL (optional)"
                      value={newProject.liveLink}
                      onChange={(e) => setNewProject({...newProject, liveLink: e.target.value})}
                      className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                    />
                  </div>
                  <button
                    onClick={addProject}
                    className="flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                  >
                    <Plus size={16} />
                    <span>Add Project</span>
                  </button>
                </div>
              </div>

              {/* Projects List */}
              <div className="space-y-6">
                {projects.length === 0 ? (
                  <div className="bg-gray-800 rounded-xl p-12 text-center">
                    <Briefcase className="mx-auto text-gray-500 mb-4" size={48} />
                    <p className="text-gray-400 text-lg">No projects added yet. Create your first project above!</p>
                  </div>
                ) : (
                  projects.map((project) => (
                    <div key={project._id} className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-colors">
                      {editingProject && editingProject._id === project._id ? (
                        <div className="space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input
                              type="text"
                              value={editingProject.title}
                              onChange={(e) => setEditingProject({...editingProject, title: e.target.value})}
                              className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                            />
                            <input
                              type="text"
                              value={editingProject.technologies}
                              onChange={(e) => setEditingProject({...editingProject, technologies: e.target.value})}
                              className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                            />
                          </div>
                          <textarea
                            rows={3}
                            value={editingProject.description}
                            onChange={(e) => setEditingProject({...editingProject, description: e.target.value})}
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white resize-none"
                          />
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input
                              type="url"
                              placeholder="GitHub Repository URL (optional)"
                              value={editingProject.githubLink || ''}
                              onChange={(e) => setEditingProject({...editingProject, githubLink: e.target.value})}
                              className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                            />
                            <input
                              type="url"
                              placeholder="Live Demo URL (optional)"
                              value={editingProject.liveLink || ''}
                              onChange={(e) => setEditingProject({...editingProject, liveLink: e.target.value})}
                              className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                            />
                          </div>
                          <div className="flex space-x-4">
                            <button
                              onClick={updateProject}
                              className="flex items-center space-x-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
                            >
                              <Save size={16} />
                              <span>Save</span>
                            </button>
                            <button
                              onClick={() => setEditingProject(null)}
                              className="flex items-center space-x-2 px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors"
                            >
                              <X size={16} />
                              <span>Cancel</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                              <p className="text-blue-400 font-medium">{project.technologies}</p>
                            </div>
                            <div className="flex space-x-2">
                              <button
                                onClick={() => setEditingProject(project)}
                                className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-900/20 rounded-lg transition-colors"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                onClick={() => deleteProject(project._id)}
                                className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-lg transition-colors"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                          <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                          <div className="flex space-x-4">
                            {project.githubLink && (
                              <a
                                href={project.githubLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center space-x-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors"
                              >
                                <Github size={16} />
                                <span>GitHub</span>
                              </a>
                            )}
                            {project.liveLink && (
                              <a
                                href={project.liveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
                              >
                                <ExternalLink size={16} />
                                <span>Live Demo</span>
                              </a>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Connections Tab */}
          {activeTab === 'connections' && (
            <div className="space-y-8">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Connections</h1>
                <p className="text-gray-400">Build your professional network and connect with other developers.</p>
              </div>

              {/* Connection Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { title: 'Total Connections', value: connections.length, color: 'blue' },
                  { title: 'Pending Requests', value: receivedRequests.length, color: 'yellow' },
                  { title: 'Sent Requests', value: sentRequests.length, color: 'purple' },
                  { title: 'Available Users', value: filteredDiscoverUsers.length, color: 'green' }
                ].map((stat) => (
                  <div key={stat.title} className={`bg-${stat.color}-600 rounded-xl p-6`}>
                    <p className={`text-${stat.color}-100 text-sm font-medium`}>{stat.title}</p>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Connection Tabs */}
              <div className="bg-gray-800 rounded-xl">
                <div className="flex border-b border-gray-700 p-4">
                  {[
                    { id: 'discover', label: 'Discover Users' },
                    { id: 'my-connections', label: 'My Connections' },
                    { id: 'requests', label: `Requests (${receivedRequests.length})` },
                    { id: 'sent', label: 'Sent Requests' }
                  ].map(({ id, label }) => (
                    <button
                      key={id}
                      onClick={() => setActiveConnectionTab(id)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        activeConnectionTab === id
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-400 hover:text-white hover:bg-gray-700'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="p-6">
                  {/* Discover Users */}
                  {activeConnectionTab === 'discover' && (
                    <div className="space-y-6">
                      {/* Search Bar */}
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input
                          type="text"
                          placeholder="Search users by name, role, or location..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                        />
                      </div>

                      {filteredDiscoverUsers.length === 0 ? (
                        <div className="text-center py-12">
                          <Search className="mx-auto text-gray-500 mb-4" size={48} />
                          <p className="text-gray-400">
                            {searchTerm ? 'No users found matching your search.' : 'No new users to discover right now.'}
                          </p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {filteredDiscoverUsers.map((discoverUser) => (
                            <div key={discoverUser._id} className="bg-gray-700 rounded-lg p-4 hover:bg-gray-600 transition-colors">
                              <div className="text-center mb-4">
                                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-lg mx-auto mb-2">
                                  {discoverUser.name?.charAt(0)?.toUpperCase() || 'U'}
                                </div>
                                <h4 className="font-semibold text-white">
                                  {discoverUser.name || 'Anonymous User'}
                                </h4>
                                <p className="text-blue-400 text-sm">{discoverUser.role || 'Developer'}</p>
                                <p className="text-gray-400 text-sm">{discoverUser.place || 'Location not specified'}</p>
                              </div>
                              <button
                                onClick={() => sendConnectionRequest(discoverUser._id)}
                                className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                              >
                                <UserPlus size={16} />
                                <span>Connect</span>
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* My Connections */}
                  {activeConnectionTab === 'my-connections' && (
                    <div className="space-y-6">
                      {connections.length === 0 ? (
                        <div className="text-center py-12">
                          <Users className="mx-auto text-gray-500 mb-4" size={48} />
                          <p className="text-gray-400">No connections yet. Start connecting with other developers!</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {connections.map((connection) => (
                            <div key={connection._id} className="bg-gray-700 rounded-lg p-4 hover:bg-gray-600 transition-colors">
                              <div className="text-center mb-4">
                                <div className="relative">
                                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-semibold text-lg mx-auto mb-2">
                                    {connection.name?.charAt(0)?.toUpperCase() || 'U'}
                                  </div>
                                  {/* Online indicator */}
                                  {onlineUsers.has(connection._id) && (
                                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-gray-700 rounded-full"></div>
                                  )}
                                </div>
                                <h4 className="font-semibold text-white">
                                  {connection.name || 'Anonymous User'}
                                </h4>
                                <p className="text-green-400 text-sm">{connection.role || 'Developer'}</p>
                                <p className="text-gray-400 text-sm">{connection.place || 'Location not specified'}</p>
                                <p className="text-gray-500 text-xs mt-1">
                                  Connected on {new Date(connection.connectedAt).toLocaleDateString()}
                                </p>
                                {onlineUsers.has(connection._id) && (
                                  <p className="text-green-400 text-xs mt-1">Online</p>
                                )}
                              </div>
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => startChat(connection)}
                                  className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                                >
                                  <MessageCircle size={14} />
                                  <span>Chat</span>
                                </button>
                                <button
                                  onClick={() => removeConnection(connection.connectionId)}
                                  className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
                                >
                                  <UserX size={14} />
                                  <span>Reject</span>
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Sent Requests */}
                  {activeConnectionTab === 'sent' && (
                    <div className="space-y-6">
                      {sentRequests.length === 0 ? (
                        <div className="text-center py-12">
                          <UserPlus className="mx-auto text-gray-500 mb-4" size={48} />
                          <p className="text-gray-400">No sent requests. Start connecting with other users!</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {sentRequests.map((request) => (
                            <div key={request._id} className="bg-gray-700 rounded-lg p-4">
                              <div className="text-center mb-4">
                                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-lg mx-auto mb-2">
                                  {request.recipient.name?.charAt(0)?.toUpperCase() || 'U'}
                                </div>
                                <h4 className="font-semibold text-white">
                                  {request.recipient.name || 'Anonymous User'}
                                </h4>
                                <p className="text-purple-400 text-sm">{request.recipient.role || 'Developer'}</p>
                                <p className="text-gray-400 text-sm">{request.recipient.place || 'Location not specified'}</p>
                                <p className="text-gray-500 text-xs mt-1">
                                  Sent on {new Date(request.createdAt).toLocaleDateString()}
                                </p>
                              </div>
                              <div className="text-center">
                                <span className="inline-block px-3 py-1 bg-yellow-900 text-yellow-200 rounded-full text-sm font-medium">
                                  Pending Response
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Chat Window */}
      {chatOpen && selectedChat && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-xl w-full max-w-4xl h-5/6 flex flex-col mx-4">
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-700">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setChatOpen(false)}
                  className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors lg:hidden"
                >
                  <ArrowLeft size={18} />
                </button>
                <div className="relative">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {selectedChat.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  {onlineUsers.has(selectedChat._id) && (
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-gray-800 rounded-full"></div>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-white">{selectedChat.name}</h3>
                  <p className="text-sm text-gray-400">
                    {onlineUsers.has(selectedChat._id) ? 'Online' : 'Offline'}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
                  <Phone size={18} />
                </button>
                <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
                  <Video size={18} />
                </button>
                <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
                  <MoreVertical size={18} />
                </button>
                <button
                  onClick={() => setChatOpen(false)}
                  className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatLoading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-500 border-t-transparent"></div>
                </div>
              ) : (
                <>
                  {chatMessages.map((message, index) => {
                    const showDate = index === 0 || 
                      formatDate(chatMessages[index - 1].timestamp) !== formatDate(message.timestamp);
                    
                    return (
                      <div key={message.id}>
                        {showDate && (
                          <div className="flex justify-center mb-4">
                            <span className="px-3 py-1 bg-gray-700 text-gray-300 text-sm rounded-full">
                              {formatDate(message.timestamp)}
                            </span>
                          </div>
                        )}
                        <div className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                            message.isOwn 
                              ? 'bg-blue-600 text-white' 
                              : 'bg-gray-700 text-white'
                          }`}>
                            <p className="text-sm">{message.message}</p>
                            <p className={`text-xs mt-1 ${
                              message.isOwn ? 'text-blue-100' : 'text-gray-400'
                            }`}>
                              {formatTime(message.timestamp)}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </>
              )}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-700">
              <div className="flex space-x-4">
                <input
                  type="text"
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                  className="flex-1 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                />
                <button
                  onClick={sendMessage}
                  disabled={!newMessage.trim()}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors flex items-center space-x-2"
                >
                  <Send size={16} />
                  <span>Send</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chat Floating Button */}
      {!chatOpen && connections.length > 0 && (
        <div className="fixed bottom-6 right-6 z-40">
          <div className="relative">
            <button
              onClick={() => {
                if (connections.length === 1) {
                  startChat(connections[0]);
                } else {
                  // Show a quick menu to select connection
                  setActiveTab('connections');
                  setActiveConnectionTab('my-connections');
                }
              }}
              className="w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
            >
              <MessageCircle size={24} />
            </button>
            {/* Online indicator */}
            {onlineUsers.size > 0 && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full flex items-center justify-center">
                <span className="text-xs text-white font-bold">{onlineUsers.size}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;