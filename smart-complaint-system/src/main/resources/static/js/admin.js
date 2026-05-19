document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    
    if (!token || role !== 'ADMIN') {
        window.location.href = '/index.html';
        return;
    }

    document.getElementById('logoutBtn').addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.clear();
        window.location.href = '/index.html';
    });

    let allComplaints = [];
    let statusChartInstance = null;
    let priorityChartInstance = null;

    const loadAdminComplaints = async () => {
        try {
            const res = await fetch('/api/admin/complaints', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                allComplaints = await res.json();
                renderAdminTable(allComplaints);
                updateStats(allComplaints);
                renderCharts(allComplaints);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const renderAdminTable = (complaints) => {
        const tbody = document.getElementById('adminComplaintsBody');
        tbody.innerHTML = '';
        complaints.forEach(c => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>#${c.id}</td>
                <td>${c.userFullName}</td>
                <td><strong>${c.title}</strong></td>
                <td><span class="badge badge-${c.priority.toLowerCase()} px-2 py-1 rounded">${c.priority}</span></td>
                <td><span class="badge badge-${c.status.toLowerCase().replace('_', '')} px-2 py-1 rounded">${c.status}</span></td>
                <td>
                    <button class="btn btn-sm btn-outline-primary me-1" onclick="openStatusModal(${c.id}, '${c.status}')">Update</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteComplaint(${c.id})">Del</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    };

    document.getElementById('filterStatus').addEventListener('change', (e) => {
        const status = e.target.value;
        if (status === 'ALL') {
            renderAdminTable(allComplaints);
        } else {
            renderAdminTable(allComplaints.filter(c => c.status === status));
        }
    });

    const updateStats = (complaints) => {
        document.getElementById('statTotal').textContent = complaints.length;
        document.getElementById('statHigh').textContent = complaints.filter(c => c.priority === 'HIGH' || c.priority === 'CRITICAL').length;
        document.getElementById('statPending').textContent = complaints.filter(c => c.status === 'PENDING').length;
        document.getElementById('statResolved').textContent = complaints.filter(c => c.status === 'RESOLVED').length;
    };

    const renderCharts = (complaints) => {
        const statusCounts = { PENDING: 0, IN_PROGRESS: 0, RESOLVED: 0, REJECTED: 0 };
        const priorityCounts = { LOW: 0, MEDIUM: 0, HIGH: 0, CRITICAL: 0 };
        
        complaints.forEach(c => {
            if (statusCounts[c.status] !== undefined) statusCounts[c.status]++;
            if (priorityCounts[c.priority] !== undefined) priorityCounts[c.priority]++;
        });

        if (statusChartInstance) statusChartInstance.destroy();
        const ctxStatus = document.getElementById('statusChart').getContext('2d');
        statusChartInstance = new Chart(ctxStatus, {
            type: 'doughnut',
            data: {
                labels: ['Pending', 'In Progress', 'Resolved', 'Rejected'],
                datasets: [{
                    data: [statusCounts.PENDING, statusCounts.IN_PROGRESS, statusCounts.RESOLVED, statusCounts.REJECTED],
                    backgroundColor: ['#ffa800', '#009ef7', '#50cd89', '#f1416c']
                }]
            },
            options: { plugins: { title: { display: true, text: 'Complaints by Status' } } }
        });

        if (priorityChartInstance) priorityChartInstance.destroy();
        const ctxPriority = document.getElementById('priorityChart').getContext('2d');
        priorityChartInstance = new Chart(ctxPriority, {
            type: 'bar',
            data: {
                labels: ['Low', 'Medium', 'High', 'Critical'],
                datasets: [{
                    label: 'Complaints',
                    data: [priorityCounts.LOW, priorityCounts.MEDIUM, priorityCounts.HIGH, priorityCounts.CRITICAL],
                    backgroundColor: ['#e4e6ef', '#ffa800', '#f1416c', '#dc3545']
                }]
            },
            options: { plugins: { title: { display: true, text: 'Complaints by Priority' } } }
        });
    };

    window.openStatusModal = (id, currentStatus) => {
        document.getElementById('updateComplaintId').value = id;
        document.getElementById('newStatusSelect').value = currentStatus;
        const modal = new bootstrap.Modal(document.getElementById('updateStatusModal'));
        modal.show();
    };

    document.getElementById('saveStatusBtn').addEventListener('click', async () => {
        const id = document.getElementById('updateComplaintId').value;
        const status = document.getElementById('newStatusSelect').value;
        try {
            const res = await fetch(`/api/admin/complaints/${id}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status })
            });
            if (res.ok) {
                const modal = bootstrap.Modal.getInstance(document.getElementById('updateStatusModal'));
                modal.hide();
                loadAdminComplaints();
            }
        } catch (e) { console.error(e); }
    });

    window.deleteComplaint = async (id) => {
        if (confirm('Are you sure you want to delete this complaint?')) {
            try {
                const res = await fetch(`/api/admin/complaints/${id}`, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (res.ok) {
                    loadAdminComplaints();
                }
            } catch (e) { console.error(e); }
        }
    };

    loadAdminComplaints();
});
