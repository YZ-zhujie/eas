package club.yunzhi.eas.service;


import club.yunzhi.eas.entity.User;

import java.util.List;
import java.util.Optional;

public interface UserService {
  User getByUsername(String username);

  /**
   * 获取当前登录用户
   *
   * @return user
   */
  Optional<User> getCurrentAuditor();

  List<Long> getRolesByUsername(String username);

  /**
   * 注销
   *
   */
  void logout();
}

