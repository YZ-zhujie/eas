package club.yunzhi.eas.service;

import club.yunzhi.eas.entity.Roles;
import club.yunzhi.eas.entity.Teacher;
import club.yunzhi.eas.entity.User;
import club.yunzhi.eas.repository.TeacherRepository;
import club.yunzhi.eas.repository.UserRepository;
import net.bytebuddy.utility.RandomString;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.ArrayList;
import java.util.Optional;
import java.util.Random;

import static org.assertj.core.api.AssertionsForClassTypes.assertThat;

public class TeacherServiceImplTest {
  private final Logger logger = LoggerFactory.getLogger(this.getClass());
  TeacherServiceImpl teacherService;
  UserRepository userRepository;
  UserService userService;
  TeacherRepository teacherRepository;

  {
    User.setPasswordEncoder(new BCryptPasswordEncoder());
  }

  public TeacherServiceImplTest() {
    this.userRepository = Mockito.mock(UserRepository.class);
    this.teacherRepository = Mockito.mock(TeacherRepository.class);
    this.userService = Mockito.mock(UserService.class);

    this.teacherService = Mockito.spy(
      new TeacherServiceImpl(teacherRepository,
        userRepository,
        userService));
  }

  @Test
  void add() {
    // 准备数据
    Teacher teacher = new Teacher();
    User user = new User();
    user.setName(RandomString.make());
    user.setUsername(RandomString.make());
    user.setPassword(RandomString.make());
    user.getRoles().add(new Roles(Roles.ROLE_TEACHER));
    teacher.setUser(user);
    teacher.setNumber(RandomString.make());

    ArgumentCaptor<Teacher> teacherArgumentCaptor = ArgumentCaptor.forClass(Teacher.class);
    ArgumentCaptor<User> userArgumentCaptor = ArgumentCaptor.forClass(User.class);

    Mockito.when(this.userRepository.save(Mockito.any(User.class))).thenAnswer(invocation ->
      invocation.getArgument(0, User.class));

    Mockito.when(this.teacherRepository.save(Mockito.any(Teacher.class))).thenAnswer(invocation ->
      invocation.getArgument(0, Teacher.class));

    this.teacherService.add(teacher);

    // 断言信息保存正确
    Mockito.verify(this.userRepository).save(userArgumentCaptor.capture());
    Mockito.verify(this.teacherRepository).save(teacherArgumentCaptor.capture());
    User saveUser = teacherArgumentCaptor.getValue().getUser();
    assertThat(saveUser.getName()).isEqualTo(user.getName());
    assertThat(saveUser.getUsername()).isEqualTo(user.getUsername());
    assertThat(saveUser.getPassword()).isNotEmpty();
    assertThat(saveUser.getRoles().size()).isEqualTo(1);
    assertThat(saveUser.getRoles().get(0).getId()).isEqualTo(Roles.ROLE_TEACHER);
    assertThat(teacherArgumentCaptor.getValue().getNumber()).isEqualTo(teacher.getNumber());
  }

  @Test
  void delete() {
    Long id = new Random().nextLong();
    Teacher teacher = new Teacher();
    teacher.setUser(new User());
    Mockito.doReturn(Optional.of(teacher)).when(this.teacherRepository).findById(id);
    Mockito.doNothing().when(this.teacherRepository).deleteById(id);

    //调用方法，如果用户为普通用户，断言调用删除方法
    this.teacherService.delete(id);
    Mockito.verify(this.teacherRepository).deleteById(id);
    Mockito.verify(this.userRepository).delete(teacher.getUser());
  }

  @Test
  void getById() {
    Long id = new Random().nextLong();
    Teacher teacher = new Teacher();
    // 断言成功获取
    Mockito.doReturn(Optional.of(teacher)).when(this.teacherRepository).findById(id);

    assertThat(this.teacherService.getById(id)).isEqualTo(teacher);
    Mockito.verify(this.teacherRepository).findById(id);
  }

  @Test
  void page() {
    String name = RandomString.make();
    Pageable pageable = PageRequest.of(0, 5);

    Mockito.doReturn(null).when(this.teacherRepository).findAllByName(name, pageable);
    this.teacherService.page(name, pageable);

    // 断言参数正确且方法被调用
    Mockito.verify(this.teacherRepository).findAllByName(name, pageable);
  }

  @Test
  void update() {
    // 准备数据
    Long id = new Random().nextLong();
    Teacher oldTeacher = new Teacher();
    User oldUser = new User();
    oldUser.setUsername(RandomString.make());
    oldUser.setName(RandomString.make());
    oldTeacher.setNumber(RandomString.make());
    oldTeacher.setUser(oldUser);

    Teacher newTeacher = new Teacher();
    User newUser = new User();
    newUser.setUsername(RandomString.make());
    newUser.setName(RandomString.make());
    newTeacher.setUser(newUser);
    newTeacher.setNumber(RandomString.make());

    assertThat(newUser.getName()).isNotEqualTo(oldUser.getName());
    assertThat(newUser.getUsername()).isNotEqualTo(oldUser.getUsername());
    assertThat(newTeacher.getNumber()).isNotEqualTo(oldTeacher.getNumber());

    Mockito.doReturn(oldTeacher).when(this.teacherService).getById(id);
    Mockito.doReturn(oldTeacher).when(this.teacherRepository).save(oldTeacher);

    // 断言信息得到保存
    Teacher saveTeacher = this.teacherService.update(id, newTeacher);
    User user = saveTeacher.getUser();
    Mockito.verify(this.teacherService).getById(id);
    Mockito.verify(this.teacherRepository).save(oldTeacher);

    assertThat(user.getName()).isEqualTo(newUser.getName());
    assertThat(user.getUsername()).isEqualTo(newUser.getUsername());
    assertThat(saveTeacher.getNumber()).isEqualTo(newTeacher.getNumber());
  }

  @Test
  public void getAll() {
    ArrayList<Teacher> teacherArrayList = new ArrayList<Teacher>();
    Mockito.doReturn(teacherArrayList).when(this.teacherRepository).findAll();
    assertThat(this.teacherService.getAll()).isEqualTo(teacherArrayList);
    Mockito.verify(this.teacherRepository).findAll();
  }
}
