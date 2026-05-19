package com.example.complaint.controller;

import com.example.complaint.dto.ComplaintDto;
import com.example.complaint.dto.ComplaintRequest;
import com.example.complaint.dto.PriorityPredictionResponse;
import com.example.complaint.entity.Priority;
import com.example.complaint.service.ComplaintService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    @Autowired
    private ComplaintService complaintService;

    @PostMapping
    public ResponseEntity<ComplaintDto> createComplaint(@Valid @RequestBody ComplaintRequest request) {
        return ResponseEntity.ok(complaintService.createComplaint(request));
    }

    @GetMapping
    public ResponseEntity<List<ComplaintDto>> getMyComplaints() {
        return ResponseEntity.ok(complaintService.getMyComplaints());
    }

    @PostMapping("/predict-priority")
    public ResponseEntity<PriorityPredictionResponse> predictPriority(@RequestBody Map<String, String> request) {
        String description = request.getOrDefault("description", "");
        Priority predicted = complaintService.predictPriority(description);
        return ResponseEntity.ok(new PriorityPredictionResponse(predicted));
    }
}
