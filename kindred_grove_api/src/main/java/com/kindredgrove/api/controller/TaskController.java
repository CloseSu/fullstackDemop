package com.kindredgrove.api.controller;

import com.kindredgrove.api.model.Application;
import com.kindredgrove.api.model.Task;
import com.kindredgrove.api.repository.ApplicationRepository;
import com.kindredgrove.api.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    @Autowired
    private TaskRepository taskRepository;
    
    @Autowired
    private ApplicationRepository applicationRepository;

    @GetMapping
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    @PostMapping
    public Task createTask(@RequestBody Task task) {
        return taskRepository.save(task);
    }

    @PostMapping("/{taskId}/applications")
    public ResponseEntity<Application> applyForTask(@PathVariable Long taskId, @RequestBody Application application) {
        return taskRepository.findById(taskId)
                .map(task -> {
                    application.setTask(task);
                    application.setStatus("pending");
                    return ResponseEntity.ok(applicationRepository.save(application));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/applications/{appId}")
    public ResponseEntity<Application> updateApplicationStatus(@PathVariable Long appId, @RequestParam String status) {
        return applicationRepository.findById(appId)
                .map(app -> {
                    app.setStatus(status);
                    return ResponseEntity.ok(applicationRepository.save(app));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
