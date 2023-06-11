package club.yunzhi.eas.service;

import club.yunzhi.eas.entity.Teacher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

public interface TeacherService {
  /**
   * 增加教师.
   *
   * @param teacher 教师
   * @return 教师
   */
  Teacher add(Teacher teacher);

  /**
   * 删除教师.
   *
   * @param id id
   */
  void delete(Long id);

  /**
   * 通过id获取教师.
   *
   * @param id id
   * @return 教师.
   */
  Teacher getById(Long id);

  /**
   * 分页
   *
   * @param name     名称
   * @param pageable 分页信息
   * @return 分页数据
   */
  Page<Teacher> page(String name, Pageable pageable);

  /**
   * 更新教师
   *
   * @param id      id
   * @param teacher 教师
   * @return 教师
   */
  Teacher update(Long id, Teacher teacher);

  /**
   * 获取全部教师.
   *
   * @return 教师.
   */
  List<Teacher> getAll();
}
