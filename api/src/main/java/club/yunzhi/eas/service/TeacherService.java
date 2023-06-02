package club.yunzhi.eas.service;

import club.yunzhi.eas.entity.Teacher;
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
   * 获取全部教师.
   *
   * @return 教师.
   */
  List<Teacher> getAll();
}
