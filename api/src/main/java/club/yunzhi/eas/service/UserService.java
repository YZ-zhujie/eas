package club.yunzhi.eas.service;


import club.yunzhi.eas.entity.User;

import java.util.Optional;

public interface UserService {
  User getByUsername(String username);

  /**
   * 获取登录用户
   *
   * @return 登录用户 | null
   */
  Optional<User> getCurrentLoginUser();
}

