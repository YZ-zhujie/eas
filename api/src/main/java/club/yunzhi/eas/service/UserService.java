package club.yunzhi.eas.service;


import club.yunzhi.eas.entity.User;

public interface UserService {
//  User findById(Long id);

//  User save(User student);

  boolean login(String username, String password);
//  User login();

  /**
   * 判断用户是否登录
   * @param XAuthToken 认证令牌
   * @return
   */
  boolean isLogin(String XAuthToken);

  /**
   * 获取当前登录用户
   * @return user
   */
  User me();
}
