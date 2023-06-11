package club.yunzhi.eas.controller;

import club.yunzhi.eas.entity.Teacher;
import club.yunzhi.eas.entity.User;
import club.yunzhi.eas.security.YunzhiSecurityRole;
import club.yunzhi.eas.service.TeacherService;
import com.fasterxml.jackson.annotation.JsonView;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.SortDefault;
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
   * 删除教师接口.
   *
   * @param id id
   */
  @DeleteMapping("{id}")
  @Secured(YunzhiSecurityRole.ROLE_ADMIN)
  public void delete(@PathVariable Long id) {
    this.teacherService.delete(id);
  }

  /**
   * 通过id获取教师接口.
   *
   * @param id id
   * @return 教师
   */
  @GetMapping("{id}")
  @JsonView(TeacherController.GetByIdJsonView.class)
  public Teacher getById(@PathVariable Long id) {
    return this.teacherService.getById(id);
  }

  /**
   * 分页接口.
   *
   * @param name     名称
   * @param pageable 分页数据.
   * @return 分页教师
   */
  @GetMapping("page")
  @JsonView(TeacherController.PageJsonView.class)
  public Page<Teacher> page(
    @RequestParam(required = false, defaultValue = "") String name,
    @SortDefault.SortDefaults(@SortDefault(sort = "id", direction = Sort.Direction.DESC))
      Pageable pageable) {
    return this.teacherService.page(name, pageable);
  }

  /**
   * 更新教师接口.
   *
   * @param id      id
   * @param teacher 教师
   * @return 教师
   */
  @PutMapping("{id}")
  @JsonView(TeacherController.UpdateJsonView.class)
  @Secured(YunzhiSecurityRole.ROLE_ADMIN)
  public Teacher update(@PathVariable Long id, @RequestBody Teacher teacher) {
    return this.teacherService.update(id, teacher);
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

  private interface BaseJsonView extends Teacher.UserJsonView {
  }

  private interface AddJsonView extends BaseJsonView {
  }

  private interface PageJsonView extends BaseJsonView, User.RolesJsonView {
  }

  public interface GetByIdJsonView extends BaseJsonView, User.RolesJsonView {
  }

  public interface UpdateJsonView extends BaseJsonView {
  }

  public interface GetAllJsonView extends BaseJsonView {
  }
}
