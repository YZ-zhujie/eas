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
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.ArrayList;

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
  public void getAll() {
    ArrayList<Teacher> teacherArrayList = new ArrayList<Teacher>();
    Mockito.doReturn(teacherArrayList).when(this.teacherRepository).findAll();
    assertThat(this.teacherService.getAll()).isEqualTo(teacherArrayList);
    Mockito.verify(this.teacherRepository).findAll();
  }
}
