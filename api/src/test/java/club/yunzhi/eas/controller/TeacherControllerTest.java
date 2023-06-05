package club.yunzhi.eas.controller;

import club.yunzhi.eas.entity.Teacher;
import club.yunzhi.eas.entity.User;
import club.yunzhi.eas.service.TeacherService;
import com.alibaba.fastjson.JSON;
import net.bytebuddy.utility.RandomString;
import org.assertj.core.api.Assertions;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.mockito.Mockito;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultHandlers;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

import static org.junit.Assert.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * 教师
 */
public class TeacherControllerTest extends ControllerTest {

  private static final String baseUrl = "/teacher";

  public static Teacher getOneTeacher() {
    Teacher teacher = new Teacher();
    teacher.setId(new Random().nextLong());
    teacher.setNumber(RandomString.make());
    User user = new User();
    user.setId(new Random().nextLong());
    user.setUsername(RandomString.make());
    user.setName(RandomString.make());
    teacher.setUser(user);
    return teacher;
  }

  @MockBean
  TeacherService teacherService;

  @Test
  public void add() throws Exception {
    Teacher teacher = getOneTeacher();
    String jsonString = JSON.toJSONString(teacher);

    Mockito.doReturn(teacher).when(this.teacherService).add(Mockito.any(Teacher.class));

    MockHttpServletRequestBuilder postRequest = MockMvcRequestBuilders.post(baseUrl)
      .contentType(MediaType.APPLICATION_JSON)
      .content(jsonString);

    this.mockMvc.perform(postRequest)
      .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(teacher.getId()))
      .andExpect(MockMvcResultMatchers.jsonPath("$.user.name").exists())
      .andExpect(status().isOk());

    ArgumentCaptor<Teacher> teacherArgumentCaptor = ArgumentCaptor.forClass(Teacher.class);
    Mockito.verify(this.teacherService).add(teacherArgumentCaptor.capture());
    Assertions.assertThat(teacherArgumentCaptor.getValue().getId()).isEqualTo(teacher.getId());
  }

  @Test
  void delete() throws Exception {
    Long id = new Random().nextLong();
    String url = baseUrl + "/" + id.toString();
    this.mockMvc.perform(MockMvcRequestBuilders.delete(url))
      .andExpect(MockMvcResultMatchers.status().is(200));

    // 断言调用方法符合预期
    ArgumentCaptor<Long> longArgumentCaptor = ArgumentCaptor.forClass(Long.class);
    Mockito.verify(this.teacherService).delete(longArgumentCaptor.capture());
    Assertions.assertThat(longArgumentCaptor.getValue().equals(id));
  }

  @Test
  public void getById() throws Exception {
    Teacher teacher = getOneTeacher();

    Mockito.doReturn(teacher).when(this.teacherService).getById(Mockito.eq(teacher.getId()));

    String url = baseUrl + "/" + teacher.getId().toString();
    this.mockMvc.perform(MockMvcRequestBuilders.get(url))
      .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(teacher.getId()))
      .andExpect(MockMvcResultMatchers.jsonPath("$.user.name").exists())
      .andExpect(MockMvcResultMatchers.jsonPath("$.user.roles").isArray())
      .andExpect(MockMvcResultMatchers.status().isOk());
  }

  @Test
  void page() throws Exception {
    String url = baseUrl + "/page";
    int page = new Random().nextInt();
    String name = RandomString.make(4);
    Teacher teacher = getOneTeacher();
    List<Teacher> teachers = new ArrayList<>();
    teachers.add(teacher);
    Page<Teacher> teacherPage = new PageImpl(teachers);

    Mockito.doReturn(teacherPage).when(this.teacherService).page(Mockito.any(String.class),
      Mockito.any(Pageable.class));

    this.mockMvc.perform(MockMvcRequestBuilders.get(url)
        .param("page", String.valueOf(page))
        .param("name", name))
      .andExpect(MockMvcResultMatchers.jsonPath("$.content[0].id").value(teacher.getId()))
      .andExpect(MockMvcResultMatchers.jsonPath("$.content[0].user.name").exists())
      .andExpect(MockMvcResultMatchers.jsonPath("$.content[0].user.roles").isArray())
      .andExpect(status().isOk());
  }

  @Test
  public void update() {
  }

  @Test
  public void getAll() throws Exception {
    String url = baseUrl;
    Teacher teacher = getOneTeacher();
    List<Teacher> teachers = new ArrayList<>();
    teachers.add(teacher);

    Mockito.doReturn(teachers).when(this.teacherService).getAll();

    this.mockMvc.perform(MockMvcRequestBuilders.get(url))
      .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(teacher.getId()))
      .andExpect(MockMvcResultMatchers.jsonPath("$[0].user.name").exists())
      .andExpect(MockMvcResultMatchers.status().isOk());
  }
}
