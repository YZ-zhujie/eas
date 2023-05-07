package club.yunzhi.eas.controller;

import club.yunzhi.eas.entity.User;
import club.yunzhi.eas.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("user")
public class UserController {
  UserService userService;
  HttpServletRequest request;


  UserController(UserService userService,
                 HttpServletRequest request) {
    this.userService = userService;
    this.request = request;
  }

  @GetMapping("{id}")
  public User getById(@PathVariable Long id) {
    return this.userService.findById(id);
  }

  @GetMapping("me")
  public User getCurrentLoginUser() {
    return this.userService.getCurrentLoginUser();
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public User save(@RequestBody User student) {
    return userService.save(student);
  }

  @RequestMapping("login")
  public User login() {
    return this.userService.login();
  }
}
