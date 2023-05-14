package club.yunzhi.eas.controller;

import club.yunzhi.eas.entity.User;
import club.yunzhi.eas.repository.UserRepository;
import club.yunzhi.eas.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import java.util.List;

@RestController
@RequestMapping("User")
public class UserController {
  UserService userService;
  HttpServletRequest request;

  UserController(UserService userService,
                 HttpServletRequest request) {
    this.userService = userService;
    this.request = request;
  }

  //  @GetMapping("{id}")
//  public User getById(@PathVariable Long id) {
//    return this.userService.findById(id);
//  }
//
  @GetMapping("me")
  public User me() {
    return this.userService.me();
  }

//  @PostMapping
//  @ResponseStatus(HttpStatus.CREATED)
//  public User save(@RequestBody User user) {
//    return userService.save(user);
//  }
//
  @PostMapping("login")
  public boolean login(@RequestBody User user) {
    return this.userService.login(user.getUsername(), user.getPassword());
  }
}
