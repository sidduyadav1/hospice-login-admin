import React, { useState, useEffect } from 'react'
import { getStoredToken } from '../../lib/auth'

const SubmissionsManager = () => {
  const [submissions, setSubmissions] = useState([])
  const [filteredSubmissions, setFilteredSubmissions] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)
  const [filters, setFilters] = useState({
    search: '',
    urgency: '',
    dateRange: 'all',
    sortBy: 'date-desc'
  })
  const [selectedSubmission, setSelectedSubmission] = useState(null)
  const [editingSubmission, setEditingSubmission] = useState(null)
  const [editForm, setEditForm] = useState({
    email: '',
    phone: '',
    status: 'new'
  })
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    loadSubmissions()
  }, [])

  useEffect(() => {
    filterAndSortSubmissions()
  }, [submissions, filters])

  const loadSubmissions = async () => {
    try {
      const token = getStoredToken()
      console.log('Loading submissions with token:', token ? 'Token exists' : 'No token')
      
      if (!token) {
        console.log('No token found, cannot load submissions')
        return
      }

      const response = await fetch('http://localhost:3001/api/admin/submissions', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })

      console.log('Submissions API response status:', response.status)

      if (response.ok) {
        const data = await response.json()
        console.log('Submissions data received:', data)
        setSubmissions(data.submissions || [])
      } else {
        console.error('Failed to load submissions:', response.status, response.statusText)
      }
    } catch (error) {
      console.error('Error loading submissions:', error)
    }
  }

  const filterAndSortSubmissions = () => {
    let filtered = [...submissions]

    // Apply search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      filtered = filtered.filter(sub =>
        sub.first_name?.toLowerCase().includes(searchTerm) ||
        sub.email?.toLowerCase().includes(searchTerm) ||
        sub.phone?.toLowerCase().includes(searchTerm) ||
        sub.care_recipient?.toLowerCase().includes(searchTerm)
      )
    }

    // Apply urgency filter
    if (filters.urgency) {
      filtered = filtered.filter(sub =>
        sub.urgency_level === filters.urgency
      )
    }

    // Apply date filter
    const now = new Date()
    switch (filters.dateRange) {
      case 'today':
        filtered = filtered.filter(sub =>
          new Date(sub.submitted_at).toDateString() === now.toDateString()
        )
        break
      case 'week':
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        filtered = filtered.filter(sub =>
          new Date(sub.submitted_at) > weekAgo
        )
        break
      case 'month':
        const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
        filtered = filtered.filter(sub =>
          new Date(sub.submitted_at) > monthAgo
        )
        break
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'date-asc':
          return new Date(a.submitted_at) - new Date(b.submitted_at)
        case 'date-desc':
          return new Date(b.submitted_at) - new Date(a.submitted_at)
        case 'urgency':
          const urgencyOrder = { urgent: 1, moderate: 2, low: 3 }
          return urgencyOrder[a.urgency_level] - urgencyOrder[b.urgency_level]
        default:
          return 0
      }
    })

    setFilteredSubmissions(filtered)
    setCurrentPage(1)
  }

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }))
  }

  const getPaginatedSubmissions = () => {
    const start = (currentPage - 1) * itemsPerPage
    const end = start + itemsPerPage
    return filteredSubmissions.slice(start, end)
  }

  const getTotalPages = () => {
    return Math.ceil(filteredSubmissions.length / itemsPerPage)
  }

  const getUrgencyColor = (urgency) => {
    const colors = {
      urgent: 'bg-red-100 text-red-800 border-red-200',
      moderate: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      low: 'bg-green-100 text-green-800 border-green-200'
    }
    return colors[urgency] || 'bg-gray-100 text-gray-800 border-gray-200'
  }

  const getUrgencyText = (urgency) => {
    const urgencyMap = {
      urgent: 'URGENT',
      moderate: 'MODERATE',
      low: 'LOW'
    }
    return urgencyMap[urgency] || urgency?.toUpperCase()
  }

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString)
      
      // Check if date is valid
      if (isNaN(date.getTime())) {
        return {
          date: 'Invalid Date',
          time: 'Invalid Time'
        }
      }
      
      return {
        date: date.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        }),
        time: date.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        })
      }
    } catch (error) {
      console.error('Error formatting date:', error, 'Date string:', dateString)
      return {
        date: 'Invalid Date',
        time: 'Invalid Time'
      }
    }
  }

  const getRelationship = (submission) => {
    // This would typically come from the database, for now we'll use a default
    return 'Family'
  }

  const handleEditSubmission = (submission) => {
    setEditingSubmission(submission)
    setEditForm({
      email: submission.email || '',
      phone: submission.phone || '',
      status: submission.status || 'new'
    })
  }

  const handleCancelEdit = () => {
    setEditingSubmission(null)
    setEditForm({
      email: '',
      phone: '',
      status: 'new'
    })
  }

  const handleSaveEdit = async () => {
    if (!editingSubmission) return

    setIsSaving(true)
    try {
      const token = getStoredToken()
      if (!token) {
        console.error('No token found')
        return
      }

      const response = await fetch(`http://localhost:3001/api/admin/submissions/${editingSubmission.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: editForm.email,
          phone: editForm.phone,
          status: editForm.status
        })
      })

      if (response.ok) {
        // Update the submission in the local state
        setSubmissions(prev => prev.map(sub => 
          sub.id === editingSubmission.id 
            ? { ...sub, email: editForm.email, phone: editForm.phone, status: editForm.status }
            : sub
        ))
        setEditingSubmission(null)
        setEditForm({ email: '', phone: '', status: 'new' })
        console.log('Submission updated successfully')
      } else {
        console.error('Failed to update submission:', response.status)
      }
    } catch (error) {
      console.error('Error updating submission:', error)
    } finally {
      setIsSaving(false)
    }
  }

  const getStatusColor = (status) => {
    const colors = {
      new: 'bg-blue-100 text-blue-800 border-blue-200',
      referred: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      visited: 'bg-green-100 text-green-800 border-green-200'
    }
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200'
  }

  const getStatusText = (status) => {
    const statusMap = {
      new: 'NEW',
      referred: 'REFERRED',
      visited: 'VISITED'
    }
    return statusMap[status] || status?.toUpperCase()
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Public Form Submissions</h1>
            <p className="text-sm text-gray-600 mt-1">Family and caregiver submitted referral requests</p>
          </div>
          <div className="flex items-center space-x-4">
            {/* <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export Data
            </button> */}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <input
                type="text"
                className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Search patients, providers, referrals..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
              />
              <svg className="absolute right-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Status Filter */}
          <div className="relative">
            <select
              className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={filters.urgency}
              onChange={(e) => handleFilterChange('urgency', e.target.value)}
            >
              <option value="">All Urgency Levels</option>
              <option value="urgent">Urgent</option>
              <option value="moderate">Moderate</option>
              <option value="low">Low</option>
            </select>
            <svg className="absolute right-2 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>

          {/* Date Filter */}
          <div className="relative">
            <select
              className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={filters.dateRange}
              onChange={(e) => handleFilterChange('dateRange', e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
            <svg className="absolute right-2 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Patient Name</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Submitter</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Relationship</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Condition</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Priority</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Submitted</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {getPaginatedSubmissions().map((submission) => {
              const dateInfo = formatDate(submission.submitted_at)
              return (
                <tr key={submission.id} className="hover:bg-gray-50 transition-colors">
                  {/* Patient Name */}
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-semibold text-gray-900">{submission.care_recipient}</div>
                      <div className="text-sm text-gray-600">Care for: {getRelationship(submission)}</div>
                      <div className="text-sm text-gray-600">Concern: {submission.main_concern}</div>
                    </div>
                  </td>

                  {/* Submitter */}
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-semibold text-gray-900">{submission.first_name}</div>
                      {editingSubmission?.id === submission.id ? (
                        <div className="space-y-2">
                          <input
                            type="email"
                            value={editForm.email}
                            onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                            className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Email"
                          />
                          <input
                            type="tel"
                            value={editForm.phone}
                            onChange={(e) => setEditForm(prev => ({ ...prev, phone: e.target.value }))}
                            className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Phone"
                          />
                        </div>
                      ) : (
                        <div>
                          <div className="text-sm text-gray-600">{submission.email}</div>
                          <div className="text-sm text-gray-600">{submission.phone}</div>
                        </div>
                      )}
                    </div>
                  </td>

                  {/* Relationship */}
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {getRelationship(submission)}
                  </td>

                  {/* Condition */}
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {submission.medical_situation?.split(' ').slice(0, 3).join(' ') || 'N/A'}
                  </td>

                  {/* Priority */}
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getUrgencyColor(submission.urgency_level)}`}>
                      {getUrgencyText(submission.urgency_level)}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    {editingSubmission?.id === submission.id ? (
                      <select
                        value={editForm.status}
                        onChange={(e) => setEditForm(prev => ({ ...prev, status: e.target.value }))}
                        className="px-2 py-1 text-xs font-semibold rounded border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="new">NEW</option>
                        <option value="referred">REFERRED</option>
                        <option value="visited">VISITED</option>
                      </select>
                    ) : (
                      <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full border ${getStatusColor(submission.status || 'new')}`}>
                        {getStatusText(submission.status || 'new')}
                      </span>
                    )}
                  </td>

                  {/* Submitted */}
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{dateInfo.date}</div>
                    <div className="text-sm text-gray-600">{dateInfo.time}</div>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {editingSubmission?.id === submission.id ? (
                        <>
                          <button
                            onClick={handleSaveEdit}
                            disabled={isSaving}
                            className="flex items-center px-2 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            title="Save Changes"
                          >
                            {isSaving ? (
                              <svg className="w-3 h-3 animate-spin mr-1" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                            ) : (
                              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                            {isSaving ? 'Saving...' : 'Save'}
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            disabled={isSaving}
                            className="flex items-center px-2 py-1 text-xs bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            title="Cancel"
                          >
                            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => setSelectedSubmission(submission)}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                            title="View Details"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleEditSubmission(submission)}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                            title="Edit Submission"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {getTotalPages() > 1 && (
        <div className="bg-white px-6 py-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredSubmissions.length)} of {filteredSubmissions.length} results
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-1 text-sm border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Previous
              </button>
              {Array.from({ length: getTotalPages() }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1 text-sm border rounded-md ${
                    currentPage === page
                      ? 'bg-blue-500 text-white border-blue-500'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === getTotalPages()}
                className="px-3 py-1 text-sm border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal for submission details */}
      {selectedSubmission && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Submission Details</h3>
              <button
                onClick={() => setSelectedSubmission(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="px-6 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Patient Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Name:</span> {selectedSubmission.care_recipient}</div>
                    <div><span className="font-medium">Condition:</span> {selectedSubmission.main_concern}</div>
                    <div><span className="font-medium">Location:</span> {selectedSubmission.current_care_location}</div>
                    <div><span className="font-medium">Urgency:</span> {getUrgencyText(selectedSubmission.urgency_level)}</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Contact Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Name:</span> {selectedSubmission.first_name}</div>
                    <div><span className="font-medium">Email:</span> {selectedSubmission.email}</div>
                    <div><span className="font-medium">Phone:</span> {selectedSubmission.phone}</div>
                    <div><span className="font-medium">Best Time:</span> {selectedSubmission.best_time}</div>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <h4 className="font-semibold text-gray-900 mb-3">Additional Information</h4>
                <div className="space-y-2 text-sm">
                  <div><span className="font-medium">Medical Situation:</span> {selectedSubmission.medical_situation}</div>
                  <div><span className="font-medium">Care Preference:</span> {selectedSubmission.care_preference}</div>
                  <div><span className="font-medium">Insurance:</span> {selectedSubmission.insurance_coverage}</div>
                  {selectedSubmission.special_requests && (
                    <div><span className="font-medium">Special Requests:</span> {selectedSubmission.special_requests}</div>
                  )}
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => setSelectedSubmission(null)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SubmissionsManager