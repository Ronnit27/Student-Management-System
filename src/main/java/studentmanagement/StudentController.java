
package studentmanagement;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;


@CrossOrigin(origins = "*")
@RestController

public class StudentController {

    private final StudentRepository repository;

    public StudentController(StudentRepository repository) {
        this.repository = repository;
    }

    // Get all students
    @GetMapping("/students")
    public List<Student> getAllStudents() {
        return repository.findAll();
    }

    // Add new student
    @PostMapping("/students")
    public Student addStudent(@RequestBody Student student) {
        return repository.save(student);
    }

    // Get student by ID
    @GetMapping("/students/{id}")
    public Student getStudentById(@PathVariable int id) {
        return repository.findById(id).orElse(null);
    }

    // Update student
    @PutMapping("/students/{id}")
    public Student updateStudent(
            @PathVariable int id,
            @RequestBody Student student) {

        Student existing = repository.findById(id).orElse(null);

        if (existing == null) {
            return null;
        }

        existing.setName(student.getName());
        existing.setRoll(student.getRoll());
        existing.setCourse(student.getCourse());

        return repository.save(existing);
    }
    @DeleteMapping("/students/{id}")
public String deleteStudent(@PathVariable int id) {

    if (!repository.existsById(id)) {
        return "Student not found";
    }

    repository.deleteById(id);

    return "Student deleted successfully";
}
}
