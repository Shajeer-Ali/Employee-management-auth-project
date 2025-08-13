import { useEffect, useState } from 'react';
import axios from '../api/axiosInstance';
import { Link } from 'react-router-dom';
import { getRole } from '../auth/authUtils';
import { Search, UserPlus, Edit, Trash } from 'lucide-react';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [formData, setFormData] = useState({ name: '', department: '', email: '' });
  const [searchId, setSearchId] = useState('');
  const role = getRole();
 

  // Fetch employees with token
  useEffect(() => {
    axios.get('/employees')
      .then(res => setEmployees(res.data))
      .catch(err => {
        console.error('Failed to fetch employees:', err);
        if (err.response?.status === 401) {
          alert('Unauthorized. Please log in again.');
        }
      });
  }, []);

  const handleInputChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSearchChange = (e) => {
    setSearchId(e.target.value);
  };

  const openAddModal = () => {
    setFormData({ name: '', department: '', email: '' });
    setAddModalOpen(true);
  };
  const closeAddModal = () => setAddModalOpen(false);

  const openEditModal = (employee) => {
    setSelectedEmployee(employee);
    setFormData({
      name: employee.name || '',
      department: employee.department || '',
      email: employee.email || '',
    });
    setEditModalOpen(true);
  };
  const closeEditModal = () => {
    setEditModalOpen(false);
    setSelectedEmployee(null);
  };

  const openDeleteModal = (employee) => {
    setSelectedEmployee(employee);
    setDeleteModalOpen(true);
  };
  const closeDeleteModal = () => {
    setDeleteModalOpen(false);
    setSelectedEmployee(null);
  };

  const handleEditSubmit = async () => {
    try {
      await axios.put(`/employees/${selectedEmployee.id}`, formData);
      setEmployees(prev =>
        prev.map(emp => (emp.id === selectedEmployee.id ? { ...emp, ...formData } : emp))
      );
      closeEditModal();
    } catch (err) {
      alert('Failed to update employee.');
      console.log(err);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await axios.delete(`/employees/${selectedEmployee.id}`);
      setEmployees(prev => prev.filter(emp => emp.id !== selectedEmployee.id));
      closeDeleteModal();
    } catch {
      alert('Failed to delete employee.');
    }
  };

  const handleAddSubmit = async () => {
    try {
      const res = await axios.post('/employees', formData);
      setEmployees(prev => [...prev, res.data]);
      closeAddModal();
    } catch {
      alert('Failed to add employee.');
    }
  };

  const filteredEmployees = employees.filter(emp =>
    !searchId.trim() || emp.id.toString().includes(searchId.trim())
  );

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 py-10 px-4 transition-colors duration-500">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8 text-center animate-fadeIn">
          Employee Management
        </h2>

        {/* Search & Add */}
        <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
          <div className="flex items-center bg-gray-800 border border-gray-700 rounded-lg shadow px-3 py-2 w-full sm:w-80 transition-all focus-within:border-blue-500">
            <Search className="text-gray-400 mr-2" size={20} />
            <input
              type="text"
              value={searchId}
              onChange={handleSearchChange}
              placeholder="Search by ID..."
              className="flex-grow bg-transparent outline-none text-gray-200 placeholder-gray-500"
            />
          </div>

          {role === 'ROLE_ADMIN' && (
            <button
              onClick={openAddModal}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-lg transition-transform transform hover:scale-105"
            >
              <UserPlus size={18} /> Add Employee
            </button>
          )}
        </div>

        {/* Employee Cards */}
        {filteredEmployees.length === 0 ? (
          <p className="text-center text-gray-400 animate-fadeIn">No employees found.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEmployees.map(emp => (
              <div
                key={emp.id}
                className="bg-gray-800 shadow-md rounded-xl p-5 transition-all transform hover:scale-105 hover:shadow-xl animate-slideUp"
              >
                <Link
                  to={`/employee/${emp.id}`}
                  className="block text-lg font-semibold text-blue-400 hover:underline mb-3"
                >
                  {emp.name}
                </Link>
                <p className="text-gray-300"><strong>ID:</strong> {emp.id}</p>
                <p className="text-gray-300"><strong>Department:</strong> {emp.department}</p>
                <p className="text-gray-300"><strong>Email:</strong> {emp.email}</p>

                {role === 'ROLE_ADMIN' && (
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => openEditModal(emp)}
                      className="flex items-center gap-1 px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-black rounded-md transition-transform hover:scale-105"
                    >
                      <Edit size={16} /> Edit
                    </button>
                    <button
                      onClick={() => openDeleteModal(emp)}
                      className="flex items-center gap-1 px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-md transition-transform hover:scale-105"
                    >
                      <Trash size={16} /> Delete
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      {addModalOpen && (
        <Modal title="Add New Employee" onClose={closeAddModal} onSubmit={handleAddSubmit} formData={formData} onChange={handleInputChange} />
      )}
      {editModalOpen && (
        <Modal title="Edit Employee" onClose={closeEditModal} onSubmit={handleEditSubmit} formData={formData} onChange={handleInputChange} />
      )}
      {deleteModalOpen && (
        <DeleteModal onClose={closeDeleteModal} onConfirm={handleDeleteConfirm} employee={selectedEmployee} />
      )}
    </div>
  );
};

const Modal = ({ title, onClose, onSubmit, formData, onChange }) => (
  <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 animate-fadeIn">
    <div className="bg-gray-800 rounded-xl shadow-lg w-96 p-6 text-gray-100">
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <label className="block mb-2 font-medium">Name</label>
      <input type="text" name="name" value={formData.name} onChange={onChange} className="w-full mb-4 p-2 bg-gray-700 border border-gray-600 rounded" />
      <label className="block mb-2 font-medium">Department</label>
      <input type="text" name="department" value={formData.department} onChange={onChange} className="w-full mb-4 p-2 bg-gray-700 border border-gray-600 rounded" />
      <label className="block mb-2 font-medium">Email</label>
      <input type="email" name="email" value={formData.email} onChange={onChange} className="w-full mb-4 p-2 bg-gray-700 border border-gray-600 rounded" />
      <div className="flex justify-end gap-3">
        <button onClick={onClose} className="px-4 py-2 rounded bg-gray-600 hover:bg-gray-500 transition">Cancel</button>
        <button onClick={onSubmit} className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 transition">Save</button>
      </div>
    </div>
  </div>
);

const DeleteModal = ({ onClose, onConfirm, employee }) => (
  <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 animate-fadeIn">
    <div className="bg-gray-800 rounded-xl shadow-lg w-96 p-6 text-center text-gray-100">
      <h3 className="text-xl font-semibold mb-4">Confirm Delete</h3>
      <p className="mb-6 text-gray-300">
        Are you sure you want to delete <strong>{employee?.name}</strong>?
      </p>
      <div className="flex justify-center gap-4">
        <button onClick={onClose} className="px-4 py-2 rounded bg-gray-600 hover:bg-gray-500 transition">Cancel</button>
        <button onClick={onConfirm} className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 transition">Delete</button>
      </div>
    </div>
  </div>
);

export default EmployeeList;
