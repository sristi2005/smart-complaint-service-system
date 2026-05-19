document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = '/index.html';
        return;
    }

    document.getElementById('welcomeMsg').textContent = `Welcome, ${localStorage.getItem('fullName')}`;

    document.getElementById('logoutBtn').addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.clear();
        window.location.href = '/index.html';
    });

    const loadComplaints = async () => {
        try {
            const res = await fetch('/api/complaints', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                renderTable(data);
            } else if (res.status === 401 || res.status === 403) {
                localStorage.clear();
                window.location.href = '/index.html';
            }
        } catch (err) {
            console.error(err);
        }
    };

    const renderTable = (complaints) => {
        const tbody = document.getElementById('complaintsTableBody');
        tbody.innerHTML = '';
        complaints.forEach(c => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>#${c.id}</td>
                <td><strong>${c.title}</strong></td>
                <td>${c.category}</td>
                <td><span class="badge badge-${c.status.toLowerCase().replace('_', '')} px-2 py-1 rounded">${c.status}</span></td>
                <td><span class="badge badge-${c.priority.toLowerCase()} px-2 py-1 rounded">${c.priority}</span></td>
                <td>${new Date(c.createdAt).toLocaleDateString()}</td>
            `;
            tbody.appendChild(tr);
        });
    };

    // AI Prediction debounce
    let typingTimer;
    const descInput = document.getElementById('compDescription');
    const aiResult = document.getElementById('aiPredictionResult');

    descInput.addEventListener('input', () => {
        clearTimeout(typingTimer);
        aiResult.textContent = 'AI is analyzing...';
        typingTimer = setTimeout(async () => {
            const text = descInput.value;
            if (text.length > 5) {
                try {
                    const res = await fetch('/api/complaints/predict-priority', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${token}`
                        },
                        body: JSON.stringify({ description: text })
                    });
                    if (res.ok) {
                        const data = await res.json();
                        aiResult.textContent = `Predicted Priority: ${data.predictedPriority}`;
                        aiResult.className = `mt-2 fw-bold text-${data.predictedPriority === 'CRITICAL' || data.predictedPriority === 'HIGH' ? 'danger' : 'primary'}`;
                    }
                } catch (e) { console.error(e); }
            } else {
                aiResult.textContent = '';
            }
        }, 800);
    });

    document.getElementById('newComplaintForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const title = document.getElementById('compTitle').value;
        const category = document.getElementById('compCategory').value;
        const department = document.getElementById('compDepartment').value;
        const description = descInput.value;

        try {
            const res = await fetch('/api/complaints', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ title, category, department, description })
            });

            if (res.ok) {
                alert('Complaint submitted successfully!');
                const modal = bootstrap.Modal.getInstance(document.getElementById('newComplaintModal'));
                modal.hide();
                document.getElementById('newComplaintForm').reset();
                aiResult.textContent = '';
                loadComplaints();
            } else {
                alert('Failed to submit complaint');
            }
        } catch (err) {
            console.error(err);
            alert('Error submitting complaint');
        }
    });

    loadComplaints();
});
