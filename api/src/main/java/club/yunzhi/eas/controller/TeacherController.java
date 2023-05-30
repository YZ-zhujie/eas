package club.yunzhi.eas.controller;

import club.yunzhi.eas.entity.Teacher;
import club.yunzhi.eas.security.YunzhiSecurityRole;
import club.yunzhi.eas.service.TeacherService;
import com.fasterxml.jackson.annotation.JsonView;
import org.springframework.security.access.annotation.Secured;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("teacher")
public class TeacherController {
  final private TeacherService teacherService;

  public TeacherController(TeacherService teacherService) {
    this.teacherService = teacherService;
  }

  /**
   * 新增教师接口
   *
   * @param teacher 教师
   * @return 教师
   */
  @PostMapping
  @JsonView(TeacherController.AddJsonView.class)
  @Secured(YunzhiSecurityRole.ROLE_ADMIN)
  public Teacher add(@RequestBody Teacher teacher) {
    return this.teacherService.add(teacher);
  }

  /**
   * 获取所有教师接口
   *
   * @return 所有教师
   */
  @GetMapping
  @JsonView(TeacherController.GetAllJsonView.class)
  public List<Teacher> getAll() {
    return this.teacherService.getAll();
  }

  private interface AddJsonView extends BaseJsonView {
  }

  private interface BaseJsonView extends Teacher.UserJsonView {
  }

  public interface GetAllJsonView extends BaseJsonView {
  }
}
