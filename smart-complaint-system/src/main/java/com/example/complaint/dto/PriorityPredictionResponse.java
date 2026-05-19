package com.example.complaint.dto;

import com.example.complaint.entity.Priority;

public class PriorityPredictionResponse {
    private Priority predictedPriority;
    
    public PriorityPredictionResponse(Priority predictedPriority) {
        this.predictedPriority = predictedPriority;
    }
    
    public Priority getPredictedPriority() {
        return predictedPriority;
    }
    
    public void setPredictedPriority(Priority predictedPriority) {
        this.predictedPriority = predictedPriority;
    }
}
