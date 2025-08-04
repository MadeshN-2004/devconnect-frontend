import React, { useState, useEffect } from 'react';
import { User, Code, Briefcase, Plus, Edit, Trash2, Save, X, Github, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  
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

  useEffect(() => {
    fetchDashboardData();
  }, []);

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
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">DevConnect Dashboard</h1>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <span className="text-gray-700">{user?.name || 'Developer'}</span>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64">
            <nav className="bg-white rounded-lg shadow p-6">
              <ul className="space-y-2">
                {[
                  { id: 'overview', label: 'Overview', icon: User },
                  { id: 'profile', label: 'Profile', icon: User },
                  { id: 'skills', label: 'Skills', icon: Code },
                  { id: 'projects', label: 'Projects', icon: Briefcase }
                ].map(({ id, label, icon: Icon }) => (
                  <li key={id}>
                    <button
                      onClick={() => setActiveTab(id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left transition-colors ${
                        activeTab === id
                          ? 'bg-blue-100 text-blue-700'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <Icon size={20} />
                      <span>{label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome back, {user?.name || 'Developer'}!</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-blue-900">Total Projects</h3>
                      <p className="text-2xl font-bold text-blue-700">{projects.length}</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-green-900">Total Skills</h3>
                      <p className="text-2xl font-bold text-green-700">{skills.length}</p>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-purple-900">Profile Status</h3>
                      <p className="text-2xl font-bold text-purple-700">
                        {user?.name && user?.email ? 'Complete' : 'Incomplete'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Recent Projects */}
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-xl font-semibold mb-4">Recent Projects</h3>
                  {projects.length === 0 ? (
                    <p className="text-gray-500 text-center py-4">No projects yet. Add your first project!</p>
                  ) : (
                    projects.slice(0, 3).map(project => (
                      <div key={project._id} className="flex items-center justify-between p-3 border-b last:border-b-0">
                        <div>
                          <h4 className="font-medium">{project.title}</h4>
                          <p className="text-sm text-gray-600">{project.technologies}</p>
                        </div>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          project.status === 'completed' ? 'bg-green-100 text-green-800' :
                          project.status === 'active' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {project.status || 'active'}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Profile Information</h2>
                  <button
                    onClick={() => setEditingProfile(!editingProfile)}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    <Edit size={16} />
                    <span>{editingProfile ? 'Cancel' : 'Edit Profile'}</span>
                  </button>
                </div>

                {editingProfile ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={profileForm.name}
                        onChange={(e) => setProfileForm({...profileForm, name: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={profileForm.email}
                        onChange={(e) => setProfileForm({...profileForm, email: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        value={profileForm.phone}
                        onChange={(e) => setProfileForm({...profileForm, phone: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="text"
                        placeholder="Location"
                        value={profileForm.place}
                        onChange={(e) => setProfileForm({...profileForm, place: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                      <select
                        value={profileForm.role}
                        onChange={(e) => setProfileForm({...profileForm, role: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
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
                        className="flex items-center space-x-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                      >
                        <Save size={16} />
                        <span>Save Changes</span>
                      </button>
                      <button
                        onClick={() => setEditingProfile(false)}
                        className="flex items-center space-x-2 px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                      >
                        <X size={16} />
                        <span>Cancel</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <p className="text-gray-900">{user?.name || 'Not provided'}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                      <p className="text-gray-900">{user?.email || 'Not provided'}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                      <p className="text-gray-900">{user?.phone || 'Not provided'}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                      <p className="text-gray-900">{user?.place || 'Not provided'}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                      <p className="text-gray-900">{user?.role || 'Not provided'}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Skills Tab */}
            {activeTab === 'skills' && (
              <div className="space-y-6">
                {/* Add Skill Form */}
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-xl font-semibold mb-4">Add New Skill</h3>
                  <div className="flex space-x-4">
                    <input
                      type="text"
                      placeholder="Skill name (e.g., React, Node.js)"
                      value={newSkill.skill}
                      onChange={(e) => setNewSkill({...newSkill, skill: e.target.value})}
                      className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                    <select
                      value={newSkill.level}
                      onChange={(e) => setNewSkill({...newSkill, level: e.target.value})}
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                      <option value="Expert">Expert</option>
                    </select>
                    <button
                      onClick={addSkill}
                      className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      <Plus size={16} />
                      <span>Add</span>
                    </button>
                  </div>
                </div>

                {/* Skills List */}
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-xl font-semibold mb-4">Your Skills</h3>
                  {skills.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No skills added yet. Add your first skill above!</p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {skills.map(skill => (
                        <div key={skill._id} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-medium text-gray-900">{skill.skill}</h4>
                            <button
                              onClick={() => deleteSkill(skill._id)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                            skill.level === 'Expert' ? 'bg-green-100 text-green-800' :
                            skill.level === 'Advanced' ? 'bg-blue-100 text-blue-800' :
                            skill.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'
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
              <div className="space-y-6">
                {/* Add Project Form */}
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-xl font-semibold mb-4">Add New Project</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Project Title"
                        value={newProject.title}
                        onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="text"
                        placeholder="Technologies (e.g., React, Node.js)"
                        value={newProject.technologies}
                        onChange={(e) => setNewProject({...newProject, technologies: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <textarea
                      placeholder="Project Description"
                      rows={3}
                      value={newProject.description}
                      onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="url"
                        placeholder="GitHub Repository URL (optional)"
                        value={newProject.githubLink}
                        onChange={(e) => setNewProject({...newProject, githubLink: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="url"
                        placeholder="Live Demo URL (optional)"
                        value={newProject.liveLink}
                        onChange={(e) => setNewProject({...newProject, liveLink: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <button
                      onClick={addProject}
                      className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      <Plus size={16} />
                      <span>Add Project</span>
                    </button>
                  </div>
                </div>

                {/* Projects List */}
                <div className="space-y-4">
                  {projects.length === 0 ? (
                    <div className="bg-white rounded-lg shadow p-8 text-center">
                      <p className="text-gray-500">No projects added yet. Create your first project above!</p>
                    </div>
                  ) : (
                    projects.map(project => (
                      <div key={project._id} className="bg-white rounded-lg shadow p-6">
                        {editingProject && editingProject._id === project._id ? (
                          <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <input
                                type="text"
                                value={editingProject.title}
                                onChange={(e) => setEditingProject({...editingProject, title: e.target.value})}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                              />
                              <input
                                type="text"
                                value={editingProject.technologies}
                                onChange={(e) => setEditingProject({...editingProject, technologies: e.target.value})}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                              />
                            </div>
                            <textarea
                              rows={3}
                              value={editingProject.description}
                              onChange={(e) => setEditingProject({...editingProject, description: e.target.value})}
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <input
                                type="url"
                                placeholder="GitHub Repository URL (optional)"
                                value={editingProject.githubLink || ''}
                                onChange={(e) => setEditingProject({...editingProject, githubLink: e.target.value})}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                              />
                              <input
                                type="url"
                                placeholder="Live Demo URL (optional)"
                                value={editingProject.liveLink || ''}
                                onChange={(e) => setEditingProject({...editingProject, liveLink: e.target.value})}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                              />
                            </div>
                            <div className="flex space-x-4">
                              <button
                                onClick={updateProject}
                                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                              >
                                <Save size={16} />
                                <span>Save</span>
                              </button>
                              <button
                                onClick={() => setEditingProject(null)}
                                className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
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
                                <h4 className="text-xl font-semibold text-gray-900">{project.title}</h4>
                                <p className="text-gray-600 mt-1">{project.technologies}</p>
                              </div>
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => setEditingProject(project)}
                                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                                >
                                  <Edit size={16} />
                                </button>
                                <button
                                  onClick={() => deleteProject(project._id)}
                                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </div>
                            <p className="text-gray-700 mb-4">{project.description}</p>
                            <div className="flex space-x-4">
                              {project.githubLink && (
                                <a
                                  href={project.githubLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center space-x-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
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
                                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;