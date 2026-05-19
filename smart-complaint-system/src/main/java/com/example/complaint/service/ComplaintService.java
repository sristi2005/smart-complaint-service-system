package com.example.complaint.service;

import com.example.complaint.dto.ComplaintDto;
import com.example.complaint.dto.ComplaintRequest;
import com.example.complaint.entity.Complaint;
import com.example.complaint.entity.Priority;
import com.example.complaint.entity.Status;
import com.example.complaint.entity.User;
import com.example.complaint.repository.ComplaintRepository;
import com.example.complaint.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ComplaintService {

    @Autowired
    private ComplaintRepository complaintRepository;

    @Autowired
    private UserRepository userRepository;

    public Priority predictPriority(String description) {
        if (description == null || description.isEmpty()) {
            return Priority.LOW;
        }
        
        String lowerDesc = description.toLowerCase();
        
        if (lowerDesc.contains("urgent") || lowerDesc.contains("critical") || 
            lowerDesc.contains("server down") || lowerDesc.contains("crash") || 
            lowerDesc.contains("immediately") || lowerDesc.contains("broken")) {
            return Priority.HIGH;
        } else if (lowerDesc.contains("error") || lowerDesc.contains("not working") || lowerDesc.contains("fail")) {
            return Priority.MEDIUM;
        }
        
        return Priority.LOW;
    }

    public ComplaintDto createComplaint(ComplaintRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Complaint complaint = new Complaint();
        complaint.setTitle(request.getTitle());
        complaint.setDescription(request.getDescription());
        complaint.setCategory(request.getCategory());
        complaint.setDepartment(request.getDepartment());
        complaint.setPriority(predictPriority(request.getDescription())); // AI priority prediction
        complaint.setUser(user);
        
        Complaint saved = complaintRepository.save(complaint);
        return mapToDto(saved);
    }

    public List<ComplaintDto> getMyComplaints() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        return complaintRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    public List<ComplaintDto> getAllComplaints() {
        return complaintRepository.findAllByOrderByCreatedAtDesc()
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    public ComplaintDto updateStatus(Long id, Status status) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));
        complaint.setStatus(status);
        return mapToDto(complaintRepository.save(complaint));
    }
    
    public void deleteComplaint(Long id) {
        complaintRepository.deleteById(id);
    }

    private ComplaintDto mapToDto(Complaint complaint) {
        ComplaintDto dto = new ComplaintDto();
        dto.setId(complaint.getId());
        dto.setTitle(complaint.getTitle());
        dto.setDescription(complaint.getDescription());
        dto.setCategory(complaint.getCategory());
        dto.setDepartment(complaint.getDepartment());
        dto.setStatus(complaint.getStatus());
        dto.setPriority(complaint.getPriority());
        dto.setCreatedAt(complaint.getCreatedAt());
        dto.setUserFullName(complaint.getUser().getFullName());
        return dto;
    }
}
