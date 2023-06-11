package club.yunzhi.eas.service;

import club.yunzhi.eas.entity.Roles;
import club.yunzhi.eas.entity.Teacher;
import club.yunzhi.eas.entity.User;
import club.yunzhi.eas.repository.TeacherRepository;
import club.yunzhi.eas.repository.UserRepository;
import net.bytebuddy.utility.RandomString;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import javax.persistence.EntityNotFoundException;
import java.util.List;

@Service
public class TeacherServiceImpl implements TeacherService {
  private final Logger logger = LoggerFactory.getLogger(this.getClass());
  private final TeacherRepository teacherRepository;
  private final UserRepository userRepository;
  private final UserService userService;

  public TeacherServiceImpl(TeacherRepository teacherRepository,
                            UserRepository userRepository,
                            UserService userService) {
    this.teacherRepository = teacherRepository;
    this.userRepository = userRepository;
    this.userService = userService;
  }

  @Override
  public Teacher add(Teacher teacher) {
    Teacher saveTeacher = new Teacher();
    User user = new User();

    // 保存用户信息
    user.setUsername(teacher.getUser().getUsername());
    user.setPassword(RandomString.make(10));  // 密码设置空
    user.setName(teacher.getUser().getName());
    user.getRoles().add(new Roles(Roles.ROLE_TEACHER));


    // 保存用户
    user = this.userRepository.save(user);
    saveTeacher.setUser(user);

    // 保存教师
    saveTeacher.setNumber(teacher.getNumber());
    return this.teacherRepository.save(saveTeacher);
  }

  @Override
  public void delete(Long id) {
    Teacher teacher = this.teacherRepository.findById(id).orElseThrow(EntityNotFoundException::new);
    this.userRepository.delete(teacher.getUser());
    this.teacherRepository.deleteById(id);
  }

  @Override
  public Teacher getById(Long id) {
    return this.teacherRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("找不到相关教师"));
  }

  @Override
  public List<Teacher> getAll() {
    return this.teacherRepository.findAll();
  }

  @Override
  public Page<Teacher> page(String name, Pageable pageable) {
    return this.teacherRepository.findAllByName(name, pageable);
  }

  @Override
  public Teacher update(Long id, Teacher teacher) {
    Teacher oldTeacher = this.getById(id);
    oldTeacher.getUser().setUsername(teacher.getUser().getUsername());
    oldTeacher.getUser().setName(teacher.getUser().getName());
    oldTeacher.setNumber(teacher.getNumber());
    return this.teacherRepository.save(oldTeacher);
  }
}
