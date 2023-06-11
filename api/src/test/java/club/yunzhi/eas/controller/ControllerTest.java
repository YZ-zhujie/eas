package club.yunzhi.eas.controller;

import club.yunzhi.eas.Config;
import club.yunzhi.eas.aspect.OwnerSecuredAspect;
import club.yunzhi.eas.entity.User;
import club.yunzhi.eas.service.UserService;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.TestInstance;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.boot.test.mock.mockito.SpyBean;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import javax.transaction.Transactional;
import java.util.Optional;

@AutoConfigureMockMvc(addFilters = false)
@SpringBootTest
@Transactional
@WithMockUser(username = Config.USERNAME, password = Config.PASSWORD,
    roles = {"STUDENT", "TEACHER", "MANAGER", "ADMIN"})
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
public abstract class ControllerTest {
  protected User currentLoginUser;

  @Autowired
  protected MockMvc mockMvc;

  @MockBean
  protected UserService userService;

  @SpyBean
  OwnerSecuredAspect ownerSecuredAspect;


  @BeforeAll
  public void baseBeforeAll() {
    this.currentLoginUser = Mockito.spy(new User());
  }

  @BeforeEach
  public void baseBeforeEach() {
    Mockito.doNothing().when(this.ownerSecuredAspect).before(Mockito.any(), Mockito.any());
    Mockito.doReturn(Optional.of(this.currentLoginUser)).when(this.userService).getCurrentAuditor();
  }
}
