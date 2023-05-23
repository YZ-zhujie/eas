package club.yunzhi.eas.controller;

import club.yunzhi.eas.entity.User;
import club.yunzhi.eas.repository.UserRepository;
import club.yunzhi.eas.service.UserService;
import com.fasterxml.jackson.annotation.JsonView;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("User")
public class UserController {
  private static final Logger logger = LoggerFactory.getLogger(UserController.class);

  private final UserService userService;

  public UserController(UserService userService) {
    this.userService = userService;
  }

  @RequestMapping("login")
  @JsonView(LoginJsonView.class)
  public User login(Principal user) {
    return this.userService.getByUsername(user.getName());
  }

  @GetMapping("currentLoginUser")
  @JsonView(GetCurrentLoginUserJsonView.class)
  public User getCurrentLoginUser() {
    return this.userService.getCurrentAuditor().get();
  }

  @GetMapping("logout")
  public void logout(HttpSession httpSession) {
    httpSession.invalidate();
    this.userService.logout();
  }

  @GetMapping("getRolesByUsername")
  public List<Long> getRolesByUsername(@RequestParam String username) {
    return this.userService.getRolesByUsername(username);
  }

  private interface GetCurrentLoginUserJsonView extends User.RolesJsonView {
  }

  public interface LoginJsonView extends User.UsernameJsonView, User.NameJsonView {
  }
}
